---
question: 'How can two people play a local multiplayer game on one keyboard at Purdue?'
title: 'Build a two-player game on one keyboard | Purdue Hackers'
description: 'Give two players control of one telescope in Scratch. Split the keys between them, catch three stars and test simultaneous input at Purdue Hack Night.'
heading:
  - 'Two players'
  - 'one keyboard'
lead: 'Sit next to a friend and steer the same telescope. One of you aims left and right with A and D. The other aims up and down with the arrow keys. Find three stars together.'
action:
  label: 'Build it in Scratch'
  href: 'https://scratch.mit.edu/projects/editor/'
photo: '../../../assets/topics/art/games/local-multiplayer.webp'
alt: 'The A and D keys and two arrow keys point to a telescope sight with a bright star.'
jump: 'Split the controls'
section: 'Star hunt'
summary: 'Draw two small sprites in Scratch. Make a cross for the telescope sight and a star for the target. Start the sight in the middle of the stage. We’d put the first star up and to the right so both players have a job.'
inset:
  label: 'Three sightings'
  text: 'Put the stars at (120, 90), (-120, 60) and (60, -90), one at a time. Each trip needs both players, even the short drop between the first two stars.'
next:
  - label: 'Try a one-button timing game'
    href: '/games/one-button-game/'
  - label: 'Plan a demo for two players'
    href: '/demos/two-people/'
---

### Give each key its own check

When the green flag runs, send the sight to (0, 0) and start a forever loop. Add four separate if blocks using [key pressed](https://scratch.mit.edu/help/studio/tips/blocks/key-pressed/). Change x by -3 for A and 3 for D. Change y by 3 for Up and -3 for Down.

### Move the star after a catch

On the star, go to the first position when the flag runs. Wait until the star is [touching the sight](https://scratch.mit.edu/help/studio/tips/blocks/touching/), then go to the second position. Repeat for the third. On the last catch, have the star say “Found all three!” for two seconds, then stop all scripts.

### Try a diagonal together

Hold D and Up at once. The sight should travel diagonally. If it only moves right, check whether you tucked Up inside an else branch. Bring your laptop to a [Friday Hack Night](/hack-night/first-visit/) at Purdue. Time a round on your phone, swap seats and try to beat it.
