---
question: 'How do I make two sizes of a bracket in one SOLIDWORKS part?'
title: 'Make two bracket sizes in SOLIDWORKS | Purdue Hackers'
description: 'Use SOLIDWORKS configurations to give one L bracket two widths. Switch between the sizes and check that both still share the same profile.'
heading:
  - 'One bracket'
  - 'Two sizes'
lead: 'Right-click the dimension that sets your bracket’s width and choose Configure Dimension. Give each size its own row in the same SOLIDWORKS part.'
action:
  label: 'Get both bracket widths'
  href: '#example'
photo: '../../../assets/topics/art/cad/solidworks-configurations.webp'
alt: 'Two nested L brackets with matching profiles and dimension arrows across their different widths.'
jump: 'Which dimension should change?'
section: 'Two labels'
summary: 'For a pair of project labels at The Show, we’d stick each card to the upright face of an L bracket. Center the card so it hangs 5 mm past each end.'
inset:
  label: 'Size the brackets'
  text: 'A 40 mm card gets a 30 mm bracket. A 60 mm card gets a 50 mm bracket. Both brackets stand 20 mm tall and reach 20 mm back on the table.'
next:
  - label: 'Fully define a sketch in SOLIDWORKS'
    href: '/cad/solidworks-sketch/'
  - label: 'Write a label for The Show'
    href: '/show/exhibit-label/'
---

### Draw the bracket from the side

Sketch a closed L with two 20 mm outside edges and 3 mm thick legs. Use **Extruded Boss/Base** with a **Blind** depth of 30 mm. That depth is the width you’ll see from the front.

### Add the wide version

Double-click **Boss-Extrude1** in the tree to see its dimensions. Right-click the 30 mm depth and choose **Configure Dimension**. Leave the **Default** row at 30. Click **Creates a new configuration**, type `Wide` and press Enter. Set the depth in that row to 50 mm and click **OK**.

### Look straight at the end

In **ConfigurationManager**, double-click `Wide`, then `Default`. From the side, the two L shapes should line up exactly. Turn the model a little and switch again to see the extra 20 mm appear.
