---
question: 'How do I use git bisect to find the commit that broke my project?'
title: 'Find the first broken commit with git bisect | Purdue Hackers'
description: 'Try git bisect with five cards and a friend at Hack Night. Two tests reveal which version of a game first awarded two points for one click.'
heading:
  - 'Find the'
  - 'bad commit'
lead: 'Give Git one commit that worked and one that broke. Run the same test on the version it picks in between. Each answer cuts down the number of commits left to check.'
action:
  label: 'Try the paper test'
  href: '#example'
photo: '../../../assets/topics/art/open-source/git-bisect.webp'
alt: 'A yellow dial lights up the middle commit on a branching metal track.'
jump: 'Which click counts twice?'
section: 'Five cards'
summary: 'Try this with a friend at Hack Night. One of you plays Git. The other tests a game where clicking a star should add one point. You can leave both laptops closed.'
inset:
  label: 'If you’re playing Git'
  text: 'Number five cards from 1 to 5, oldest first. Write the score after one click on the back of each card in order. Use 1, 1, 1, 2, 2. Show only the first and last scores.'
next:
  - label: 'Write a bug report'
    href: '/open-source/report-a-bug/'
  - label: 'Debug with a partner'
    href: '/hack-night/pair-programming/'
---

### Mark both ends

Card 1 works. Card 5 counts twice. In this game’s straight line of five commits, the newest is `HEAD` and the oldest is four steps back. [Git’s bisect command](https://git-scm.com/docs/git-bisect) takes the broken one first. `git bisect start HEAD HEAD~4` picks card 3.

### Flip the middle card

One click earns one point on card 3. Tell Git with `git bisect good`. Set cards 1 and 2 aside. Card 3 is now the last version you know works, and Git picks card 4 next.

### Catch the extra point

Card 4 scores two. With `git bisect bad`, Git reports the fourth commit as the first bad one. Write down its ID before using `git bisect reset` to return to your starting version. Now you know which change to read.
