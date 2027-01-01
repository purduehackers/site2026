---
question: 'How do I bring a new cofounder into a startup I’ve already started at Purdue?'
title: 'Bring a new cofounder into your project | Purdue Hackers'
description: 'Give your new cofounder a working copy and one customer problem. Try an Excel booking fix together at Purdue and check it on a second laptop.'
heading:
  - 'Your new'
  - 'cofounder'
lead: 'Give your cofounder the last version a customer used, a way to reproduce one problem and the story behind it. Let them make the first change on their laptop.'
action:
  label: 'Borrow the starter note'
  href: '#example'
photo: '../../../assets/topics/art/founders/onboarding-a-cofounder.webp'
alt: 'A yellow key with a cut blade lies in front of a square desk clock with two hands.'
jump: 'A first change you can both check'
section: 'Back to back'
summary: 'You’ve been scheduling practice rooms for bands at Purdue in Excel. The bands just agreed they can trade places as soon as one set ends. Your sheet still insists on a gap.'
inset:
  label: 'With the sample file'
  text: 'Try booking the same room for two sets in a row. The first ends at minute 30. The second should be able to start at minute 30. Can you make that work and still catch an overlap?'
next:
  - label: 'Decide who handles the next request'
    href: '/founders/cofounder-roles/'
  - label: 'Make a schedule that fits classes'
    href: '/founders/cofounder-schedule/'
---

### Recreate the problem in one row

Make a sample workbook with the first set’s end in A2 and the next start in B2. Put 30 in both. Copy the old [Excel formula](https://support.microsoft.com/en-us/excel/functions/if-function) into C2. `=IF(A2>=B2,"Clash","Open")` should show Clash.

### Have your cofounder explain the fix

Ask which part of the formula used to enforce the gap. Dropping the equals sign inside the comparison gives `=IF(A2>B2,"Clash","Open")`. Now the two bands can book back to back. C2 should read Open.

### Run it again at Hack Night

Ask your cofounder to send you the edited workbook. Open it on your own laptop. Try 29, 30 and 31 in B2. You should see Clash, Open and Open. Have your cofounder save those three checks beside the formula and walk the bands through the change.
