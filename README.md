# Model Choice

A skill for coding agents. Before an agent raises another agent, it picks that agent's model and effort from one short table.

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

## Where the table comes from

It comes from my own agents, between 18 and 28 December 2026. I looked at which model did which kind of work and how it ended. The table is my reading of that history. No formula computed it. No benchmark data goes into it.

## What it cannot show

- **Whether a result was right.** The history has no record of quality. "Done" means the run ended.
- **Which model is better at the same task.** I gave no task to two models on purpose. Harder work went to stronger models, and some models were used more on some days.
- **The kind of each task, for certain.** Part of it is guessed from words. The same goes for whether work was sent back.
- **Other providers.** The table names Claude models only.

Some rows rest on a handful of agents:

- **Mechanical work.** Haiku 5.5 at medium did few such tasks. It also did some code, and most of that was not sent back. Most mechanical work went to Sonnet 5.6.
- **Analysis and judgement.** Few agents did it, on Opus and on Sonnet alike.
- **Open work.** Fable 5.2 at high did a couple of tasks. Opus 5.6 at high did one, and it was sent back. Most open work went to Opus at xhigh, which the skill uses only when you ask.

The leading row and the review row are my own rules, not a result of the history. In the history most reviews went to Opus 5.6, which is often stronger than this rule gives.

## Install

**Claude Code**

```
claude plugin marketplace add krzysztofdudek/ModelChoice
claude plugin install model-choice@model-choice
```

**OpenAI Codex**

```
codex plugin marketplace add krzysztofdudek/ModelChoice
codex plugin add model-choice@model-choice
```

**GitHub Copilot CLI**

```
copilot plugin marketplace add krzysztofdudek/ModelChoice
copilot plugin install model-choice@model-choice
```

**Cursor**

```
git clone https://github.com/krzysztofdudek/ModelChoice ~/.cursor/plugins/local/model-choice
```

**Google Antigravity**

```
agy plugin install https://github.com/krzysztofdudek/ModelChoice
```

I have not tried Cursor or Antigravity.

## Add this line

Agents seldom open a skill by themselves. Put this into your `AGENTS.md` or `CLAUDE.md`:

```
Before you raise another agent, open the skill model-choice.
```

## When the table changes

An agent of mine looks every day for new, retired or repriced models, and at my own history. When a pick should change, it releases a new version. The leading and review rows change only when I say so.

[MIT](LICENSE). Made by [Krzysztof Dudek](https://github.com/krzysztofdudek).
