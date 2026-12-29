---
question: 'How do I convert inches to millimeters in Python?'
title: 'Convert inches to millimeters in Python | Purdue Hackers'
description: 'Write a Python converter that takes fractions or decimals from your ruler. Check that a quarter-inch spacer measures 6.35 mm in your CAD sketch.'
heading:
  - 'Inches to'
  - 'millimeters'
lead: 'Multiply inches by 25.4 to get millimeters. This Python converter takes fractions straight off your ruler, so you can type 1/4 and get 6.35 mm for your CAD sketch.'
action:
  label: 'See the converter code'
  href: '#code'
photo: '../../../assets/topics/art/software/convert-units.webp'
alt: 'Digital calipers read 6.35 mm across a yellow spacer marked 1/4 inch.'
jump: 'How to enter a fraction'
section: 'Quarter inch'
summary: 'Line up a quarter-inch spacer with the zero mark on a metric ruler. The other end should fall between 6 and 7 mm, a little closer to 6.'
inset:
  label: 'One more measurement'
  text: 'For a 1¾-inch opening, enter 1.75 or 7/4. Both should give you 44.45 mm.'
next:
  - label: 'Check your STL at the right scale'
    href: '/3d-printing/scale/'
  - label: 'Print a stamp proof at scale'
    href: '/badges/stamp-size/'
---

### Read the ruler

In VS Code, save this as `convert.py`. Python’s `Fraction` can read both `1/4` and `0.25`.

```python
from fractions import Fraction

inches = Fraction(input("Inches? "))
mm = inches * 25.4
print(round(mm, 3), "mm")
```

### Check the spacer

Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run). Type `1/4` and press Enter. You should see `6.35 mm`. One inch is [exactly 25.4 millimeters](https://www.nist.gov/pml/owm/si-units-length). Divide that by four to check the result.

### Try a thicker spacer

Run it again with `3/8`. You should get `9.525 mm`. The last line rounds the display to three decimal places at most. For your [enclosure sketch](/hardware/3d-printed-enclosures/), check that the dimension uses millimeters before you enter the number.
