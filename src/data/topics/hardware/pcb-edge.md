---
question: 'How far from the edge of my PCB should I place a USB-C connector in KiCad?'
title: 'Place a USB-C socket at the PCB edge | Purdue Hackers'
description: 'Use a USB-C socket’s mechanical drawing to line up its mounting slots with the PCB edge in KiCad. Check the exact distance on a GCT USB4105.'
heading:
  - 'USB-C at'
  - 'the edge'
lead: 'Find the line marked PCB Edge on your socket’s mechanical drawing. In KiCad, move the whole footprint until the mounting slots sit the same distance from your board outline.'
action:
  label: 'Check the USB4105 dimensions'
  href: '#example'
photo: '../../../assets/topics/art/hardware/pcb-edge.webp'
alt: 'A USB-C receptacle projects past the edge of a yellow PCB. Dimension arrows mark the overhang.'
jump: 'Which line is the board edge?'
section: 'Two slots'
summary: 'We’ll use the GCT USB4105, a USB-C socket that sits on top of the board. Find the two oval slots closest to where the cable plugs in. Their centers give you two points to measure from.'
inset:
  label: 'GCT USB4105'
  text: 'Each front slot center sits 2.60 mm in from the edge. If you measure 3.10 mm on both sides, move the socket 0.50 mm toward the edge. Check both slots again.'
next:
  - label: 'Check your KiCad footprints'
    href: '/hardware/pcb-footprints/'
  - label: 'Size the case opening'
    href: '/makerspace/connector-cutout/'
---

### Match the view

Open GCT’s [recommended PCB layout](https://www.mouser.com/catalog/specsheets/Global_Connector_Technology_usb4105.pdf). You’re looking at the component side. Turn the drawing so the socket faces the same way as yours. Look for the two round locating holes, 5.78 mm apart, behind the front slots.

### Show the outline

In KiCad’s PCB Editor, show `Edge.Cuts` and `User.Drawings`. The [USB4105 footprint](https://gitlab.com/kicad/libraries/kicad-footprints/-/blob/master/Connector_USB.pretty/USB_C_Receptacle_GCT_USB4105-xx-A_16P_TopMnt_Horizontal.kicad_mod) has its own line marked PCB Edge. Line it up with the outline on `Edge.Cuts`. Hide the drawings layer and make sure the board outline stays visible.

### Measure before routing

Use the **Measure Tool** from each slot center straight out to the board edge. Different readings on a straight edge mean you should check the angle. Designing a case with a friend at [Purdue Hackers’ Hack Night](https://events.purduehackers.com/events/hack-night)? Give them the distance along that edge from one corner to the midpoint between the slots. That’s where to center the port.
