---
question: 'How do I add up a CSV column by name in Python without installing extra packages?'
title: 'Add up a CSV column in Python | Purdue Hackers'
description: 'Use Python’s built-in CSV reader to total parts for a project at Purdue. Read a column by name and check the result when the columns move.'
heading:
  - 'Total a'
  - 'CSV column'
lead: 'How many LEDs should your friends bring to Hack Night at Purdue? Put the counts in a spreadsheet and let Python add them up by column name, even if you rearrange the sheet.'
action:
  label: 'Explore the CSV reader'
  href: 'https://docs.python.org/3/library/csv.html#csv.DictReader'
photo: '../../../assets/topics/art/software/csv-totals.webp'
alt: 'A parts table with rows of 12, 6 and 24 yellow LEDs and a total of 42.'
jump: 'How to total the LED counts'
section: 'Three rows'
summary: 'Start in Excel or Google Sheets. Type project and leds in the first two cells of the top row. Use lowercase for both headings. Give each project a row and enter a whole number in the leds column.'
inset:
  label: 'A tiny parts list'
  text: 'Give the clock 12 LEDs, the bike light 6 and the sign 24. Your total should be 42. Change the sign to 30 and you should get 48.'
next:
  - label: 'Turn your counts into a parts list'
    href: '/grants/parts-list/'
  - label: 'Set up Python in VS Code'
    href: '/software/first-python-file/'
---

### Save the sheet beside your code

Export the sheet as a UTF-8 CSV named `parts.csv`. In the same folder, make `total.py` in VS Code. Start with `import csv` and `from pathlib import Path` on separate lines.

### Open the right file

Keep each instruction on its own line. Write `here = Path(__file__)` and `f = here.parent / "parts.csv"` so Python looks beside your program. Then add `text = f.read_text("utf-8-sig")` and `lines = text.splitlines()` to split the file into lines.

### Count by name

Put `rows = csv.DictReader(lines)` next, then `print(sum(int(r["leds"]) for r in rows))`. The [CSV reader](https://docs.python.org/3/library/csv.html#csv.DictReader) uses the first row as labels. `int` turns each count into a number. Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run). Swap the two columns in your sheet, export it again and rerun the file. You should get the same total.
