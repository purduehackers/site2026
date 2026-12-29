---
question: 'Should I fix the code that opens my drawings or change the way I save them?'
title: 'Fix the bug or rewrite the code? | Purdue Hackers'
description: 'A pixel drawing opens the wrong shape. Figure out whether to fix the reader or redesign the save file, then try both old and new drawings at Hack Night.'
heading:
  - 'Repair'
  - 'vs. rebuild'
lead: 'If a drawing opens too wide but the file lists the right width, fix the code that reads it. If all you saved was a list of pixel colors, save the dimensions too.'
action:
  label: 'Check the rocket drawing'
  href: '#example'
photo: '../../../assets/topics/art/vs/repair-or-rebuild.webp'
alt: 'An eight-pixel-wide rocket sits beside the same pixels wrapped into sixteen columns, with one row split in half.'
jump: 'Can you recover the original shape?'
section: '128 pixels'
summary: 'Draw a tall rocket in your pixel editor, save it and open it again. If the nose splits in two, check where your editor starts a new row.'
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

Make a copy of the file. If your app saves plain text, open the copy in a text editor. With a width of 8, the ninth pixel belongs at the start of the second row. If it lands beside the eighth pixel, check whether your code uses a fixed width of 16. Read the width from the file instead.

### Change what goes on disk

If the file holds only a list of pixel colors, start new files with the width and height on a line like `size 8 16`. Keep the part of your editor that paints each pixel. Have your reader check for `size` before it treats the first line as a row of colors.

### Bring an old drawing back

When an old file has no dimensions, ask for the width. At [Hack Night](/hack-night/first-visit/), try 8 for the rocket and 16 for the banner. Save each under a new name, close the editor and reopen both. The rocket should stand tall and the banner should stretch across the screen without another prompt.
