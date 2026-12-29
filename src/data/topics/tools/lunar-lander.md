---
question: 'How do I get a 50-point landing in Purdue Hackers Lunar Lander?'
title: 'Land for 50 points in Lunar Lander | Purdue Hackers'
description: 'Learn the controls for Purdue Hackers Lunar Lander, slow your descent and see why a horizontal speed of zero on screen can still earn only 15 points.'
heading:
  - 'Lunar Lander'
  - 'scoring'
lead: 'For 50 points in Purdue Hackers Lunar Lander, touch down moving sideways at less than 0.5 and descending at less than 2. Watch both speed readings in the upper right.'
action:
  label: 'Play Lunar Lander'
  href: 'https://lunar.purduehackers.com/'
photo: '../../../assets/topics/art/tools/lunar-lander.webp'
alt: 'A lander fires its engine above a ledge. Its speed indicators read zero to the right and one downward.'
jump: 'Read the speed arrows'
section: 'Zero drift'
summary: 'The game rounds both speeds down for display. A horizontal speed of 0 means you’re moving sideways at less than 1. Half of that range is still too fast for 50 points.'
inset:
  label: 'Same screen, two scores'
  text: 'At a downward speed of 1, a sideways speed of 0.3 earns 50 points. At 0.8 you get 15. The screen shows 0 sideways in both cases.'
next:
  - label: 'Build a tilt-controlled docking game'
    href: '/games/tilt-controls/'
  - label: 'Tune a jump in Unity'
    href: '/games/platform-jump/'
---

### Turn before you thrust

Enter a name in [Lunar Lander](https://lunar.purduehackers.com/) and hit Launch. Left and Right rotate your ship. Up fires the engine. On a phone, use the three triangle buttons. Try a short burst while you have room to see which way you move.

### Cancel the sideways motion

If the horizontal arrow points right, tilt left a little and tap Up. As the speed drops to zero, watch the arrow. If it flips, you’ve just started drifting the other way. Turn upright so your next burst slows your fall.

### Watch the last few seconds

Aim for a downward arrow with a reading of 1. Still working on it? The [scoring rules](https://github.com/purduehackers/lunar/blob/main/src/lib/simulation.ts) give you 15 points for a harder landing with sideways speed below 1.5 and downward speed below 5.
