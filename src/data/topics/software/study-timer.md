---
question: 'How do I make a Python study timer with a break?'
title: 'Make a Python study timer with a break | Purdue Hackers'
description: 'Build a study timer in VS Code for your next session at Purdue. Test a full work interval and a break in five seconds before setting your minutes.'
heading:
  - 'Make a'
  - 'study timer'
lead: 'Give yourself three seconds to study and two seconds off. You can watch your Python timer finish a whole round before you take it to the library at Purdue.'
action:
  label: 'See how sleep works'
  href: 'https://docs.python.org/3/library/time.html#time.sleep'
photo: '../../../assets/topics/art/software/study-timer.webp'
alt: 'A mechanical timer on a textbook with 25 minutes in yellow and five more in silver.'
jump: 'How to time both intervals'
section: 'Five seconds'
summary: 'We’d like to see three messages in the terminal. The first tells you to start, the second sends you on a break and the last one tells you when to come back.'
inset:
  label: 'Pick your pace'
  text: 'A 15-minute read and a 3-minute stretch take 900 and 180 seconds. Keep the minutes visible in your code by writing 15 * 60 and 3 * 60.'
next:
  - label: 'Time a sprint in zaps'
    href: '/lightning-time/measure-a-sprint/'
  - label: 'Demo your timer in the terminal'
    href: '/demos/terminal/'
---

### Start the clock

In VS Code, create a Python file called `study.py`. Put each instruction on its own line. Start with `import time`, then `print("Study")` and `time.sleep(3)`. Python waits about three seconds before it runs the next line.

### Take a tiny break

Add `print("Stretch")`, `time.sleep(2)` and `print("Back to work")`. Save and click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run). Keep the terminal in view. You should see Study right away, Stretch a few seconds later and Back to work around the five-second mark.

### Make it through a chapter

Replace `3` with `25 * 60` and `2` with `5 * 60` for a half-hour round. Run the file again when you’re ready to read. For a [midnight demo](/hack-night/checkpoints/), switch back to seconds so we can see the whole thing.
