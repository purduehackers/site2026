---
question: 'How does the Purdue Hackers Bar shuffle five ingredients without moving the menu?'
title: 'How the Purdue Hackers Bar shuffles its menu'
description: 'See how the Hack Night mixer highlights five ingredients while the menu stays put. Try the same interaction with a short list and two paper markers.'
heading:
  - 'Shuffle the'
  - 'drink menu'
lead: 'The Purdue Hackers Bar shuffles a copy of the menu and highlights the first five picks on the original list. Tap the circular arrows twice and watch the highlights move.'
action:
  label: 'Try the mixer'
  href: 'https://drinks.purduehackers.com/'
photo: '../../../assets/topics/art/tools/hacker-bar.webp'
alt: 'A phone beside a fizzy lemon drink shows five of the ten Hacker Bar ingredients highlighted in yellow.'
jump: 'Make a paper prototype'
section: 'Two markers'
summary: 'Write Root Beer, Club Soda, Lemon Juice and Cherries down the side of a page. Cut out two paper circles. Label them 1 and 2 so you can follow each one through a shuffle.'
inset:
  label: 'Try a second draw'
  text: 'Put 1 beside Club Soda and 2 beside Cherries. For the second draw, slide 1 to Cherries and 2 to Lemon Juice.'
next:
  - label: 'Shuffle a roster in Python'
    href: '/software/split-teams/'
  - label: 'Make selection clear without color'
    href: '/design/color/'
---

### Keep an eye on Cherries

Cherries made both draws, but its marker changed from 2 to 1. Our [Hack Night mixer](https://drinks.purduehackers.com/) does this with five moving highlights and ten ingredients.

### Keep two lists in React

In the [menu code](https://github.com/purduehackers/drinks/blob/main/app/page.tsx), `DRINKS.map` draws the rows in order. The button saves the five picks in `ingredients`. Each row checks `ingredients.includes(drink)` to decide whether to show a highlight.

### Give each highlight a number

Look for `layoutId`. We number each highlight by its place in the draw, starting at zero. Try reversing the same five picks in your own version. All five rows stay lit, but four highlights trade places. Only the middle one stays put.
