---
question: 'How do I cut a seamless video loop of a moving project at Purdue?'
title: 'Cut a seamless loop of a moving project | Purdue Hackers'
description: 'Find two frames where your project is moving the same way. Cut one cycle in Adobe Premiere and check the join for a pause or a jump.'
heading:
  - 'Cut a'
  - 'video loop'
lead: 'Film several repeats with the camera still. Find the same pose twice, moving in the same direction, and cut just before the second copy of that pose.'
action:
  label: 'See Premiere’s editing tools'
  href: 'https://helpx.adobe.com/premiere/desktop/edit-projects/intro-to-editing/edit-video-in-premiere.html'
photo: '../../../assets/topics/art/media/loop.webp'
alt: 'Solid and dashed paper wings show three points in one turn of a hand-built crank.'
jump: 'Where should the loop end?'
section: 'One flap'
summary: 'Take a paper bird you’ve built at Hack Night. Its wing passes the beak twice per flap. We’d start the loop as the wingtip crosses the beak on the way up and cut the next time it does that.'
inset:
  label: 'Count the frames'
  text: 'If the wing crosses upward in frames 12 and 42, keep frames 12 through 41. That’s 30 frames, exactly one second on a 30 fps timeline.'
next:
  - label: 'Capture a wingbeat in slow motion'
    href: '/media/motion/'
  - label: 'Code a looping GIF in p5.js'
    href: '/creative-coding/looping-animation/'
---

### Pick a steady stretch

Let the motor settle into a rhythm. Watch the bird’s shadow and the edges of the table, too. A hand reaching into the background will give away the cut even if the wings line up perfectly.

### Step through the flap

In Adobe Premiere, click the timeline and use the left and right arrows to move one frame at a time. At the first upward crossing, use the Razor tool to split the clip at the playhead. Make a second split at the next upward crossing. Keep the middle piece.

### Play three copies in a row

[Copy the clip](https://helpx.adobe.com/premiere/desktop/edit-projects/change-clip-sequence/copy-and-paste-clips.html) twice and line up all three copies edge to edge. If the wing hangs in place, check for a repeated frame. If it skips ahead, extend the end by one frame. Once it looks smooth, export just the middle copy for a player set to repeat.
