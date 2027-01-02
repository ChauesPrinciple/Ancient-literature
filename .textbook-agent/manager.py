"""
Manager for the Ancient Literature textbook agent.

The Manager does three jobs:

    1. ROUTE: classify an incoming task into one lane from IDENTITY.md,
       confirm the lane exists, and build the task payload with the
       constitution header. Tasks that fit no lane are rejected.
    2. VALIDATE: scan prose the agent drafted for voice violations
       (em dashes, banned words, sycophantic openers) before it is
       shown to Professor Ladd.
    3. CHECK: audit the site itself. Script tags, Margin slugs, local
       links and anchors, instructor-page isolation, prev/next footers,
       video wrappers, glossary parity, and (with `diff`) any text that
       a working-tree edit removed from a page compared with git HEAD.

A mechanical check cannot certify accuracy, voice, or source fidelity.
It reports what it checked and nothing more.

Usage (run from the repository root or from .textbook-agent/):

    python .textbook-agent/manager.py check
    python .textbook-agent/manager.py diff
    python .textbook-agent/manager.py route "Fix the typo in the Beowulf analysis"
    python .textbook-agent/manager.py voice path/to/draft.md
"""

from __future__ import annotations

import difflib
import posixpath
import re
import subprocess
import sys
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path
from typing import Optional
from urllib.parse import unquote

AGENT_DIR = Path(__file__).resolve().parent
ROOT = AGENT_DIR.parent

# ---------------------------------------------------------------------------
# Lanes (must match IDENTITY.md, section "Lanes")
# ---------------------------------------------------------------------------

LANES = {
    "CONTENT": {
        "playbook": "content_edit",
        "keywords": ["typo", "restore", "content", "prose", "analysis", "background",
                     "summary", "discussion prompt", "rewrite", "paragraph", "quote",
                     "citation", "module text", "primary text"],
    },
    "PAGE": {
        "playbook": "new_page",
        "keywords": ["new page", "add a page", "new module", "create a page", "template",
                     "navigation", "nav link", "prev/next", "sidebar"],
    },
    "STYLE": {
        "playbook": "style_change",
        "keywords": ["css", "style", "font", "color", "colour", "layout", "mobile",
                     "spacing", "design", "responsive", "banner", "card"],
    },
    "SCRIPT": {
        "playbook": "script_change",
        "keywords": ["javascript", " js", "accordion", "tooltip", "progress bar",
                     "back-to-top", "margin", "margins.js", "annotation", "firebase"],
    },
    "GLOSSARY": {
        "playbook": "glossary_change",
        "keywords": ["glossary", "term", "definition"],
    },
    "SACRED_MATH": {
        "playbook": "sacred_mathematics",
        "keywords": ["closure_axiom", "sacred mathematics", "s3", "s³", "canvas",
                     "panel", "qibla", "astrolabe", "klein", "geodesic"],
    },
    "AUDIT": {
        "playbook": "audit",
        "keywords": ["audit", "check", "verify", "broken link", "map", "inventory",
                     "agents.md", "documentation"],
    },
    "DEPLOY": {
        "playbook": "deploy",
        "keywords": ["commit", "push", "deploy", "publish", "github"],
    },
}

OUT_OF_LANE = [
    ("grade", "Grading student work belongs to The Reader (windsurf-project/.grader-agent)."),
    ("feedback on student", "Grading student work belongs to The Reader (windsurf-project/.grader-agent)."),
    ("brightspace", "Brightspace/D2L items are not on this site; the agent can draft, not publish."),
    ("d2l", "Brightspace/D2L items are not on this site; the agent can draft, not publish."),
    ("tokyo in film", "Tokyo in Film is a separate repository and agent."),
]


@dataclass
class RouteResult:
    accepted: bool
    lane: Optional[str] = None
    playbook: Optional[str] = None
    payload: str = ""
    reason: str = ""


