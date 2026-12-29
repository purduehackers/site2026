---
question: 'How do I tune a 2D platformer jump in Unity at Purdue?'
title: 'Tune a 2D platformer jump in Unity 6 | Purdue Hackers'
description: 'Set a takeoff speed, predict where your player will land and measure the jump in Unity 6. Try the same gap with a friend at Purdue Hack Night.'
heading:
  - 'Tune a jump'
  - 'in Unity'
lead: 'Already have a jumping character in Unity 6? Give them two rooftops and a delivery to make. Use their running speed and time in the air to size the gap.'
action:
  label: 'See Unity’s velocity example'
  href: 'https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D-linearVelocity.html'
photo: '../../../assets/topics/art/games/platform-jump.webp'
alt: 'A square courier jumps from a yellow roof stripe toward a rooftop mailbox.'
jump: 'How far can you jump?'
section: 'Takeoff'
summary: 'We’d start with a square courier and a two-unit alley. Put a mailbox on the far roof. Leave the tops level so you can measure how far the courier travels before coming back down.'
inset:
  label: 'Flight estimate'
  text: 'Launch upward at 8 units per second. With gravity pulling down at 20 units per second squared, the trip takes about 0.8 seconds. At a run speed of 4, that’s 3.2 units.'
next:
  - label: 'Practice a soft lunar landing'
    href: '/tools/lunar-lander/'
  - label: 'Test a level with a coin'
    href: '/games/paper-prototype/'
---

### Set up a test scene

In a copy of your scene, give the courier and both roofs Box Collider 2D components. Select the courier’s Dynamic Rigidbody 2D. Set Linear Damping to 0. Check [Physics 2D gravity](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Physics2D-gravity.html) in Project Settings. If it’s (0, -9.81), set the courier’s [Gravity Scale](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D-gravityScale.html) to 2.04. That gives just this character a downward acceleration of about 20.

### Mark the launch point

Draw a stripe half a unit before the edge. Set the run speed to 4 units per second. In your jump handler, set the body’s [linearVelocity](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D-linearVelocity.html) to `new Vector2(4, 8)` once at takeoff. Let gravity handle the rest. Run right and jump as the courier’s center crosses the stripe.

### Watch the landing

Pause when the courier lands and mark its center. Expect it roughly 0.7 units past the far edge of the alley. Give someone at [Hack Night at Purdue](/hack-night/first-visit/) three tries to reach the mailbox. If they keep jumping early, move the mailbox roof closer and try again.
