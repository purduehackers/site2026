---
question: 'How can I make an inches to millimeters converter in Python for a CAD project at Purdue?'
title: 'Convert inches to millimeters in Python | Purdue Hackers'
description: 'Turn a ruler measurement into millimeters for your next CAD project at Purdue. Write a Python converter and test it with a quarter-inch spacer.'
heading:
  - 'Inches to'
  - 'millimeters'
lead: 'Your ruler shows inches and your CAD sketch uses millimeters. Multiply the inches by 25.4 in Python and try the result on a part you’re drawing at Purdue.'
action:
  label: 'Plan a printed enclosure'
  href: '/hardware/3d-printed-enclosures/'
photo: '../../../assets/topics/art/software/convert-units.webp'
alt: 'Digital calipers read 6.35 mm across a yellow spacer marked 1/4 inch.'
jump: 'How to enter a fraction'
section: 'Quarter inch'
summary: 'Pick a dimension you can check by eye. We’ll start with a quarter-inch spacer and use the millimeter marks on the other edge of a ruler to check the answer.'
inset:
  label: 'One more measurement'
  text: 'A 1¾-inch opening is 1.75 inches. Try 1.75 in your converter. The answer should be 44.45 mm, just under halfway between 44 and 45 on the ruler.'
next:
  - label: 'Check your STL at the right scale'
    href: '/3d-printing/scale/'
  - label: 'Print a stamp proof at scale'
    href: '/badges/stamp-size/'
---

### Ask for inches

Make `convert.py` in VS Code. Type `entry = input("Inches? ")` on the first line and `inches = float(entry)` on the second. The answer comes in as text. `float` lets Python do math with a decimal like `0.25`.

### Label the answer

One inch is [exactly 25.4 millimeters](https://www.nist.gov/pml/owm/si-units-length). Add `mm = inches * 25.4` and then `print(round(mm, 3), "mm")` on a new line. We round the displayed result to at most three decimal places and keep the original value in `mm`.

### Check the spacer

Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run). Enter `0.25` for a quarter inch. You should get `6.35 mm`. For a mark at three eighths, divide 3 by 8 first and enter `0.375`. Look for `9.525 mm` before changing your [enclosure sketch](/hardware/3d-printed-enclosures/).
