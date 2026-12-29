---
question: 'How do I add up a CSV column by name in Python without installing extra packages?'
title: 'Add up a CSV column in Python | Purdue Hackers'
description: 'Use Python’s built-in CSV reader to total the LEDs for three projects. Try the sample file, change one count and check that the total goes from 42 to 48.'
heading:
  - 'Total a'
  - 'CSV column'
lead: 'Use Python’s built-in csv.DictReader to find the column by name, then add the counts with sum(). For these three Hack Night projects, you’ll need 42 LEDs.'
action:
  label: 'See the CSV and Python code'
  href: '#code'
photo: '../../../assets/topics/art/software/csv-totals.webp'
alt: 'A parts table with rows of 12, 6 and 24 yellow LEDs and a total of 42.'
jump: 'How to total the LED counts'
section: 'Three rows'
summary: 'Give each project a row. Put a whole number in the “leds” column. If you’re using Excel or Google Sheets, export the sheet as a UTF-8 CSV.'
inset:
  label: 'Check the column name'
  text: 'If you see “KeyError” for “leds”, check the first row. The spelling, spaces and capitalization have to match what you put in the code.'
next:
  - label: 'Turn your counts into a parts list'
    href: '/grants/parts-list/'
  - label: 'Set up Python in VS Code'
    href: '/software/first-python-file/'
---

### Save the parts list

To try it without a spreadsheet, save these four lines as `parts.csv` in VS Code.

```csv
project,leds
clock,12
bike light,6
sign,24
```

### Read the counts by name

Save this as `total.py` in the same folder. The [CSV reader](https://docs.python.org/3/library/csv.html#csv.DictReader) takes the column names from the first row. Each count starts as text, so `int` turns it into a whole number.

```python
import csv
from pathlib import Path

path = Path(__file__).with_name("parts.csv")
with path.open(encoding="utf-8-sig", newline="") as file:
    rows = csv.DictReader(file)
    total = sum(int(row["leds"]) for row in rows)

print(total)
```

### Add six LEDs to the sign

With `total.py` open, click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run). You should see `42`. Change `sign,24` to `sign,30` in `parts.csv`, save it and run `total.py` again. You should get `48` even if you swap the two columns, headers and all.
