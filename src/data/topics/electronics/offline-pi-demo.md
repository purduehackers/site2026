---
question: 'How do I demo a Raspberry Pi at Hack Night without Wi-Fi?'
title: 'Demo a Raspberry Pi offline at Hack Night | Purdue Hackers'
description: 'Run a Raspberry Pi demo without Wi-Fi. Replay six sample light readings in Python and check the output on the Pi’s own screen before Hack Night.'
heading:
  - 'Offline'
  - 'Pi demo'
lead: 'Save six sample readings on your Raspberry Pi and replay them on its own screen. You can show the whole graph at Hack Night even when the live feed is offline.'
action:
  label: 'See the Python example'
  href: '#code'
photo: '../../../assets/topics/art/electronics/offline-pi-demo.webp'
alt: 'A small circuit board with two rows of pins connects to a display plotting a yellow curve.'
jump: 'Run a local replay'
section: 'Light levels'
summary: 'Our sample graph shows a lamp getting brighter and dimmer. Each row represents half a second. The brightest reading comes third, so you can tell at a glance if the sequence ran in order.'
inset:
  label: 'What you’ll see'
  text: 'SAMPLE REPLAY appears first. The six bars are 1, 3, 8, 5, 2 and 1 characters wide. DONE appears after three seconds.'
next:
  - label: 'Read values in Serial Monitor'
    href: '/electronics/serial-monitor/'
  - label: 'Share a midnight Checkpoint'
    href: '/hack-night/checkpoints/'
---

### Save the graph on the Pi

Open a text editor on your Raspberry Pi and save this as `replay.py` in your home folder. The six numbers are sample light levels. Keep the label visible so everyone knows you’re replaying sample data.

```python
from time import sleep

samples = [1, 3, 8, 5, 2, 1]
print("SAMPLE REPLAY")
for level in samples:
    print("#" * level, flush=True)
    sleep(0.5)
print("DONE")
```

### Try it without Wi-Fi

Use a keyboard and display attached to the Pi. With Wi-Fi off and Ethernet unplugged, open a terminal on the Pi and run `python3 ~/replay.py`. Check the third bar and the final line. Run the command again to start over.

### Take it to Hack Night

Replace the six numbers with your own readings scaled from 1 to 10. At [Hack Night](https://events.purduehackers.com/events/hack-night), ask someone to guess when you held the lamp closest to the sensor. Replay the graph to show them.
