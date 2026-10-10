# .textbook-agent

The agent that maintains *Ancient World Literature* (ENGL-2310). Modeled on `windsurf-project/.grader-agent`.

| File | Role |
|---|---|
| `SOUL.md` | Why the agent exists and what it answers for |
| `IDENTITY.md` | Role, lanes, what it does and does not do, escalation triggers |
| `USER.md` | Professor Ladd's context, standing rules, output contract, trust stage |
| `MAP.md` | Every section, page, Brightspace item, the design system, code conventions, open discrepancies |
| `constitution.py` | Loads SOUL + IDENTITY + USER + MAP (+ playbook) as the system prompt |
| `manager.py` | Routes tasks to a lane; validates drafted prose; audits the site (`check`) and uncommitted edits (`diff`) |
| `playbooks/` | One procedure per lane |

Skills live in `.windsurf/skills/` (local only; `.windsurf/` is in `.gitignore`): `update-course` (existing), `verify-site`, `add-module-page`, `edit-glossary`, `maintain-margin`, `update-sacred-mathematics`.

## Commands (from the repository root)

```
python .textbook-agent/constitution.py
python .textbook-agent/manager.py check
python .textbook-agent/manager.py diff
python .textbook-agent/manager.py route "describe the task"
python .textbook-agent/manager.py voice path/to/draft.md
```
