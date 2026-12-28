---
question: 'What should I do if PrintHive returned my Purdue 3D print with feedback?'
title: 'Resubmit a 3D print after feedback | Purdue Hackers'
description: 'Find the operator’s feedback in your PrintHive email, match it to the right part and send Purdue Hackers a revision without duplicating other jobs.'
heading:
  - 'Revise'
  - 'a print'
lead: 'If we return a print for changes, look for “returned with feedback” in your Purdue inbox. The email tells you what to fix and includes a link to send us the revision.'
action:
  label: 'Check your print history'
  href: 'https://print.purduehackers.com/manage-prints'
photo: '../../../assets/topics/art/3d-printing/returned-print.webp'
alt: 'An arcade panel split between the joystick and six button holes.'
jump: 'Which parts should I send again?'
section: 'Read the note'
summary: 'Suppose you’re building an arcade controller and we ask you to split a wide button panel. Send the two halves in one submission and tell us where the seam goes in the operator notes.'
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

Name the new files “joystick-left-v2.stl” and “buttons-right-v2.stl” so you can spot them in a folder full of versions. Use the [submission link](https://print.purduehackers.com/submit) from the email, add a short note about the change and check the preview against the feedback. Confirm the new submission and keep its new reference numbers.
