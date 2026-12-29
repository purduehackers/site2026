---
question: 'How do I make a two-player Scratch game on one keyboard?'
title: 'Build a two-player game on one keyboard | Purdue Hackers'
description: 'Give two players control of one telescope in Scratch. Split the keys between them, catch three stars and test that both players can move at once.'
heading:
  - 'Two players'
  - 'one keyboard'
lead: 'Give one player A and D to aim a telescope left and right in Scratch. Give the other player the up and down arrows and check all four keys in the same loop.'
action:
  label: 'Open the Scratch editor'
  href: 'https://scratch.mit.edu/projects/editor/'
photo: '../../../assets/topics/art/games/local-multiplayer.webp'
alt: 'The A and D keys and two arrow keys point to a telescope sight with a bright star.'
jump: 'Split the controls'
section: 'Star hunt'
summary: 'Draw two small sprites in Scratch, a cross for the telescope sight and a star for the target. Center each drawing in its costume. We’ll move the star every time the sight touches it.'
inset:
  label: 'Three sightings'
  text: 'Put the star at (120, 90), then (-120, 60), then (60, -90). Keep the sight and star about 10 pixels tall each so both players have to move between catches.'
next:
  - label: 'Try a one-button timing game'
    href: '/games/one-button-game/'
  - label: 'Plan a demo for two players'
    href: '/demos/two-people/'
---

### Give each key its own check

On the sight, start with the green flag and go to (0, 0). Add a **forever** loop with four separate **if** blocks. Use [key pressed](https://scratch.mit.edu/help/studio/tips/blocks/key-pressed/) in each one. Change x by -3 for A and 3 for D. Change y by 3 for Up and -3 for Down.

### Move the star after a catch

On the star, start with the green flag and go to (120, 90). Wait until the star is [touching the sight](https://scratch.mit.edu/help/studio/tips/blocks/touching/), then go to the second position. Wait for another touch before moving to the third. On the third touch, say “Found all three!” for two seconds and stop all scripts.

### Try a diagonal together

Hold D and Up together. The sight should move diagonally. Let go of Up and it should keep moving right. If it only ever moves right, check whether Up is inside an **else** branch. At [Hack Night](/hack-night/first-visit/), time a round, swap seats and try to beat it.
