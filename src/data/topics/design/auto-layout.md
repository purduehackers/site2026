---
question: 'How do I make a Figma button resize when I change the label?'
title: 'Fit longer labels with Figma Auto Layout | Purdue Hackers'
description: 'Build a Figma button that grows with its label. At Purdue Hack Night, test the padding and arrow spacing with the longest words in your app.'
heading:
  - 'Figma'
  - 'auto layout'
lead: 'Give the label room to grow, then set the button to Hug contents in Figma. You can change “Join” to “Join the robotics team” and keep the arrow right beside it.'
action:
  label: 'Open Figma’s button lesson'
  href: 'https://help.figma.com/hc/en-us/articles/31351261703063-FD4B-Auto-layout-fundamentals'
photo: '../../../assets/topics/art/design/auto-layout.webp'
alt: 'The “Join” and “Join the robotics team” buttons have equal padding and the same gap before the arrow.'
jump: 'Set the gap and padding'
section: 'Room to grow'
summary: 'Try this on a component from your project at Purdue Hack Night. We’ll give the arrow a fixed width and let the words decide how wide the button gets.'
inset:
  label: 'Check the math'
  text: 'A 40 px label, an 8 px gap, a 16 px arrow and 12 px of padding on each side add up to an 88 px button. Double the label width and the button grows to 128 px.'
next:
  - label: 'Connect the button to another screen'
    href: '/design/figma-prototype/'
  - label: 'Write a helpful error message'
    href: '/design/error-messages/'
---

### Start with the label

Click once with the Text tool and type “Join”. That gives you a text layer with [Auto width](https://help.figma.com/hc/en-us/articles/27378154668951-Adjust-text-dimensions-and-resizing). Put a right arrow beside it, select both layers and press **Shift A** for Auto Layout.

### Put the fill on the frame

Choose a horizontal layout and center the two layers vertically. Set the frame’s width to **Hug contents**. Add the fill, corner radius and padding to that frame. Adjust the gap to move the arrow closer to the text.

### Try the longest label

Turn the frame into a component. Put two instances side by side and edit the text in one. If the arrow stays put while the words wrap, check whether the text layer has a fixed width. Switch it back to Auto width and try again.
