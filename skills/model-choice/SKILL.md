---
name: model-choice
description: Use before raising any agent, to pick its model and effort.
---

# Model choice

| Kind of work | Model and effort |
|---|---|
| Leading: splitting work, handing it out, judging what comes back | Opus 5.6, low |
| A single lookup or check | Haiku 5.5, medium |
| Mechanical work, where a test or a check decides | Haiku 5.5, medium |
| Reading, searching, summarizing | Sonnet 5.6, low |
| Ordinary and hard code | Sonnet 5.6, low |
| The hardest work: code design, an unknown cause, a takeover | Opus 5.6, high |
| Analysis and judgement | Opus 5.6, high |
| Open work with no defined goal | Opus 5.6, high (Fable 5.2, high, if the person asks for Fable) |
| Review | The row of the work it reviews |

- Name both model and effort when you raise an agent.
- A lead does not do the hard work itself. It raises an agent from the row that fits, stronger or weaker than itself.
- When two rows fit, take the weaker.
- Start low. When the weaker agent failed at this very task, take the next stronger model in the table.
- Split work that is mostly reading with a conclusion at the end: the reading row reads, a stronger row concludes.
- Use Fable, xhigh and max only when the person asks for them.
- On another provider's models, the table says only how strong a model the work needs.

Opus 5.6 runs tests about as often per tool call as Sonnet 5.6, but its threads are longer, so one agent runs more of them. Say in the order how much testing is enough. A finished run only means the agent stopped, so check the result.
