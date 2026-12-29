---
question: 'How do I know when my side project is done?'
title: 'Know when your side project is done | Purdue Hackers'
description: 'Write an acceptance test for a side project at Purdue. Try a two-player quiz buzzer, swap who goes first and see exactly when to call it done.'
heading:
  - 'Is your'
  - 'project done?'
lead: 'Write a test with a starting point, steps and a result you can see. Call this version done when a friend can follow the steps and get that result without your help.'
action:
  label: 'See the two-round test'
  href: '#example'
photo: '../../../assets/topics/art/projects/definition-of-done.webp'
alt: 'Two wired quiz buzzers, one glowing yellow and the other dark, connect to a reset switch.'
jump: 'Write an acceptance test'
section: 'First buzz'
summary: 'On a two-player quiz buzzer, whoever buzzes first gets to answer. Their light should come on and the other one should stay off until someone presses Reset.'
inset:
  label: 'A test you can copy'
  text: 'Press Reset. Both lights go out. Press left, then right. Only the left light comes on. Reset again and press right, then left. Only the right light comes on.'
next:
  - label: 'Finish the physical build'
    href: '/projects/finish-a-build/'
  - label: 'Check for double button presses'
    href: '/electronics/button-bounce/'
---

### Spell out what counts

Watch the second player’s light when they press their button. Even a flash makes it hard to tell who gets to answer. Count that as a failed round.

### Give the instructions to a friend

At [Hack Night](/hack-night/first-visit/), hand over the buzzer and the written test. Have your friend mark the first step where the lights differ from what you wrote. If the left button always wins, you’ll catch it in the second round.

### Draw the line for this version

Fix the step that failed and run both rounds again from Reset. Once they pass, you have a buzzer you can play a round with. Put the scoreboard on a fresh page and [share what works](/projects/share-your-work/).
