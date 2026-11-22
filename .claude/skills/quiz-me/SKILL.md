---
name: quiz-me
description: Quiz me on recent code to check I understand it.
disable-model-invocation: true
---

What to quiz me on: $ARGUMENTS if I named something (a file, folder
or commit). Otherwise my uncommitted changes (git diff HEAD), or if
there are none, the most recent commit (git show HEAD).

Ask 3-5 questions, one at a time, and wait for each answer. Mix three
kinds: what does this line do, why was it built this way, and what
would break if we changed it. Don't hint at answers in the questions.

Grade each answer honestly. If I'm wrong or vague, explain, then ask
one follow-up on the same idea.

At the end, append what I missed, with today's date, to
notes/learning-log.md. Create the file if it doesn't exist.
