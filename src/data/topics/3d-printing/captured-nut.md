---
question: 'How do I model a captive hex nut pocket in a 3D printed case?'
title: 'Draw a captive nut pocket in Fusion | Purdue Hackers'
description: 'Size a hex pocket for an M3 nut in Autodesk Fusion. Add a cover that keeps the nut in place when you take the panel off your printed case.'
heading:
  - 'Capture a'
  - 'hex nut'
lead: 'Cut a hexagonal pocket into the back of the screw post. The flats keep the nut from spinning. A little cover over the pocket keeps it there when you take the panel off.'
action:
  label: 'Get the M3 pocket dimensions'
  href: '#example'
photo: '../../../assets/topics/art/3d-printing/captured-nut.webp'
alt: 'A cutaway shows a hex nut seated in a close-fitting printed pocket beneath a thin keeper plate with a centered screw hole.'
jump: 'How to draw the pocket in Fusion'
section: 'Six flats'
summary: 'For a test print at Purdue Hackers, measure between two parallel sides of your nut and check its thickness. We’ll use those two numbers to draw a recess you can reach from inside the case before the electronics go in.'
inset:
  label: 'Try one M3 nut'
  text: 'For a nut 5.5 mm across the flats and 2.4 mm thick, try a pocket 5.8 mm across and 2.6 mm deep. That leaves 0.15 mm on each side when the nut is centered.'
next:
  - label: 'Choose between inserts and nuts'
    href: '/vs/inserts-or-nuts/'
  - label: 'Size a screw for the full stack'
    href: '/makerspace/bolt-length/'
---

### Center the hexagon

Start a sketch on the back of the post in Autodesk Fusion. Choose **Create → Polygon → Circumscribed Polygon**. Click the screw hole’s center, set six sides and enter 2.9 mm from the center to a flat. Check for 5.8 mm across opposite flats.

### Give the screw a path

Cut the hexagon 2.6 mm deep around the existing hole. Draw a thin cover with a matching screw hole. Leave a flat rim around the pocket where you can bond the cover to the post. Keep the hole clear for the screw tip.

### Take the panel off

Send one corner of the case, the cover and a matching piece of the panel to [PrintHive](https://print.purduehackers.com/submit). Seat the nut, tape the cover in place for the test and screw on the panel. Unscrew the panel and tip the corner over. The nut should stay in its pocket, ready for the next screw.
