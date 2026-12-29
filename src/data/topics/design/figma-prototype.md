---
question: 'How do I turn three Figma screens into a tappable app prototype?'
title: 'Make a tappable Figma prototype | Purdue Hackers'
description: 'Connect three phone screens in Figma. Tap a bike rack on a campus map, drop a pin and undo it. Test the whole button, including the space around its label.'
heading:
  - 'Tap through'
  - 'your app'
lead: 'In Figma’s Prototype tab, connect the whole button to the frame you want to see next. Try it on a campus map that remembers where you parked your bike.'
action:
  label: 'Sketch the three screens'
  href: '#example'
photo: '../../../assets/topics/art/design/figma-prototype.webp'
alt: 'A yellow line connects “Park Here” to a map with a “My Bike” pin and an “Undo” button.'
jump: 'Connect the first button'
section: 'Three frames'
summary: 'Start with a bike rack you use at Purdue. We’ll give it a marker you can tap on the way to class and a pin you can find on the way back.'
inset:
  label: 'Sketch these screens'
  text: 'Draw a map with the rack marked on it, a detail view with a “Park Here” button and a map with a “My Bike” pin and an Undo button.'
next:
  - label: 'Choose what to test in code'
    href: '/vs/mockup-or-code/'
  - label: 'Make the button fit its label'
    href: '/design/auto-layout/'
---

### Lay out the trip

Put each screen in its own phone frame, side by side on the Figma canvas. Duplicate the first map to make the last screen so the roads stay put when the pin changes.

### Make the rack tappable

Open the **Prototype** tab. Select the rack marker and drag the plus on its edge to the detail frame. In the [interaction settings](https://help.figma.com/hc/en-us/articles/360040315773-Connect-your-prototype), choose **On tap** or **On click**, then **Navigate to**. Connect the “Park Here” button to the last frame and Undo to the first map.

### Park twice

Preview the first map. Tap the rack, tap the words “Park Here” and check that the pin appears. Tap Undo. Once the pin disappears, start again. This time tap just inside the edge of the button. If nothing happens, move the connection from the text layer to the frame around it.
