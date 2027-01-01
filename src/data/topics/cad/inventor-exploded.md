---
question: 'How do I make an exploded view with trail lines in Autodesk Inventor for a project guide?'
title: 'Make an exploded view in Inventor | Purdue Hackers'
description: 'Show which side of a panel each washer goes on. Make an Inventor presentation, add trails to the parts and save a PNG for your project guide.'
heading:
  - 'Exploded'
  - 'view'
lead: 'In Inventor, create a presentation from your assembly. Leave the panel in place. Move the washers and standoffs straight up and give each part a trail back to its hole.'
action:
  label: 'See the layer order'
  href: '#example'
photo: '../../../assets/topics/art/cad/inventor-exploded.webp'
alt: 'Dashed lines align four hex standoffs and washers with the holes in a vented panel and the feet below it.'
jump: 'Separate the parts and save a PNG'
section: 'Four layers'
summary: 'A washer can disappear under a standoff in a photo. For a project you’re sharing on Purdue Hackers Ships, give the washer a little space of its own in the assembly picture.'
inset:
  label: 'From top to bottom'
  text: 'Move the four standoffs up 30 mm and the four washers up 12 mm. Leave the panel at zero. Move the feet down 20 mm. These distances only set the spacing in your picture.'
next:
  - label: 'Write a rebuild guide'
    href: '/projects/rebuild-guide/'
  - label: 'Share the Inventor assembly files'
    href: '/cad/inventor-pack-and-go/'
---

### Start with the assembled panel

Open the `.iam` file. Right-click the top assembly in the browser and choose **Create Presentation**. Save the presentation as an `.ipn` file. Tilt the panel until you can see all four mounting holes.

### Draw a trail for each part

Choose **Presentation → Tweak Components**. Select one standoff and hold **Ctrl** to add the other three. Choose **Move**, set the trail option to **All Parts** and use **Locate** on the flat panel face to orient the arrows. Drag the perpendicular arrow upward, enter the distance and click **OK**. Repeat separately for the washers and feet.

### Save the instructions

At the end of the storyboard, rotate the view until the four trails are easy to tell apart. Choose **New Snapshot View**. Select the snapshot and choose **Publish to Raster**, then **Selected views** and **PNG**. Open the image at the size you’ll use on [Ships](https://ships.purduehackers.com/). Can you still tell which side gets the washer?
