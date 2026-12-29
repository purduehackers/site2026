---
question: 'Do I need a JST connector or a wire ferrule for my board?'
title: 'JST connectors vs. wire ferrules | Purdue Hackers'
description: 'Look at the board end of your cable to tell a JST plug from a ferrule in a terminal block. Find both kinds of crimpers at Purdue Hackers.'
heading:
  - 'JST plugs'
  - 'vs. ferrules'
lead: 'Match a JST header on the board with a plug from the same series. For a screw terminal, use a ferrule on stranded wire only if the terminal accepts it.'
action:
  label: 'See the electronics bench'
  href: '/hardware/soldering/'
photo: '../../../assets/topics/art/vs/jst-or-ferrules.webp'
alt: 'Three wires share a single plug on one end and have a separate metal ferrule each on the other.'
jump: 'What does the cable plug into?'
section: 'Both ends'
summary: 'One cable can use both. A JST plug holds all three wires together at the sensor. At the controller, each ferrule keeps the strands of one wire together under a screw terminal.'
inset:
  label: 'Sketch a three-wire cable'
  text: 'Draw one box around the three wires at the sensor. At the controller, draw three separate openings. Label each wire at both ends before you count parts.'
next:
  - label: 'Pick a crimper for your contacts'
    href: '/makerspace/crimpers/'
  - label: 'Count the parts for each cable'
    href: '/grants/parts-list/'
---

### Look for a row of pins

Check the sensor’s drawing for the connector series. On a three-pin [JST PH header](https://media.digikey.com/pdf/Data%20Sheets/JST%20PDFs/PH%20Series.pdf), adjacent pins are 2 mm apart. That’s 4 mm from the center of the first pin to the center of the third. Other series can share that spacing, so check the housing part number too. For three positions in PH, it’s PHR-3.

### Look for individual openings

A terminal block may have a screw or lever for each wire. Find its datasheet and look for the entry for stranded wire with a ferrule. Check whether it accepts the kind with a plastic collar and which wire sizes it lists.

### Pack the right ends

For this cable, pack one housing, three matching contacts and three ferrules. We have [both kinds of crimpers](https://makerspace.purduehackers.com/#electronics) in BHEE 280N. Check [staffed hours](https://makerspace.purduehackers.com/hours) and [ping us on Discord](https://makerspace.purduehackers.com/#visit) before you head over. Include the contact part number and wire size so we can check the tool.
