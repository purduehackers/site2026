---
question: 'How do I design a tutorial level that teaches a movement rule without text?'
title: 'Teach one game move in three rooms | Purdue Hackers'
description: 'Draw three tiny levels for a spring that launches players in the direction they’re walking. Give them a free bounce, then let them aim the last one.'
heading:
  - 'Three rooms'
  - 'one move'
lead: 'Put a spring on the only way out of the first room. Rotate the room for the second bounce. In the third, let the player choose which side of the spring to step on.'
action:
  label: 'Get the map key'
  href: '#example'
photo: '../../../assets/topics/art/games/level-design.webp'
alt: 'Three miniature rooms show yellow spring tiles bouncing a tiny jumper over gaps toward an arched doorway.'
jump: 'Draw the three rooms'
section: 'Spring tiles'
summary: 'Move a token one tile at a time, up, down, left or right. Stepping onto a yellow spring sends you two more tiles in the same direction. Drop into a pit or leave the room and you’re back at the start.'
inset:
  label: 'Map key'
  text: 'S is the start, O is a spring, X is a pit and E is the exit. Draw a plain floor tile for each dot. Put each room on its own index card.'
next:
  - label: 'Test a sliding puzzle with a coin'
    href: '/games/paper-prototype/'
  - label: 'Demo a new game mechanic'
    href: '/demos/gameplay/'
---

### Room one gives you a bounce

Use `SOXE` as your blueprint. Draw a starting spot, a spring, a pit and a door in one row. Leave the letters off the card. At [Hack Night](https://www.purduehackers.com/#hack-night), ask a friend to reach the door. Let them pick the steps while you handle the springs. Their first step right sends them over the pit to the exit.

### Room two turns the jump

Draw a single column with `E`, `X`, `O` and `S` from top to bottom. Give the spring the same shape and color as before. This time, stepping up makes you fly up.

### Room three gives you a choice

Draw `XXS.` on the top row and `EXO.` below it. From the start, a step down launches you off the card. Watch for your friend to walk right, down and then left onto the spring. Before moving their token across the pit, ask where they think it’ll land.