def route_task(task: str) -> RouteResult:
    low = " " + task.lower() + " "
    for needle, why in OUT_OF_LANE:
        if needle in low:
            return RouteResult(False, reason=f"Out of lane: {why} Escalate to Professor Ladd.")
    scores = {}
    for lane, spec in LANES.items():
        scores[lane] = sum(1 for k in spec["keywords"] if k in low)
    best = max(scores, key=scores.get)
    if scores[best] == 0:
        return RouteResult(False, reason="No lane matched. Ask Professor Ladd which lane this task belongs to.")
    tied = [l for l, s in scores.items() if s == scores[best]]
    if len(tied) > 1:
        return RouteResult(False, reason=f"Ambiguous lane ({', '.join(tied)}). Confirm before starting.")
    pb = LANES[best]["playbook"]
    header = (f"CONSTITUTION LOADED: Textbook Agent | Lane: {best} | Playbook: {pb} | "
              f"User: Robert Ladd | Map: .textbook-agent/MAP.md")
    return RouteResult(True, best, pb, header + "\n\n" + task)


# ---------------------------------------------------------------------------
# Voice validation for prose the agent drafts
# ---------------------------------------------------------------------------

BANNED = [
    (r"\u2014", "em dash"),
    (r"(?<![\"'\u201c])\bsharp\b(?![\"'\u201d])", "the word 'sharp'"),
    (r"\b(excellent work|great job|well done|keep up the good work)\b", "filler praise"),
    (r"\b(delve|tapestry|testament to|it's worth noting|in today's world)\b", "AI-register phrase"),
    (r"^(great|good|excellent) (question|point)", "sycophantic opener"),
    (r"\bthe \w+ response\b", "'The [Name] response' (use 'Your response to [Name]')"),
]
WARN = [
    (r"\bnot (just |only )?\w+(,)? but\b", "'not A but B' construction: keep only if it is his wording"),
    (r"\brather than\b", "'rather than' contrast: keep only if it is his wording"),
]


def validate_text(text: str) -> tuple[list[str], list[str]]:
    errors, warnings = [], []
    for i, line in enumerate(text.splitlines(), 1):
        for pat, label in BANNED:
            if re.search(pat, line, re.I | re.M):
                errors.append(f"line {i}: {label}")
        for pat, label in WARN:
            if re.search(pat, line, re.I):
                warnings.append(f"line {i}: {label}")
    return errors, warnings


# ---------------------------------------------------------------------------
# Site audit
# ---------------------------------------------------------------------------

# Pages that are self-contained and do not load the shared assets.
STANDALONE = {"closure_axiom(1).html", "dante-inferno-circle2.html", "poe-arabesque.html", "_mg_check.html"}
INSTRUCTOR_DIR = "modules/for-instructors-only-hidden-from-students"

MARGIN_SLUGS = {
    "modules/module-2-cosmogonies/04-the-popol-vuh-text.html": "popol-vuh",
    "modules/module-2-cosmogonies/05-hesiod-works-and-days-text.html": "works-and-days",
    "modules/module-3-gilgamesh/03-gilgamesh-text.html": "gilgamesh",
    "modules/module-4-the-inferno/03-the-inferno-text.html": "inferno",
    "modules/module-5-don-quixote/03-don-quixote-text.html": "don-quixote",
    "modules/module-6-the-iliad/04-the-iliad.html": "iliad",
    "modules/module-7-the-bhagavad-gita/03-the-bhagavad-ghita.html": "bhagavad-gita",
    "modules/module-8-beowulf/03-beowulf.html": "beowulf",
    "modules/module-9-song-of-roland/03-the-song-of-roland.html": "song-of-roland",
    "modules/module-10-hamlet/03-hamlet-text.html": "hamlet",
    "modules/module-10-atsumori/03-atsumori-text.html": "atsumori",
    "modules/module-11-medea/04-medea-text.html": "medea",
    "modules/module-12-one-thousand-and-one-nights/03-one-thousand-and-one-nights.html": "one-thousand-nights",
    "modules/module-13-the-wife-of-bath/03-the-wife-of-bath-text.html": "wife-of-bath",
    "modules/module-14-the-book-of-the-city-of-ladies/03-the-book-of-the-city-of-ladies.html": "city-of-ladies",
}


