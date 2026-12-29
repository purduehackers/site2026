---
question: 'How do I split an odd number of players into two random teams in Python?'
title: 'Split a group into two random teams in Python | Purdue Hackers'
description: 'Shuffle a roster in Python and deal players into two teams for a pickup game. Check that everyone gets a spot even when seven people show up.'
heading:
  - 'Two random'
  - 'teams'
lead: 'Shuffle the roster once with random.shuffle(), then give every other player to Gold and the rest to Black. With seven players, Gold gets four and Black gets three.'
action:
  label: 'See the team picker code'
  href: '#code'
photo: '../../../assets/topics/art/software/split-teams.webp'
alt: 'Four gold pieces face three black pieces on a miniature basketball court.'
jump: 'Who gets the extra player?'
section: 'Deal them out'
summary: 'Deal the first player to Gold, the next to Black and the third to Gold again. With an odd number of players, Gold gets the last one. Swap the team names in the two print lines to give Black the extra player next game.'
inset:
  label: 'One possible draw'
  text: 'If the shuffled order is 4, 7, 3, 1, 6, 2, 5, Gold gets 4, 3, 6, 5 and Black gets 7, 1, 2. Cover every other number to check.'
next:
  - label: 'See how the Bar shuffles ingredients'
    href: '/tools/hacker-bar/'
  - label: 'Design a two-player card game'
    href: '/games/card-game/'
---

### Shuffle once

Give everyone a different number. In VS Code, save this as `teams.py`.

```python
import random

players = input("Players? ").split()
random.shuffle(players)
print("Gold", *players[::2])
print("Black", *players[1::2])
```

### Deal from the same list

Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run), type `1 2 3 4 5 6 7` and press Enter. Check that each number appears exactly once across the two lines.

The `::2` tells Python to take every other player, starting with the first. Black starts with the second player. That’s the `1` in `1::2`, since Python counts from zero.

### Add an eighth player

Run it again with `1 2 3 4 5 6 7 8`. Each team should get four. For a game at [Hack Night](/hack-night/first-visit/), you can type first names instead. Use a nickname if two people share a name.
