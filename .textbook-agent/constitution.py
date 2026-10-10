"""
Constitution loader for the Ancient Literature textbook agent.

The agent's system prompt is a concatenation of these files, loaded in this
order on every task:

    [1] SOUL.md      why the agent exists and what it answers for
    [2] IDENTITY.md  role, lanes, what it does and does not do, escalation
    [3] USER.md      who it works for, his rules, output contract, trust stage
    [4] MAP.md       the record of what exists on the site and in the LMS
    [5] playbooks/<task>.md (optional, chosen by manager.route_task)

The repository's own AGENTS.md files remain binding and are referenced from
IDENTITY.md; they are not duplicated here.

If context is tight, drop chat history before any part of the Constitution.

Usage:
    from constitution import load_constitution, build_messages
    system_prompt = load_constitution(playbook="content_edit")
"""

from __future__ import annotations

from pathlib import Path
from typing import Optional

BASE = Path(__file__).resolve().parent
FILE_ORDER = ["SOUL.md", "IDENTITY.md", "USER.md", "MAP.md"]
PLAYBOOKS = BASE / "playbooks"
SEPARATOR = "\n\n--- CONSTITUTION BOUNDARY ---\n\n"
MAX_HISTORY_CHARS = 80_000


def load_constitution(playbook: Optional[str] = None, base: Optional[Path] = None) -> str:
    root = base or BASE
    parts = []
    for name in FILE_ORDER:
        path = root / name
        if not path.exists():
            raise FileNotFoundError(f"Mandatory Constitution file missing: {path}")
        parts.append(path.read_text(encoding="utf-8").strip())
    if playbook:
        pb = PLAYBOOKS / f"{playbook}.md"
        if not pb.exists():
            raise FileNotFoundError(f"Playbook not found: {pb}")
        parts.append(pb.read_text(encoding="utf-8").strip())
    return SEPARATOR.join(parts)


def build_messages(user_input: str, playbook: Optional[str] = None,
                   chat_history: Optional[list[dict]] = None) -> list[dict]:
    system = load_constitution(playbook)
    history = list(chat_history or [])
    while history and sum(len(m.get("content", "")) for m in history) > MAX_HISTORY_CHARS:
        history.pop(0)
    return [{"role": "system", "content": system}, *history,
            {"role": "user", "content": user_input}]


if __name__ == "__main__":
    text = load_constitution()
    print(f"Constitution loaded: {len(text):,} characters from {', '.join(FILE_ORDER)}")
    for pb in sorted(PLAYBOOKS.glob("*.md")):
        print(f"  playbook available: {pb.stem}")
