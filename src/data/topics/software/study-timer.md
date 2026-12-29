---
question: 'How do I make a Python study timer with a break?'
title: 'Make a Python study timer with a break | Purdue Hackers'
description: 'Build a Python study timer in VS Code. Test a full round in five seconds, then set it for 25 minutes of studying and a five-minute break.'
heading:
  - 'Make a'
  - 'study timer'
lead: 'Use time.sleep() twice in Python, once for studying and once for a break. Give yourself three seconds to study and two seconds off for the first run.'
action:
  label: 'See the five-second timer'
  href: '#code'
photo: '../../../assets/topics/art/software/study-timer.webp'
alt: 'A mechanical timer on a textbook with 25 minutes in yellow and five more in silver.'
jump: 'How to time both intervals'
section: 'Five seconds'
summary: 'Keep the terminal in view. This timer prints a message each time you switch between studying and stretching.'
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

Save this as `study.py` in VS Code. Each call to `time.sleep` tells Python how many seconds to wait before running the next line.

```python
import time

study = 3
pause = 2

print("Study")
time.sleep(study)
print("Stretch")
time.sleep(pause)
print("Back to work")
```

### Watch one round

Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run). You should see `Study` right away, `Stretch` about three seconds later and `Back to work` around the five-second mark. Then the program stops.

### Set it for half an hour

Change the two durations to `study = 25 * 60` and `pause = 5 * 60`. Save and run the file again when you’re ready to read. For a [midnight demo at Checkpoints](/hack-night/checkpoints/), switch back to the five-second version so we can see the whole thing.
