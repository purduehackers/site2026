---
question: 'How do I shuffle a deck fairly in Python with Fisher-Yates?'
title: 'Code a fair card shuffle in Python | Purdue Hackers'
description: 'Follow three swaps through a four-card deck. See why the last card has to be allowed to stay put and how Fisher-Yates gives all 24 orders an equal chance.'
heading:
  - 'Shuffle'
  - 'four cards'
lead: 'Fill the deck from the back. Pick any card left, including the one already in the last open spot. Swap it into that spot and leave it there for the rest of the shuffle.'
action:
  label: 'Get the Python shuffle'
  href: '#code'
photo: '../../../assets/topics/art/games/shuffle.webp'
alt: 'Three cards fan out behind a yellow card illustrated with a moth, stars and a crescent moon.'
jump: 'Follow three swaps'
section: 'Deal me in'
summary: 'Lay out four cards marked A, B, C and D. Python counts their positions from 0 to 3. We’ll fill position 3 first, then 2, then 1. The card left over gets position 0.'
inset:
  label: 'One possible run'
  text: 'Start with ABCD. Pick position 1 for slot 3 and get ADCB. Pick 2 for slot 2 and keep ADCB. Pick 0 for slot 1 and finish with DACB.'
next:
  - label: 'Make a cooperative card game'
    href: '/games/card-game/'
  - label: 'Shuffle a roster into teams'
    href: '/software/split-teams/'
---

### Print the deck after every swap

Run this Fisher-Yates shuffle in Python. Each line shows the slot you filled, the position you picked and the new order. Your three picks can differ from ours.

```python
from random import randrange

deck = list("ABCD")
for i in range(len(deck) - 1, 0, -1):
    j = randrange(i + 1)
    deck[i], deck[j] = deck[j], deck[i]
    print(i, j, "".join(deck))
```

### Let D stay put

[Python’s randrange](https://docs.python.org/3/library/random.html#random.randrange) stops short of its upper limit. On the first pass, `randrange(4)` can pick 3. Drop the `+ 1` and D loses its chance to finish last.

### Account for all 24 orders

Each final order tells you exactly which card you picked for each slot. With four equally likely choices, then three, then two, each order has a 1 in 24 chance. Getting the same last card every time? Share the loop and its three lines of output in [#code on the Purdue Hackers Discord](https://discord.gg/5paFjKzdPE) so we can check your range.
