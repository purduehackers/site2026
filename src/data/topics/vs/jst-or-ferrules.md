---
question: 'Do I need a JST connector or a wire ferrule for my board at Purdue?'
title: 'JST connectors vs. wire ferrules | Purdue Hackers'
description: 'Look at the board end of your cable to tell a JST plug from a ferrule in a terminal block. Find both kinds of crimpers at Purdue Hackers.'
heading:
  - 'JST plugs'
  - 'vs. ferrules'
lead: 'A JST plug holds several contacts together in a plastic shell. A ferrule gathers the strands at the end of a wire. Look at what receives the cable on your board first.'
action:
  label: 'See the electronics bench'
  href: '/hardware/soldering/'
photo: '../../../assets/topics/art/vs/jst-or-ferrules.webp'
alt: 'Three wires share a single plug on one end and have a separate metal ferrule each on the other.'
jump: 'What does the cable plug into?'
section: 'Both ends'
summary: 'One cable can use both. Picture a little sensor with a JST PH header at one end and a controller with a row of screw terminals at the other.'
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

The sensor’s plug slides over a row of pins inside a plastic rim. Check the board drawing for the connector family. For [JST PH connectors](https://media.digikey.com/pdf/Data%20Sheets/JST%20PDFs/PH%20Series.pdf), neighboring pins are 2 mm apart, measured from center to center. Other families can look similar.

### Look for individual openings

A terminal block may have a screw or lever for each wire. Find its datasheet and look for the entry for stranded wire with a ferrule. Check whether it accepts the kind with a plastic collar and which wire sizes it lists.

### Pack the right ends

For our three-wire example, the sensor end takes one housing and three contacts. A controller that accepts a ferrule on each wire adds three ferrules to your list. Bring your parts to [Purdue Hackers](https://makerspace.purduehackers.com/#electronics) in BHEE 280N. We have both kinds of crimpers.
