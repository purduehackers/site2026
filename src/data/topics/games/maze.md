---
question: 'How do I generate a maze on paper with exactly one solution?'
title: 'Draw a maze with one solution | Purdue Hackers'
description: 'Turn nine squares into a maze by erasing eight walls. Follow a pencil trail through a dead end, then check that every square is reachable.'
heading:
  - 'Draw a maze'
  - 'that works'
lead: 'Start with all the walls in place. Each time you erase one, connect a square you’ve reached to a new one. You can give the maze plenty of dead ends this way without making a loop.'
action:
  label: 'Trace our nine squares'
  href: '#example'
photo: '../../../assets/topics/art/games/maze.webp'
alt: 'A cutaway maze cube with a yellow route through the raised walls on top and exposed corridors below.'
jump: 'Which walls can you erase?'
section: 'Pencil trail'
summary: 'Draw a three-by-three grid. Label columns A, B and C from left to right and rows 1, 2 and 3 from top to bottom. Mark A1 as the start and C3 as the finish.'
inset:
  label: 'Try our maze'
  text: 'Erase a wall at each step from A1 through B1, C1, C2, B2, B3, A3 and A2. Retrace your steps to B3. Erase the wall from B3 to C3.'
next:
  - label: 'Build a sliding puzzle on paper'
    href: '/games/paper-prototype/'
  - label: 'Design three puzzle rooms'
    href: '/games/level-design/'
---

### Make your own path

On a fresh grid, put a dot in A1. Pick any blank square that shares a wall with yours. Erase that wall, step across and add a dot. Keep going, even if you reach the finish.

### Back out of a dead end

When you run out of blank neighbors, walk backward along your trail until you find one. Leave the walls alone on the way back. Start carving again from there. Stop when every square has a dot.

### Check all nine squares

Make a clean copy for [#ship on the Purdue Hackers Discord](https://discord.gg/5paFjKzdPE). On your original, shade every square you can reach from A1 through openings. Look for nine shaded squares and eight missing inside walls. Together those checks give you a **spanning tree**, with exactly one route between any two squares if you never revisit a square. Ask someone to count the steps to C3. Our maze takes six.
