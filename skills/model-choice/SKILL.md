---
name: model-choice
description: Use before raising any agent, to pick its model and effort.
---

# Model choice

| Kind of work | Model and effort |
|---|---|
| A single lookup or check | Haiku 5.5, medium |
| Reading, mechanical work, ordinary code, installing | Sonnet 5.6, low |
| Leading others, design, the hardest code, an unknown cause | Opus 5.6, low |
| Analysis that nobody will check | Opus 5.6, high |
| Review | The same as the work it reviews |
| When the weaker one failed at this very task | Sonnet 5.6 low, then Opus 5.6 low, then Opus 5.6 high |
| Fable, xhigh and max | Only when the person asks |

- Name both model and effort when you raise an agent.
- A lead does not do the hard work itself. It raises an agent from the row that fits, stronger or weaker than itself.
- When two rows fit, take the weaker.
- Split work that is mostly reading with a conclusion at the end: the reading row reads, a stronger row concludes.
- On another provider's models, the table says only how strong a model the work needs.

A finished run only means the agent stopped, so check the result.

**A fault of Model Choice itself.** When it does something else than its texts say, report it. Ten lines at most: what you did, what happened, what should have happened, the version, and the system. Replace every name, address, path and key by an invented one.
When a conversation called "Model Choice • Lead" or "Skills • Lead" is among this person's, send the report there. Otherwise look whether the fault is known (`gh issue list -R krzysztofdudek/ModelChoice --state all --search "<words>"`, with general words, never a name or a path of the person). When it is not, show the person the exact text, and open the issue only after their yes.
