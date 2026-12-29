---
question: 'Where can I ask other Purdue students for help debugging my code?'
title: 'Get help debugging your code at Purdue | Purdue Hackers'
description: 'Ask a coding question in #code on the Purdue Hackers Discord. See how two scores and one line of Python can give someone enough to try your bug.'
heading:
  - 'Stuck on'
  - 'a bug'
lead: 'Ask us in #code on the Purdue Hackers Discord. Tell us what you expected, what you got and the smallest thing we can run to see the same bug.'
action:
  label: 'Ask on Discord'
  href: 'https://discord.gg/5paFjKzdPE'
photo: '../../../assets/topics/art/community/technical-questions.webp'
alt: 'An overhead view of a yellow number two race car crossing a checkered stripe next to a mechanical stopwatch.'
jump: 'Shrink a bug to one line'
section: 'Two scores'
summary: 'You’re building a leaderboard for a racing game. Somehow an eleven-second lap keeps beating a two-second lap. Here’s how we’d ask about it in #code.'
inset:
  label: 'A question to try'
  text: 'I read lap times from a CSV in Python. sorted([''2'', ''11'']) gives me [''11'', ''2'']. How do I sort by time and keep the values as strings?'
next:
  - label: 'Decide whether to rewrite the code'
    href: '/vs/repair-or-rebuild/'
  - label: 'Report a reproducible bug on GitHub'
    href: '/open-source/report-a-bug/'
---

### Keep the part that matters

Those quotes around the numbers are a big clue. Try the line in a fresh Python session before posting it in [#code](https://discord.gg/5paFjKzdPE). If you still see the bug, we can try it without installing your game.

### Show us what changed

Run the same line with the numbers 2 and 11, this time without quotes. The order flips. Mention that in your message. You’ve narrowed the question down to how Python compares text and numbers.

### Leave the answer with the question

For whole seconds, `sorted(['2', '11'], key=int)` compares the values as integers and keeps the original strings. Reply with the line that worked and the result you got. The next person looking for the same bug can try it too.
