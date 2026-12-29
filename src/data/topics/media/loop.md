---
question: 'How do I make a video loop without a jump at the cut?'
title: 'Cut a seamless loop of a moving project | Purdue Hackers'
description: 'Find two frames where your project is moving the same way. Cut one cycle in Adobe Premiere and check the join for a pause or a jump.'
heading:
  - 'Cut a'
  - 'video loop'
lead: 'Film several repeats with the camera still. Find the same pose twice, moving in the same direction, and cut just before the second copy of that pose.'
action:
  label: 'See Premiere’s Razor tool'
  href: 'https://helpx.adobe.com/premiere/desktop/edit-projects/trim-clips/cut-clips.html'
photo: '../../../assets/topics/art/media/loop.webp'
alt: 'Solid and dashed paper wings show three points in one turn of a hand-built crank.'
jump: 'Where should the loop end?'
section: 'One flap'
summary: 'On a paper bird, the wingtip can pass the beak twice per flap. Use the beak as your mark. Watch for the wingtip to cross it on the way up, then wait for the next upward crossing.'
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

If you’re filming at Hack Night, aim the camera at a blank wall behind the bird. Turn the crank at a steady pace. Someone walking past the table will give away the cut even if the wings line up perfectly.

### Step through the flap

In Adobe Premiere, click the timeline and use the left and right arrows to move one frame at a time. At the first upward crossing, use the Razor tool to split the clip at the playhead. Make a second split at the next upward crossing. Keep the middle piece.

### Play three copies in a row

[Copy the clip](https://helpx.adobe.com/premiere/desktop/edit-projects/change-clip-sequence/copy-and-paste-clips.html) twice and line up all three copies edge to edge. Step through the join. The wingtip should move about as far from frame 41 to 12 as it did from 40 to 41. If it hangs, check for a repeated frame. Export one flap and set your player to repeat.
