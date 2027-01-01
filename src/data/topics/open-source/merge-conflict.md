---
question: 'How do I resolve a Git merge conflict without losing either person’s changes?'
title: 'Keep both edits in a Git merge conflict | Purdue Hackers'
description: 'Practice resolving a two-line Git conflict in a game settings file. Keep your extra players and your teammate’s shorter match, then check the merge.'
heading:
  - 'Merge both'
  - 'edits'
lead: 'Read each version against the original file. Work out what each person changed, write the two lines you want and remove the conflict markers before you stage the file.'
action:
  label: 'Copy the practice conflict'
  href: '#code'
photo: '../../../assets/topics/art/open-source/merge-conflict.webp'
alt: 'Yellow and ivory ribbons weave through each other and emerge stitched side by side.'
jump: 'Which two lines should stay?'
section: 'Game rules'
summary: 'Four of you want to play a game at Hack Night. You added room for two more players. Your teammate cut the match down to three rounds so everyone can squeeze in a second game.'
inset:
  label: 'Before either edit'
  text: 'The game started with two players and five rounds. Circle the number that changed in each half of the conflict. You’ll need one number from each side.'
next:
  - label: 'Review a pull request'
    href: '/open-source/review-a-change/'
  - label: 'Choose a fork or branch'
    href: '/vs/fork-or-branch/'
---

### Read the markers

Copy this into a scratch file called `game.txt`. During a [Git merge](https://git-scm.com/docs/git-merge), the lines under `HEAD` come from your current branch. The lines below `=======` come from the branch you’re merging in.

```text
<<<<<<< HEAD
players=4
rounds=5
=======
players=2
rounds=3
>>>>>>> shorter-games
```

### Play one match on paper

Replace the whole block, including the markers, with `players=4` on the first line and `rounds=3` on the second. Draw the score sheet that file describes. You should have four names across the top and three rows to fill in.

### Finish a merge in progress

The scratch exercise ends here. In a real merge with just this conflict, save the file and run `git add game.txt` to mark it resolved. Check `git status` for confirmation that all conflicts are fixed. Run `git merge --continue` to create the merge commit. If an editor opens, save the message and close it.