class _Scan(HTMLParser):
    """Collect links, ids, and iframes that sit outside a .video-wrapper."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links: list[str] = []
        self.ids: set[str] = set()
        self.stack: list[bool] = []          # True if element is a video wrapper
        self.bare_iframes: list[str] = []
        self.text: list[str] = []
        self._skip = 0
        self._skip_a = False
        self._chrome = 0   # inside sidebar, nav, footer, page header: site chrome, not content

    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
            "meta", "param", "source", "track", "wbr"}

    CHROME = ("aside", "nav", "footer", "header", "title")

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in self.CHROME:
            self._chrome += 1
        elif tag == "a" and "skip-link" in (a.get("class") or ""):
            self._chrome += 1
            self._skip_a = True
        if "id" in a and a["id"]:
            self.ids.add(a["id"])
        if "name" in a and tag == "a" and a["name"]:
            self.ids.add(a["name"])
        for key in ("href", "src"):
            if a.get(key) and tag in ("a", "img", "script", "link", "iframe", "source"):
                self.links.append(a[key])
        if tag in ("script", "style"):
            self._skip += 1
        if tag == "iframe":
            if not any(self.stack):
                self.bare_iframes.append(a.get("src", ""))
        if tag not in self.VOID:
            cls = a.get("class") or ""
            self.stack.append("video-wrapper" in cls or "video-container" in cls)

    def handle_endtag(self, tag):
        if tag in ("script", "style") and self._skip:
            self._skip -= 1
        if tag in self.CHROME and self._chrome:
            self._chrome -= 1
        if tag == "a" and self._skip_a:
            self._skip_a = False
            self._chrome -= 1
        if tag not in self.VOID and self.stack:
            self.stack.pop()

    def handle_data(self, data):
        if not self._skip and not self._chrome and data.strip():
            self.text.append(data)


def _scan(path: Path) -> _Scan:
    s = _Scan()
    s.feed(path.read_text(encoding="utf-8", errors="replace"))
    return s


def _site_pages() -> list[Path]:
    pages = [p for p in ROOT.glob("*.html")]
    pages += [p for p in (ROOT / "modules").rglob("*.html")]
    pages += [p for p in (ROOT / "classwork").glob("*.html")]
    return sorted(pages)


def _is_forward(p: Path) -> bool:
    """A page left at an old address that only forwards to its new home in classwork/."""
    return 'http-equiv="refresh"' in p.read_text(encoding="utf-8", errors="replace")[:1500]


def _rel(p: Path) -> str:
    return p.relative_to(ROOT).as_posix()


@dataclass
class Report:
    errors: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
    checked: list[str] = field(default_factory=list)


def check_site() -> Report:
    r = Report()
    pages = _site_pages()
    scans = {p: _scan(p) for p in pages}
    r.checked.append(f"{len(pages)} HTML pages scanned (root + modules/)")

    # 1. glossary.js on every non-standalone page, with correct relative path
    for p in pages:
        if p.name in STANDALONE or _is_forward(p):
            continue
        depth = len(p.relative_to(ROOT).parts) - 1
        want = "../" * depth + "assets/glossary.js"
        if want not in scans[p].links:
            r.errors.append(f"{_rel(p)}: does not load {want}")
    r.checked.append("glossary.js script tag and relative path on every shared-template page")

    # 2. Margin slugs on the 15 primary-text pages, and nowhere else
    for rel, slug in MARGIN_SLUGS.items():
        p = ROOT / rel
        if not p.exists():
            r.errors.append(f"{rel}: primary-text page missing")
            continue
        t = p.read_text(encoding="utf-8", errors="replace")
        m = re.search(r'margins\.js"\s+data-text="([^"]+)"', t)
        if not m:
            r.errors.append(f"{rel}: margins.js not loaded")
        elif m.group(1) != slug:
            r.errors.append(f"{rel}: Margin slug is '{m.group(1)}', expected '{slug}'")
    for p in pages:
        if _rel(p) not in MARGIN_SLUGS and "margins.js" in "".join(scans[p].links) and p.name not in STANDALONE:
            r.warnings.append(f"{_rel(p)}: loads margins.js but is not one of the 15 primary-text pages")
    r.checked.append("margins.js slugs on the 15 primary-text pages")

    # 3. Local links and fragment anchors (grouped per page and target path)
    broken: dict[tuple[str, str], int] = {}
    missing_anchor: dict[tuple[str, str, str], int] = {}
    for p in pages:
        for link in scans[p].links:
            if re.match(r"^(https?:|mailto:|tel:|javascript:|data:|//)", link):
                continue
            target, _, frag = link.partition("#")
            target = unquote(target.split("?")[0])
            dest = p if target == "" else (p.parent / target)
            try:
                dest = dest.resolve()
            except OSError:
                pass
            if target and not dest.exists():
                key = (_rel(p), target)
                broken[key] = broken.get(key, 0) + 1
                continue
            if frag and dest.suffix == ".html" and dest.exists():
                ids = scans[dest].ids if dest in scans else _scan(dest).ids
                if frag not in ids:
                    key = (_rel(p), dest.name, frag)
                    missing_anchor[key] = missing_anchor.get(key, 0) + 1
    by_dir: dict[tuple[str, str], list[tuple[str, int]]] = {}
    for (page, target), n in broken.items():
        by_dir.setdefault((page, posixpath.dirname(target)), []).append((target, n))
    for (page, folder), items in sorted(by_dir.items()):
        if len(items) >= 5:
            total = sum(n for _, n in items)
            r.errors.append(f"{page}: {len(items)} missing files under '{folder or '.'}/' ({total} links)")
        else:
            for target, n in sorted(items):
                r.errors.append(f"{page}: broken link -> {target}" + (f" ({n} links)" if n > 1 else ""))
    by_page: dict[tuple[str, str], list[tuple[str, int]]] = {}
    for (page, dest, frag), n in missing_anchor.items():
        by_page.setdefault((page, dest), []).append((frag, n))
    for (page, dest), items in sorted(by_page.items()):
        if len(items) >= 5:
            sample = ", ".join("#" + f for f, _ in sorted(items)[:3])
            r.warnings.append(f"{page}: {len(items)} anchors missing in {dest} (e.g. {sample})")
        else:
            for frag, n in sorted(items):
                r.warnings.append(f"{page}: anchor #{frag} not found in {dest}" + (f" ({n} links)" if n > 1 else ""))
    r.checked.append("local href/src targets exist; #anchors exist in target pages")

    # 4. Student pages never link into the instructor folder
    for p in pages:
        if _rel(p).startswith(INSTRUCTOR_DIR):
            continue
        for link in scans[p].links:
            if "for-instructors-only" in link:
                r.errors.append(f"{_rel(p)}: student-facing page links to instructor-only content ({link})")
    r.checked.append("instructor-only pages are not linked from student pages")

    # 5. prev/next footer on module pages
    for p in pages:
        if _rel(p).startswith(("modules/", "classwork/")) and not _is_forward(p) and 'class="page-nav"' not in p.read_text(encoding="utf-8", errors="replace"):
            r.warnings.append(f"{_rel(p)}: no page-nav (prev/next) footer")
    r.checked.append("page-nav footer present on module pages")

    # 6. iframes outside a video wrapper
    for p in pages:
        if p.name in STANDALONE:
            continue
        for src in scans[p].bare_iframes:
            r.warnings.append(f"{_rel(p)}: iframe not inside .video-wrapper ({src[:60]})")
    r.checked.append("every iframe sits inside .video-wrapper")

    # 7. Glossary parity between glossary.html and glossary.js
    gh = (ROOT / "glossary.html").read_text(encoding="utf-8", errors="replace")
    gj = (ROOT / "assets/glossary.js").read_text(encoding="utf-8", errors="replace")
    html_terms = set(re.findall(r"<dt[^>]*>([^<]+)</dt>", gh))
    a = gj.find("glossaryData = {")
    b = gj.find("\n    };", a)
    js_terms = set(re.findall(r'^\s*"([^"]+)":\s*"', gj[a:b], re.M))
    r.checked.append(f"glossary parity: glossary.js has {len(js_terms)} terms, glossary.html has {len(html_terms)} <dt> entries")
    for t in sorted(html_terms - js_terms):
        r.warnings.append(f"glossary: '{t}' is in glossary.html but not in glossary.js")
    for t in sorted(js_terms - html_terms):
        r.warnings.append(f"glossary: '{t}' is in glossary.js but not in glossary.html")

    # 8. Unlinked root pages
    linked = set()
    for p, s in scans.items():
        for link in s.links:
            linked.add(Path(link.split("#")[0].split("?")[0]).name)
    for p in ROOT.glob("*.html"):
        if p.name not in linked and p.name != "index.html":
            r.warnings.append(f"{p.name}: no page in the site links to it")
    r.checked.append("root pages are reachable from at least one link")

    # 9. Line-number index matches each page's text
    index = _citation_index()
    tested = 0
    for p in pages:
        m = re.search(r'citations/reader\.js"[^>]*data-section="([^"]+)"', p.read_text(encoding="utf-8", errors="replace"))
        if not m or m.group(1) in _CIT_SPECIAL:
            continue
        key = m.group(1)
        if key not in index:
            r.errors.append(f"{_rel(p)}: reader.js has no line-number index for '{key}'")
            continue
        tested += 1
        if _citation_fingerprint(p) != index[key]:
            r.errors.append(f"{_rel(p)}: text no longer matches the line-number index for '{key}'; margin numbers and #line links are off on this page until the entry in assets/citations/reader.js is rebuilt")
    r.checked.append(f"line-number index in reader.js matches the text of {tested} pages (home, video gallery and circle2 use other rules and are not tested)")
    return r


# ---------------------------------------------------------------------------
# Line-number index (assets/citations/reader.js)
# ---------------------------------------------------------------------------
# reader.js numbers a page only when the page's text matches the frozen
# character counts and checksum stored for it. Any edit to a page's visible
# text therefore switches its margin numbers off until the index entry is
# rebuilt. This mirrors the script's walk over <main> so `check` can say so.

_CIT_VOID = set("area base br col embed hr img input link meta param source track wbr".split())
_CIT_OMIT_TAG = {"script", "style", "template", "noscript", "svg", "canvas", "textarea",
                 "iframe", "input", "select"}
_CIT_OMIT_CLS = {"page-nav", "note-area", "search-container", "no-results", "video-wrapper",
                 "glossary-tooltip", "mg-mark", "mg-panel", "mg-toggle", "mg-annotate",
                 "sr-only", "hero-buttons", "verse-num", "sl-row", "dim-row", "tab-nav",
                 "nav-toggle", "classwork-link"}
_CIT_SPACE = set(" \t\n\r\f\v\u00a0\u1680\u2028\u2029\u202f\u205f\u3000\ufeff") | {chr(c) for c in range(0x2000, 0x200B)}
_CIT_SPECIAL = {"opening", "circle2", "mathematics", "gallery"}  # walked by other rules in reader.js
_CIT_P_STOP = {"div", "td", "th", "li", "blockquote", "article", "section", "main", "body",
               "table", "dd", "dt"}


class _MainText(HTMLParser):
    """Text inside <main> that reader.js counts, in document order."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stack: list[tuple[str, bool]] = []
        self.omit = 0
        self.inmain = 0
        self.texts: list[str] = []

    def handle_starttag(self, tag, attrs):
        if tag in _CIT_VOID:
            return
        d = dict(attrs)
        cls = set((d.get("class") or "").split())
        om = (tag in _CIT_OMIT_TAG or bool(cls & _CIT_OMIT_CLS)
              or (tag == "button" and "accordion" not in cls)
              or d.get("aria-hidden") == "true" or "data-line-margin" in d
              or (tag == "footer" and "site-footer" in cls))
        if tag == "p":  # an open <p> closes when the next one starts
            for i in range(len(self.stack) - 1, -1, -1):
                if self.stack[i][0] == "p":
                    self._pop(i)
                    break
                if self.stack[i][0] in _CIT_P_STOP:
                    break
        self.stack.append((tag, om))
        self.inmain += tag == "main"
        self.omit += om

    def _pop(self, i):
        while len(self.stack) > i:
            tag, om = self.stack.pop()
            self.omit -= om
            self.inmain -= tag == "main"

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                self._pop(i)
                return

    def handle_data(self, data):
        if self.inmain and not self.omit:
            self.texts.append(data)


