---
question: 'How do I turn my Figma screens into a tappable app prototype at Purdue Hack Night?'
title: 'Make a tappable Figma prototype | Purdue Hackers'
description: 'Connect three phone screens in Figma at Purdue Hack Night. Make the whole button respond to a tap and check that you can undo the action.'
heading:
  - 'Tap through'
  - 'your app'
lead: 'Bring three screens to Hack Night at Purdue. In Figma, connect each button to a frame that shows what happens when you tap it. Give yourself a way back, too.'
action:
  label: 'Find us on Friday'
  href: '/hack-night/first-visit/'
photo: '../../../assets/topics/art/design/figma-prototype.webp'
alt: 'A yellow line connects “Park Here” to a map with a “My Bike” pin and an “Undo” button.'
jump: 'Connect the first button'
section: 'Three frames'
summary: 'You’re making a map of the bike racks on campus. Let’s give it a button that answers the question we always have after class. Where did I leave my bike?'
inset:
  label: 'Sketch these screens'
  text: 'A map with a rack marked on it. A detail view with a “Park here” button. The same map with a pin labeled “My bike” and an Undo button.'
next:
  - label: 'Choose what to test in code'
    href: '/vs/mockup-or-code/'
  - label: 'Make the button fit its label'
    href: '/design/auto-layout/'
---

### Lay out the trip

Put each screen in its own phone frame, side by side on the Figma canvas. Copy the first map to make the last screen so the roads stay put when the pin changes.

### Make the rack tappable

Open the **Prototype** tab. Select the rack marker and drag the plus on its edge to the detail frame. In the [interaction settings](https://help.figma.com/hc/en-us/articles/360040315773-Connect-your-prototype), choose **On tap** or **On click**, then **Navigate to**. Connect the entire “Park here” button to the last frame.

### Take the trip twice

Wire Undo to the first map. Click the preview icon beside the flow’s starting point. Park your bike, undo it and park again. If only the letters respond, move the connection from the text layer to the frame around the button.
