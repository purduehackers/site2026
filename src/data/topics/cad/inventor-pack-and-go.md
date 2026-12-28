---
question: 'How do I send an Autodesk Inventor assembly to a Purdue teammate without losing parts?'
title: 'Share an Inventor assembly with Pack and Go | Purdue Hackers'
description: 'Use Inventor Pack and Go to collect parts, drawings and linked files. Test the folder on a teammate’s laptop before you both leave Hack Night.'
heading:
  - 'Inventor'
  - 'Pack and Go'
lead: 'An Inventor assembly points to files on your computer. Use Pack and Go on the top assembly to gather the parts and a new project file in one folder.'
action:
  label: 'Open Autodesk’s packaging guide'
  href: 'https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-Help/files/GUID-730304AA-13BD-467B-9351-C7C1362876BD.htm'
photo: '../../../assets/topics/art/cad/inventor-pack-and-go.webp'
alt: 'A marble run with two ramps sloping in opposite directions.'
jump: 'Which files go with the assembly?'
section: 'Two ramps'
summary: 'You built the top half of a marble run at Purdue Hackers’ Hack Night. Your teammate wants to change the bottom ramp over the weekend. Try opening the package on their laptop while you’re still sitting together.'
inset:
  label: 'A note for your teammate'
  text: 'Open the project file in the folder first. Start with MarbleRun.iam. The ramp you’re changing is ExitRamp.ipt. I included the side drawing so you can see the drop.'
next:
  - label: 'Add a dimensioned Inventor drawing'
    href: '/cad/inventor-drawing/'
  - label: 'Hand off the project files'
    href: '/teams/handoff/'
---

### Collect the parts

Open MarbleRun.iam. Under File, choose Save As, then Pack and Go. Pick an empty destination folder and check that Project File points to your working .ipj. Select Keep Folder Hierarchy and Include Linked Files. Leave Skip Libraries unchecked. Click Search Now under Find Referenced Files and locate any missing parts.

### Pick up the drawing too

The assembly points to the ramps. The drawing points to the assembly, so you need a second search. Click More, choose Search Folder and point it to your drawings. Click Search Now in that section, select the side drawing and click Start.

### Open it on the other laptop

Zip the whole folder. Have your [teammate](/projects/teammates/) extract it, close open Inventor documents and activate the new .ipj in Projects. Open the assembly and drawing. Check that both ramps appear and Inventor can find every file.
