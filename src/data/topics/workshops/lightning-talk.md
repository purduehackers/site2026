---
question: 'How do I teach a coding trick in a five-minute lightning talk at Purdue?'
title: 'Give a five-minute coding talk | Purdue Hackers'
description: 'Teach a JavaScript sorting trick in five minutes at Purdue. Ask for a prediction, run three lines in Chrome and let the room fix a leaderboard.'
heading:
  - 'Five minutes'
  - 'to teach'
lead: 'Ask us who came second in a game with three players. For a five-minute lightning talk at Hack Night, show us how JavaScript can get the winner right and the runner-up wrong.'
action:
  label: 'See the five-minute plan'
  href: '#example'
photo: '../../../assets/topics/art/workshops/lightning-talk.webp'
alt: 'Above a lectern and microphone, three sets of bars show a list being sorted by height.'
jump: 'Why did 12 come before 3?'
section: 'Three scores'
summary: 'Your players scored 8, 12 and 3 points. Put those numbers on screen in the order they came in. We want the highest score at the top.'
inset:
  label: 'Your cue card'
  text: 'First minute, get a prediction. Spend two minutes explaining why 12 came first. Give us the last two minutes to put all three scores in order.'
next:
  - label: 'Pitch a workshop for Hack Night'
    href: '/workshops/propose-a-workshop/'
  - label: 'Make a terminal demo readable'
    href: '/demos/terminal/'
---

### Get a vote

Open the [Console in Chrome](https://developer.chrome.com/docs/devtools/console/javascript). Type `[8, 12, 3].sort()` and ask us to call out the order before you hit Enter. You’ll get `[12, 3, 8]`. The winner’s in the right spot. Look who came second.

### Show us what JavaScript sees

Write “8”, “12” and “3” side by side. By default, [JavaScript sorts these as text](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort). The first character of “12” is “1”, which comes before “3”. Run `[8, 12, 3].sort((a, b) => a - b)` to compare numbers. A negative answer puts `a` before `b`. Now you get `[3, 8, 12]`, lowest score first.

### Let us fix the leaderboard

Ask how we’d change the subtraction to put the winner back on top. Try `[8, 12, 3].sort((a, b) => b - a)`. Leave `[12, 8, 3]` on screen and ask someone to explain how 8 finally beat 3.
