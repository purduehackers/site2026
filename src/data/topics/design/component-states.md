---
question: 'How do I make Figma button variants and check the accessible name of the finished button?'
title: 'Build button states with Figma variants | Purdue Hackers'
description: 'Group six button states in Figma, switch between them on one screen and check the button’s accessible name in Chrome once you’ve built it.'
heading:
  - 'Button states'
  - 'in Figma'
lead: 'Turn each button state into a component. Select all six and click Combine as variants. Now you can switch the same button from Default to Focus right on your mockup.'
action:
  label: 'See the component names'
  href: '#example'
photo: '../../../assets/topics/art/design/component-states.webp'
alt: 'Six raised download buttons show hover, pressed, focus, loading, disabled and default states.'
jump: 'Build the set and check the label'
section: 'One button'
summary: 'You and a few friends at Purdue made a zine. Draw a button with a down arrow and the words “Download zine” in a frame. Duplicate it five times, then turn each frame into a separate component.'
inset:
  label: 'Name the components'
  text: 'Use Download/Default, Download/Hover, Download/Focus, Download/Pressed, Download/Loading and Download/Disabled. The text after each slash names a state.'
next:
  - label: 'Make the button fit longer labels'
    href: '/design/auto-layout/'
  - label: 'Connect the button to another screen'
    href: '/design/figma-prototype/'
---

### Draw the differences

Keep the label in place. Darken the fill on Hover, add an outer ring on Focus and give Pressed an inset shadow. For Loading, swap the arrow for a spinner. For Disabled, draw a gray button with a legible label.

### Try it on the cover

Select all six components and [combine them as variants](https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants). In the set’s Properties, double-click **Variant** and rename it **State**. Drag an instance from Assets onto the cover art. Switch its State to Focus. Can you see the whole ring against the illustration?

### Check what the browser calls it

Once you’ve built the page, Tab to the button and look for the ring. In Chrome, right-click it, choose **Inspect** and select the button element. In the **Accessibility** tab, look under **Computed Properties** for its name. We’d use “Download zine” so the words someone sees match the command they can speak.
