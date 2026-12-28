# Changelog

## 0.5.0 (2026-12-28)

Your agent is now told to give new work to a fresh agent, and to report a fault of Model Choice itself. In T3 Code, a message to a thread on this computer that runs Opus at high, or Fable, xhigh or max, is stopped once.

### For the agent that updates

- **Why:** the hook before an agent is raised now also runs before `t3_thread_send`, so it has changed.
- **Do:** ask the person to trust the changed hook in Codex, with `/hooks`.
- **Only when:** Codex is used.
- **Restarts:** none.
- **Check:** `/hooks` in Codex shows the hook of Model Choice as trusted.

## 0.4.0 (2026-12-28)

Added two hooks: your agent now gets the short list of picks when a session starts, and in Claude Code and Codex a call for Opus at high, or for Fable, xhigh or max, is stopped until the order says why.

## 0.3.0 (2026-12-28)

The picks now come from independent boards and no longer from the record of my own agents. Design, the hardest code and an unknown cause: Opus 5.6 at low, before at high. Mechanical work: Sonnet 5.6 at low, before Haiku 5.5. Open work has no row of its own any more.

## 0.2.0 (2026-12-28)

Added a row for the agent that leads others: Opus 5.6 at low.

## 0.1.0 (2026-12-28)

First version: a skill that helps your agent pick the model and effort of every agent it raises, from one short table. It comes with plugins for Claude Code, OpenAI Codex, GitHub Copilot CLI, Cursor and Google Antigravity.
Add the line from the README to your `AGENTS.md` or `CLAUDE.md`, because agents seldom open a skill by themselves.
