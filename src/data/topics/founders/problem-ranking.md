---
question: 'How can I rank three customer problems I saw during one shift?'
title: 'Rank customer problems by time lost | Purdue Hackers'
description: 'Use a table of delays from one board game return desk to pick the first problem to tackle. Check whether one long delay changes the ranking.'
heading:
  - 'Rank three'
  - 'problems'
lead: 'Pick a result the group wants and compare every delay against it. To get games back on the shelf faster, count the seconds each problem held up the return desk.'
action:
  label: 'Copy the delay table'
  href: '#code'
photo: '../../../assets/topics/art/founders/problem-ranking.webp'
alt: 'Ball bearings roll down three bent sorting chutes of different lengths, with the middle chute highlighted in yellow.'
jump: 'Which delay would you tackle first?'
section: 'Game night'
summary: 'For this example, a Purdue club has one volunteer checking in 20 board games, one box at a time. They want to spend less time closing up after everyone leaves.'
inset:
  label: 'A close call'
  text: 'Six times the volunteer had to find a shelf label. Each search took 15 seconds. Together those searches cost 90 seconds, just 10 seconds less than tracking down two missing lids.'
next:
  - label: 'Time a job as it happens'
    href: '/founders/customer-observation/'
  - label: 'Set a baseline for a pilot'
    href: '/startups/pilot-metrics/'
---

### Give each pause one row

Write down what the volunteer went looking for and how long they spent looking. If a search for a lid also turns up a stray die, count that time once. Here’s how we’d total the pauses for all 20 games.

```csv
Missing,Count,Total seconds
Lid,2,100
Shelf label,6,90
Die,3,45
```

### Look inside the largest total

One lid took 95 seconds to find. The other took five. That first lid alone changed the order of your list. Set it aside for a moment and shelf labels move to the top.

### Try the easy change

Keep the long search in your notes. If that lid regularly goes missing, we’d start there. If it was a one-time mix-up, try writing shelf numbers inside the boxes. Time the same three delays over another 20 returns and see which one costs the volunteer the most time now.