def _citation_index() -> dict[str, tuple[int, int]]:
    """page key -> (characters the index expects, checksum) from reader.js."""
    js = (ROOT / "assets" / "citations" / "reader.js").read_text(encoding="utf-8")
    out = {}
    for m in re.finditer(r'^\s*"([\w-]+)":\{"total":\d+,"tag":(\d+),"spans":\[(.*)\]\},?\s*$', js, re.M):
        need = 0
        for pair, single in re.findall(r"\[\d+,(\d+)\]|(-?\d+)", m.group(3)):
            need += int(pair) if pair else abs(int(single))
        out[m.group(1)] = (need, int(m.group(2)))
    return out


def _citation_fingerprint(path: Path) -> tuple[int, int]:
    w = _MainText()
    w.feed(path.read_text(encoding="utf-8").lstrip("\ufeff"))
    w.close()
    count = tag = 0
    for text in w.texts:
        raw = text.encode("utf-16-le")
        for i in range(0, len(raw), 2):
            unit = raw[i] | (raw[i + 1] << 8)
            if chr(unit) in _CIT_SPACE:
                continue
            tag = (tag * 31 + unit) & 0xFFFFFFFF
            count += 1
    return count, tag



# ---------------------------------------------------------------------------
# Content-loss and voice check on uncommitted changes
# ---------------------------------------------------------------------------

