---
question: 'How do I make a one-button timing game in Scratch?'
title: 'Make a one-button game in Scratch | Purdue Hackers'
description: 'Build a firefly game in Scratch. Time how long a player holds Space, give a point for getting close to one second and score five tries.'
heading:
  - 'One button'
  - 'in Scratch'
lead: 'Hold Space to light up a firefly in Scratch and let go when you think a second has passed. Reset the timer on each press and read it on release.'
action:
  label: 'Open the Scratch editor'
  href: 'https://scratch.mit.edu/projects/editor/'
photo: '../../../assets/topics/art/games/one-button-game.webp'
alt: 'A glowing firefly above a one-second pulse and a yellow space bar.'
jump: 'Start the clock on a press'
section: 'Catch light'
summary: 'Give your firefly two costumes. Duplicate your drawing and add a yellow glow to the second one. Make two variables, Score and Hold. Leave Score visible and hide Hold and the timer so players have to count in their heads.'
inset:
  label: 'Try a close call'
  text: 'Give a point for missing the one-second mark by less than 0.15 seconds. A hold of 1.12 seconds scores. A hold of 0.80 seconds misses by 0.20.'
next:
  - label: 'Give two players one keyboard'
    href: '/games/local-multiplayer/'
  - label: 'Steer a game by tilting'
    href: '/games/tilt-controls/'
---

### Start five turns

When the green flag starts the game, switch to the dark costume and set Score to zero. Put the rest of the game inside **repeat 5**. Start each turn with [wait until](https://scratch.mit.edu/help/studio/tips/blocks/wait-until/) the space key is pressed, reset the timer and switch on the glow.

### Score the release

Add another **wait until** with the green **not** block around [key space pressed](https://scratch.mit.edu/help/studio/tips/blocks/key-pressed/). Set Hold to the [timer](https://scratch.mit.edu/help/studio/tips/blocks/timer/) and go dark. Put `Hold - 1` inside **abs**. If the result is less than 0.15, change Score by 1. After the **if** block, drag the Hold variable into a **say** block so the firefly shows your time for one second.

### Try one long press

Hold Space for three seconds. You should get one miss and four more tries. If the firefly uses up all five turns, check that the second **wait until** comes before you read the timer. Pass the keyboard around at [Hack Night](/hack-night/first-visit/) and see who can get five in a row.
