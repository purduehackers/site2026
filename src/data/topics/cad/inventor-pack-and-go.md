---
question: 'How do I send an Inventor assembly with all its parts and drawings?'
title: 'Share an Inventor assembly with Pack and Go | Purdue Hackers'
description: 'Use Inventor Pack and Go to collect parts, drawings and linked files. Test the folder on a teammate’s laptop before you both leave Hack Night.'
heading:
  - 'Inventor'
  - 'Pack and Go'
lead: 'Run Pack and Go on the top-level assembly in Inventor. Search once for the parts it uses, then again for the drawings that use the assembly.'
action:
  label: 'Open Autodesk’s packaging guide'
  href: 'https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-Help/files/GUID-730304AA-13BD-467B-9351-C7C1362876BD.htm'
photo: '../../../assets/topics/art/cad/inventor-pack-and-go.webp'
alt: 'A marble run with two ramps sloping in opposite directions.'
jump: 'Which files go with the assembly?'
section: 'Two ramps'
summary: 'At Hack Night, send your teammate a copy of the marble run so they can edit the bottom ramp. Try opening both ramps and the side drawing on their laptop before you pack up.'
inset:
  label: 'Files to check'
  text: 'MarbleRun.iam is the assembly. ExitRamp.ipt is the part you want to change. Open the side drawing to see how far the marble drops from one ramp to the other.'
next:
  - label: 'Add a dimensioned Inventor drawing'
    href: '/cad/inventor-drawing/'
  - label: 'Hand off the project files'
    href: '/teams/handoff/'
---

### Collect the parts

Open `MarbleRun.iam` and choose **File → Save As → Pack and Go**. Pick an empty destination folder. Check that **Project File** points to your working `.ipj`.

Select **Keep Folder Hierarchy** and **Include Linked Files**. Leave **Skip Libraries** unchecked. Click **Search Now** under **Find Referenced Files** and resolve any missing parts.

### Pick up the drawing too

Expand **More**. Under **Search for Referencing Files**, choose **Search Folder** and point it to your drawings. Click the second **Search Now**, select the side drawing and click **Start**.

### Open it on the other laptop

Zip the whole folder. Have your [teammate](/projects/teammates/) extract it and close any open Inventor documents. In **File → Manage → Projects**, browse to the new `.ipj`, select it and click **Apply**.

Open the assembly and drawing from the extracted folder. Check that Inventor finds both ramps without asking where the files are.
