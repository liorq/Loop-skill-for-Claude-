---
name: real-problem
description: Use after two failed attempts at the same thing (same error, same test failing, same fix not working, same tool call rejected). Stop trying, ask "what is the real problem here?", isolate it, and only then write code again.
---

# Real Problem

Two attempts failed. A third guess is not allowed. Stop and find out what is actually wrong.

## 1. Stop and say so

Write no code. Tell the user in one or two lines:
- what you tried twice and what happened each time (the exact error, not a summary)
- that you are stopping to find the real problem

## 2. Ask the question

Answer these in writing, briefly:
- **What did I expect, and what happened instead?**
- **What am I assuming without having checked?** List each assumption. At least one is wrong.
- **Is this even the right problem?** Maybe the goal is wrong, the file is wrong, the environment is wrong, or the thing already works and the check is broken.

## 3. Isolate

Shrink the problem until one thing explains it:
- Reproduce it with the smallest possible input. No reproduction, no fix.
- Check the cheapest assumption first with a real measurement (print the value, read the file, run the one command). Never reason about a value you can look at.
- Change one thing at a time. Split the path in half: does the failure appear before or after the midpoint?
- Stop when you can finish this sentence with evidence: "It fails because ___, and I know because ___."

If you cannot isolate it in three checks, ask the user one precise question instead of guessing. Give what you know, what you ruled out, and the one fact you need.

## 4. Only then, fix

- State the cause in one sentence and the fix in one sentence. Then write the code.
- The fix must target the cause you proved, nothing else.
- Verify with the same reproduction from step 3. If it still fails, your cause was wrong: go back to step 2, do not patch again.

## 5. Escalate to Fable

If you are Sonnet or Opus and the cause is still unknown after step 3, or a proven-cause fix failed once: consult Fable one time (Agent tool, `model: "fable"`) before another attempt. Send it only: the goal, the exact error, what you ruled out with evidence, and the smallest reproduction. Ask for the most likely cause and the one check that would confirm it. Its answer is a hypothesis to test, not a fix to apply blindly. One consult costs about 85k tokens: do it once, not in a loop.

## Never

- A third attempt that is a variation of the first two.
- "Let me try a different approach" without naming what was wrong with the last one.
- Hiding the failure: disabling the test, catching the error, loosening the check.
