---
question: 'How do I resubmit a 3D print that Purdue Hackers returned with feedback?'
title: 'Resubmit a 3D print after feedback | Purdue Hackers'
description: 'Find the operator’s feedback in your PrintHive email, match it to the right part and send Purdue Hackers a revision without duplicating other jobs.'
heading:
  - 'Revise'
  - 'a print'
lead: 'Search your Purdue email for “returned with feedback.” Read the operator’s note, fix the files listed in the email and use the link there to submit just those parts again.'
action:
  label: 'Open Manage prints'
  href: 'https://print.purduehackers.com/manage-prints'
photo: '../../../assets/topics/art/3d-printing/returned-print.webp'
alt: 'An arcade panel split between the joystick and six button holes.'
jump: 'Which parts should I send again?'
section: 'Read the note'
summary: 'If we ask you to split a wide arcade panel, keep the joystick on one half and the buttons on the other. Send both halves in one submission. Here’s what we’d put in Notes for the operator.'
inset:
  label: 'A note to send with v2'
  text: 'I split the panel between the joystick and the buttons. The straight edges meet in the middle. I need one of each half.'
next:
  - label: 'Repair a broken STL mesh'
    href: '/3d-printing/mesh-repair/'
  - label: 'Resubmit multiple parts together'
    href: '/3d-printing/multiple-parts/'
---

### Match the reference number

Open [Manage prints](https://print.purduehackers.com/manage-prints) and choose **History**. Look for **Rejected** and compare the reference number with the one in your email. A returned print has left the active queue.

### Check the rest of the project

One message can list several prints. Read the whole list before you export new files. If the joystick mount is still under **Active**, leave it there. Keep the revision to the parts we sent back.

### Send the revision

Name the new files `joystick-left-v2.stl` and `buttons-right-v2.stl`. Open the [submission link](https://print.purduehackers.com/submit) from the email. Add both files and your note. Choose **Review 2 prints**, check for one copy of each half, then **Confirm & queue 2 prints**. Open **Manage this submission** to find both new reference numbers.
