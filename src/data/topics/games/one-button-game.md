---
question: 'How do I make a one-button timing game in Scratch at Purdue?'
title: 'Make a one-button game in Scratch | Purdue Hackers'
description: 'Make a firefly glow for exactly one second in Scratch. Wire the space bar to a timer, score five tries and play a round at Purdue Hack Night.'
heading:
  - 'One button'
  - 'in Scratch'
lead: 'How long is a second when you’re counting in your head? Draw a firefly in Scratch, hold Space to light it up and let go when you think a second has passed.'
action:
  label: 'Open the Scratch editor'
  href: 'https://scratch.mit.edu/projects/editor/'
photo: '../../../assets/topics/art/games/one-button-game.webp'
alt: 'A glowing firefly above a one-second pulse and a yellow space bar.'
jump: 'Start the clock on a press'
section: 'Catch light'
summary: 'Give the firefly two costumes. Duplicate your drawing and add a yellow glow to the second one. Make two variables, Score and Hold. Hide Hold and the timer so players have to count while the firefly glows.'
inset:
  label: 'Try a close call'
  text: 'Let go at 1.12 seconds and you’re off by 0.12. Give it a point. Let go at 0.80 and you’re off by 0.20, just outside the window.'
next:
  - label: 'Give two players one keyboard'
    href: '/games/local-multiplayer/'
  - label: 'Steer a game by tilting'
    href: '/games/tilt-controls/'
---

### Wait for a player

When the green flag starts the game, switch to the dark costume and set Score to zero. Add a repeat block for five turns. Inside it, [wait until](https://scratch.mit.edu/help/studio/tips/blocks/wait-until/) the space key is pressed, reset the timer and switch on the glow.

### Score the release

Wait until the space key is up using the green “not” block around [key pressed](https://scratch.mit.edu/help/studio/tips/blocks/key-pressed/). Save the [timer](https://scratch.mit.edu/help/studio/tips/blocks/timer/) in Hold and go dark. Put the subtraction block (Hold minus 1) inside the abs block. Add a point if the result is less than 0.15. Drag the Hold variable into a say block so the firefly shows your time for one second.

### Hold it for three seconds

You should get one long miss. If the firefly spends all five turns on that press, check where you put the release block. Pass the keyboard around at [Purdue Hack Night](/hack-night/first-visit/) and see who gets closest.
