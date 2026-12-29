---
question: 'How do I make a Figma button resize when I change the label?'
title: 'Fit longer labels with Figma Auto Layout | Purdue Hackers'
description: 'Set a Figma button to Hug contents and use Auto width on the label. Test a longer label without changing the padding or the gap before the arrow.'
heading:
  - 'Figma'
  - 'auto layout'
lead: 'Use Auto width for the label and Hug contents for the button’s auto layout frame. Change “Join” to “Join the robotics team” and the arrow should move right along with it.'
action:
  label: 'Open Figma’s auto layout lesson'
  href: 'https://help.figma.com/hc/en-us/articles/31351261703063-FD4B-Auto-layout-fundamentals'
photo: '../../../assets/topics/art/design/auto-layout.webp'
alt: 'The “Join” and “Join the robotics team” buttons have equal padding and the same gap before the arrow.'
jump: 'Set the gap and padding'
section: 'Room to grow'
summary: 'You’re recruiting teammates for a robot you’re building at Hack Night. Give the Join button an 8 px gap between the label and the arrow and 12 px of padding on each end.'
inset:
  label: 'Check the math'
  text: 'A 40 px label, an 8 px gap, a 16 px arrow and 12 px of padding on each side add up to an 88 px button. An 80 px label makes it 128 px wide.'
next:
  - label: 'Connect the button to another screen'
    href: '/design/figma-prototype/'
  - label: 'Write a helpful error message'
    href: '/design/error-messages/'
---

### Start with the label

Click once with the Text tool and type “Join”. That gives you a text layer with [Auto width](https://help.figma.com/hc/en-us/articles/27378154668951-Adjust-text-dimensions-and-resizing). Put a 16 px wide arrow to its right, select both layers and press **Shift A** for auto layout.

### Put the fill on the frame

Choose a horizontal layout and center the two layers vertically. Set the frame’s width to **Hug contents**, the gap to 8 px and the horizontal padding to 12 px. Give the frame a fill so you can see where the button ends.

### Try the longest label

Duplicate the button and change the second label to “Join the robotics team”. The button should grow by exactly as much as the text did. If the words wrap, check the text layer’s width. If the arrow sticks out past the fill, check the frame’s width.
