---
question: 'How do I fix a non-manifold STL in Autodesk Fusion?'
title: 'Repair a non-manifold STL for 3D printing | Purdue Hackers'
description: 'Tell a missing face from a real opening in your STL. Repair a keychain tag in Autodesk Fusion and check that the keyring still has a way through.'
heading:
  - 'Repair an'
  - 'open mesh'
lead: 'Open a copy of the STL in Fusion and choose Mesh → Prepare → Repair. On a keychain tag, patch the missing triangle and keep the hole for the keyring.'
action:
  label: 'Open Fusion’s repair guide'
  href: 'https://help.autodesk.com/cloudhelp/ENU/Fusion-Mesh/files/MESH-REPAIR.htm'
photo: '../../../assets/topics/art/3d-printing/mesh-repair.webp'
alt: 'A triangle lifted from a key tag’s mesh beside the intact keyring hole.'
jump: 'Which hole needs fixing?'
section: 'Follow a rim'
summary: 'Look inside the keyring hole. You should see a wall joining the front and back of the tag all the way around. That wall makes the surface continuous, even where your keyring passes through.'
inset:
  label: 'Count the triangles'
  text: 'On a closed, manifold mesh, two triangles share each edge. One leaves an open edge. Three sharing that same edge make a non-manifold junction.'
next:
  - label: 'Smooth a faceted ring opening'
    href: '/3d-printing/smooth-curves/'
  - label: 'Submit the repaired STL'
    href: '/3d-printing/submit/'
---

### Start with the solid

If you drew the tag in SOLIDWORKS, Fusion or Inventor, check the original cut. A ring that touches the tag along a single edge can cause trouble. Give the two pieces some overlap, join them into one solid and export again.

### Repair a copy of the STL

Insert the mesh in Fusion. Choose **Mesh → Prepare → Repair**, select the tag and try **Close Holes** for a missing face. Turn on **Preview** and check **Detailed Analysis** for remaining errors. If a non-manifold edge remains, try **One Touch Fix** and inspect the ring before clicking **OK**.

### Look through the tag

Export the repaired tag as an STL. In Bambu Studio or PrusaSlicer, slice it lying flat. Step through the layers around the hole. You should see an unbroken loop of plastic with an empty center from bottom to top. [Send us the repaired STL](https://print.purduehackers.com/submit).
