---
question: 'Should I fix a bug or rewrite part of my software project at Purdue Hack Night?'
title: 'Fix the bug or rewrite the code? | Purdue Hackers'
description: 'A pixel drawing opens the wrong shape. Figure out whether to fix the reader or redesign the save file, then try both old and new drawings at Hack Night.'
heading:
  - 'Repair'
  - 'vs. rebuild'
lead: 'Before you rewrite your project at Purdue Hack Night, open one broken file. If it contains everything the program needs, fix the reader. If a detail is missing, change what you save.'
action:
  label: 'Bring a bug on Friday'
  href: '/hack-night/first-visit/'
photo: '../../../assets/topics/art/vs/repair-or-rebuild.webp'
alt: 'An eight-pixel-wide rocket sits beside the same pixels wrapped into sixteen columns, with one row split in half.'
jump: 'Can you recover the original shape?'
section: '128 pixels'
summary: 'You made a tiny pixel editor. You draw a tall rocket, save it and open it again. Now you’re looking at a wide mess of fins and flames. Start by counting the squares.'
inset:
  label: 'Same colors, two shapes'
  text: 'A rocket 8 pixels wide and 16 tall uses 128 pixels. A banner 16 wide and 8 tall uses 128 too. Counting pixels alone won’t tell you where a row ends.'
next:
  - label: 'Write down how it breaks'
    href: '/open-source/report-a-bug/'
  - label: 'Ask someone to debug with you'
    href: '/community/technical-questions/'
---

### Look for the width

Save a copy of the rocket. Open the copy in a text editor if your app saves plain text. Say the file lists a width of 8, but your code starts a new row every 16 pixels. Read the width from the file and try the rocket again.

### Change what goes on disk

If the file holds only a list of pixel colors, start new files with the width and height on a line like `size 8 16`. Keep the part of your editor that paints each pixel. Have your reader check for `size` before it treats the first line as a row of colors.

### Bring an old drawing back

Ask for the width when someone opens an older file. Try 8 for the rocket and 16 for the banner. Save each under a new name, close the editor and reopen both at [Hack Night](/hack-night/first-visit/). The rocket should stand upright without another question.
