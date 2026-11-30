# Claude Loop Guard

The existing real-problem skill and repeat-fail hook extracted from a local Claude Code installation. Only the personal skill path in the hook reminder was replaced with ~/.claude.

## What it does

- The skill tells Claude to stop after two failed attempts, report the exact errors, question assumptions, isolate the cause, then fix.
- The hook counts failures of the same tool and target within a session. At four failures it injects a reminder to use the skill.
- A successful matching call clears its counter. A reminder also resets the counter.

This is a reminder, not an execution block or a guarantee that Claude stops. The original thresholds differ: two in the skill, four in the hook. Tool failures are counted; failing tests inside a successful shell call are not detected.

## Install

Requires Node.js and Claude Code command hooks.

1. Copy skills/real-problem to ~/.claude/skills/real-problem.
2. Copy hooks/repeat-fail.js to ~/.claude/hooks/repeat-fail.js.
3. Merge the two hook entries from settings.example.json into ~/.claude/settings.json. Keep existing settings and hooks. The example uses the hook shell's $HOME; if your shell does not provide it, use your actual absolute path.
4. Add this rule to ~/.claude/CLAUDE.md:

> After two failed attempts at the same thing, stop and invoke the real-problem skill before another attempt.

The skill's Fable escalation paragraph is preserved from the source. It applies only to Sonnet/Opus with that model available; availability was not verified.

## Verify

Run: node --test

The check uses a unique test session and removes only its own temporary counters.

## Original behavior retained

The hook silently ignores invalid JSON, defaults missing event fields, and ignores counter read/delete errors. These are properties of the supplied original, not newly added error handling. It is intended for trusted local hook events. No credentials, session logs, or full local settings are included.
