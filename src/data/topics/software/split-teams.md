---
question: 'How do I split a group into two random teams in Python when we have an odd number of players?'
title: 'Split a group into two random teams in Python | Purdue Hackers'
description: 'Shuffle a roster in Python and deal players into two teams for a pickup game at Purdue. Check that everyone gets a spot even when seven people show up.'
heading:
  - 'Two random'
  - 'teams'
lead: 'For your next pickup game at Purdue, give each player a number. Shuffle the numbers once in Python, then deal them to two teams the way you’d deal a deck of cards.'
action:
  label: 'Read about shuffle'
  href: 'https://docs.python.org/3/library/random.html#random.shuffle'
photo: '../../../assets/topics/art/software/split-teams.webp'
alt: 'Four gold pieces face three black pieces on a miniature basketball court.'
jump: 'Who gets the extra player?'
section: 'Deal them out'
summary: 'The first player goes to Gold, the next to Black and the third to Gold again. With an odd crowd, Gold gets one extra player. Swap the team labels in the code to give Black the extra player next time.'
inset:
  label: 'One possible draw'
  text: 'If the shuffled order is 4, 7, 3, 1, 6, 2, 5, Gold gets 4, 3, 6, 5 and Black gets 7, 1, 2. Cover every other number to check.'
next:
  - label: 'See how the Bar shuffles ingredients'
    href: '/tools/hacker-bar/'
  - label: 'Design a two-player card game'
    href: '/games/card-game/'
---

### Enter the roster

Open `teams.py` in VS Code and put `import random` on the first line. Under it, add `players = input("Players? ").split()`. You’ll type a different number for each player, with a space between numbers.

### Shuffle once

Write `random.shuffle(players)` on the next line. This rearranges the list in place. Add `print("Gold", *players[::2])` and `print("Black", *players[1::2])` on separate lines. Both take every second player from the same list. The `1` starts Black at the second spot because Python counts from zero.

### Check both teams

Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run) and enter `1 2 3 4 5 6 7`. Look for every number exactly once across the two lines. At [Hack Night](/hack-night/first-visit/), try it with eight people at your table and check that each side gets four.