def _git(*args: str) -> str:
    out = subprocess.run(["git", "--no-optional-locks", *args], cwd=ROOT,
                         capture_output=True, text=True, encoding="utf-8", errors="replace")
    return out.stdout


def _visible_text(html: str) -> list[str]:
    s = _Scan()
    s.feed(html)
    joined = " ".join(" ".join(t.split()) for t in s.text)
    # Removing a tag can leave a space before punctuation ("Bernardo ." for
    # "Bernardo."). That is markup, not content, so it is normalized away.
    joined = re.sub(r"\s+([,.;:!?\u2019\u201d)\]])", r"\1", joined)
    joined = re.sub(r"([(\[\u2018\u201c])\s+", r"\1", joined)
    joined = re.sub(r"\u2014\s+", "\u2014", joined)
    return [x.strip() for x in re.split(r"(?<=[.!?\u201d\"])\s+", joined) if x.strip()]


def check_diff() -> Report:
    r = Report()
    changed = [l[3:] for l in _git("status", "--porcelain").splitlines() if l[:2].strip() in ("M", "MM", "AM")]
    changed = [c.strip('"') for c in changed]
    html_changed = [c for c in changed if c.endswith(".html")]
    r.checked.append(f"{len(changed)} modified tracked files; {len(html_changed)} HTML")
    for rel in html_changed:
        before = _git("show", f"HEAD:{rel}")
        after = (ROOT / rel).read_text(encoding="utf-8", errors="replace")
        b, a = _visible_text(before), _visible_text(after)
        if b == a:
            r.checked.append(f"{rel}: visible text identical to HEAD (markup-only change)")
            continue
        removed = [x for x in difflib.ndiff(b, a) if x.startswith("- ")]
        for x in removed[:20]:
            r.errors.append(f"{rel}: text removed or altered: \"{x[2:][:140]}\"")
        if len(removed) > 20:
            r.errors.append(f"{rel}: {len(removed) - 20} more removed/altered sentences")
    # em dashes and banned words in added lines only (existing authored text is not judged)
    # Voice scan on added lines. Authored primary texts and quoted definitions
    # legitimately contain em dashes and "sharp", so a line is flagged only if
    # its words are new (not a reflow of a line that was already there), and
    # the 15 primary-text pages are skipped entirely.
    diff = _git("diff", "HEAD", "-U0")
    current = None
    removed_lines: set[str] = set()
    added_lines: list[tuple[str, str]] = []
    norm = lambda t: " ".join(re.sub(r"<[^>]+>", " ", t).split())
    for line in diff.splitlines():
        if line.startswith("+++ b/"):
            current = line[6:]
        elif line.startswith("-") and not line.startswith("---") and current:
            removed_lines.add(norm(line[1:]))
        elif line.startswith("+") and not line.startswith("+++") and current:
            added_lines.append((current, line[1:]))
    removed_blob = " ".join(removed_lines)
    for current, line in added_lines:
        if current in MARGIN_SLUGS or current.endswith((".js", ".css")):
            continue
        n = norm(line)
        if not n or n in removed_lines or (len(n) > 20 and n in removed_blob):
            continue
        if "\u2014" in line:
            r.errors.append(f"{current}: added line contains an em dash: {line[:80].strip()}")
        if re.search(r"(?<![\"'\u201c])\bsharp\b(?![\"'\u201d])", line, re.I):
            r.errors.append(f"{current}: added line uses 'sharp'")
    r.checked.append("visible content text (sidebar, nav, footer, page header excluded) removed from changed pages vs HEAD; em dashes and 'sharp' in new lines (primary texts and scripts skipped)")
    return r


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def _print(r: Report, title: str) -> int:
    print(f"== {title} ==")
    print("Checked:")
    for c in r.checked:
        print(f"  - {c}")
    print(f"Errors ({len(r.errors)}):")
    for e in r.errors:
        print(f"  ! {e}")
    print(f"Warnings ({len(r.warnings)}):")
    for w in r.warnings:
        print(f"  ? {w}")
    print("Not checked: factual accuracy, voice of existing prose, citation correctness, visual rendering.")
    return 1 if r.errors else 0


def main(argv: list[str]) -> int:
    if len(argv) < 2 or argv[1] not in ("check", "diff", "route", "voice"):
        print(__doc__)
        return 2
    cmd = argv[1]
    if cmd == "check":
        return _print(check_site(), "Site check")
    if cmd == "diff":
        return _print(check_diff(), "Uncommitted change check")
    if cmd == "route":
        res = route_task(" ".join(argv[2:]))
        print(res.payload if res.accepted else f"REJECTED: {res.reason}")
        return 0 if res.accepted else 1
    if cmd == "voice":
        text = Path(argv[2]).read_text(encoding="utf-8")
        errs, warns = validate_text(text)
        for e in errs:
            print(f"  ! {e}")
        for w in warns:
            print(f"  ? {w}")
        print(f"{len(errs)} errors, {len(warns)} warnings")
        return 1 if errs else 0
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
