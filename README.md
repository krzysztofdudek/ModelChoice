# Model Choice

A skill for coding agents. Before an agent raises another agent, it picks that agent's model and effort from one short table.

| Kind of work | Model and effort |
|---|---|
| A single lookup or check | Haiku 5.5, medium |
| Reading, mechanical work, ordinary code, installing | Sonnet 5.6, low |
| Leading others, design, the hardest code, an unknown cause | Opus 5.6, low |
| Analysis that nobody will check | Opus 5.6, high |
| Review | The same as the work it reviews |
| When the weaker one failed at this very task | Sonnet 5.6 low, then Opus 5.6 low, then Opus 5.6 high |
| Fable, xhigh and max | Only when the person asks |

Two hooks come with the plugin and need Node.js: one gives your agent the short list when a session starts (in Claude Code and Codex also after a clear or a compaction), and one, in Claude Code and Codex only, stops a call for Opus at high, or for Fable, xhigh or max, until the order says why. In T3 Code it also stops, once, a message to a thread on this computer that already runs that strong (Node.js 22.13 or newer).

## Where the table comes from

The list comes from independent boards that let agents do real work and publish the result and the price for each effort. It names the cheapest option that does the work. An agent of mine repeats this every day and releases a new version when a pick changes.

The boards: [Bug Hunt Bench](https://github.com/phuryn/bug-hunt-bench), [AutomationBench](https://zapier.com/benchmarks), and CursorBench as [Epoch AI](https://epoch.ai/benchmarks) publishes it (CC BY).

- **Other providers.** The table names Claude models only.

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

[MIT](LICENSE). Made by [Krzysztof Dudek](https://github.com/krzysztofdudek).
