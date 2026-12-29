---
question: 'Should my Purdue project team use Autodesk Fusion or SOLIDWORKS to share CAD files?'
title: 'Autodesk Fusion vs. SOLIDWORKS for teams | Purdue Hackers'
description: 'Pick a CAD tool for your Purdue project team. Try a shared Fusion project or send a SOLIDWORKS assembly to a teammate and check that they can edit it.'
heading:
  - 'Fusion'
  - 'vs. SOLIDWORKS'
lead: 'If you already have a SOLIDWORKS assembly, share it with Pack and Go. For a new design, we’d try Fusion if you can both edit the same project in a shared hub.'
action:
  label: 'Try the two-part handoff'
  href: '#example'
photo: '../../../assets/topics/art/vs/fusion-or-solidworks.webp'
alt: 'A yellow stepped shaft lines up with a hole dimensioned 22 mm from the left edge of a machined plate.'
jump: 'Can you both change the design?'
section: 'Swap seats'
summary: 'Bring two laptops to Hack Night. Before you spend the evening modeling a whole gearbox, try handing off just the plate and shaft. Make the first version on your laptop and the first edit on theirs.'
inset:
  label: 'A two-part test'
  text: 'Draw a plate with a hole 18 mm from the left edge. Constrain a shaft to the center of the hole. Ask your teammate to move the hole to 22 mm and see if the shaft follows.'
next:
  - label: 'Connect moving parts in Fusion'
    href: '/cad/fusion-joints/'
  - label: 'Find overlapping parts in SOLIDWORKS'
    href: '/cad/solidworks-interference/'
---

### Share a Fusion project

If you manage the project, open **Members and Permissions** in the Fusion web client. Use **Add member** to [invite your teammate](https://help.autodesk.com/view/fusion360/ENU/index.html?guid=FT-INVITE-PEOPLE-PROJECT) with permission to edit. Have them change the dimension to 22 mm and save. Open the latest version on your laptop.

### Hand off a SOLIDWORKS assembly

Open the assembly and choose **File → Pack and Go**. [Bundle the assembly](https://blogs.solidworks.com/products/solidworks/duplicating-a-solidworks-assembly-project/) with the plate and shaft in a ZIP file. Ask your teammate to extract it, open the assembly and edit the plate’s sketch. Have them save and send the updated set back the same way.

### Agree on the next edit

On your laptop, check that the shaft moved 4 mm with the hole. If you still see 18 mm, check which copy you opened. If the hole moved but the shaft stayed put, check the constraint between them. Before you leave [Hack Night](/hack-night/first-visit/), agree on which version you’ll both use next.
