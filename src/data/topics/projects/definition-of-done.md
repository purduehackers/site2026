---
question: 'How do I know when my side project at Purdue is done?'
title: 'Know when your side project is done | Purdue Hackers'
description: 'Write an acceptance test for a side project at Purdue. Try a two-player quiz buzzer, swap who goes first and see exactly when to call it done.'
heading:
  - 'Is your'
  - 'project done?'
lead: 'Write down where to start, what to do and exactly what you expect to see. You’re done when a friend at Purdue Hack Night can run that test and get the result you wrote down.'
action:
  label: 'Find a project teammate'
  href: '/projects/teammates/'
photo: '../../../assets/topics/art/projects/definition-of-done.webp'
alt: 'Two wired quiz buzzers, one glowing yellow and the other dark, connect to a reset switch.'
jump: 'Write an acceptance test'
section: 'First buzz'
summary: 'You’re making a quiz buzzer for two players. The first person to press a button gets to answer. Your friend needs a way to tell who won, even if both players press.'
inset:
  label: 'A test you can copy'
  text: 'Press Reset. Both lights go out. Press red, then blue. Only red stays on. Reset again and press blue, then red. This time only blue stays on.'
next:
  - label: 'Finish the physical build'
    href: '/projects/finish-a-build/'
  - label: 'Check for double button presses'
    href: '/electronics/button-bounce/'
---

### Spell out what counts

Read the test and underline each thing you can see. If both lights come on for a moment, who answers the question? Add a rule that the second player’s light must stay off the whole time.

### Give the instructions to a friend

At [Hack Night](/hack-night/first-visit/), hand over the buzzer and the written test. Have your friend mark the first step where the lights differ from what you wrote. If red always wins, you’ll catch it in the second round.

### Draw the line for this version

Fix the step that failed and run both rounds again from Reset. Once they pass, you have a buzzer you can play a round with. Put the scoreboard on a fresh page and [share what works](/projects/share-your-work/).
