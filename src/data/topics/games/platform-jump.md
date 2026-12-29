---
question: 'How do I predict where my character will land after a jump in Unity 6?'
title: 'Tune a 2D platformer jump in Unity 6 | Purdue Hackers'
description: 'Estimate how far a 2D character can jump in Unity 6. Set the takeoff speed, mark the launch point and check where the character lands on a second roof.'
heading:
  - 'Tune a jump'
  - 'in Unity'
lead: 'Multiply your character’s horizontal speed by the time they spend in the air. In Unity 6, a courier running at 4 units per second travels 3.2 units in a 0.8-second jump.'
action:
  label: 'See Unity’s velocity example'
  href: 'https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D-linearVelocity.html'
photo: '../../../assets/topics/art/games/platform-jump.webp'
alt: 'A square courier jumps from a yellow roof stripe toward a rooftop mailbox.'
jump: 'Measure a rooftop jump'
section: 'Takeoff'
summary: 'Start with a character that already jumps. In a copy of your scene, put two rooftops at the same height with a two-unit alley between them. Paint a stripe half a unit before the edge of the first roof.'
inset:
  label: 'Flight estimate'
  text: 'Launch upward at 8 units per second. With gravity pulling down at 20 units per second squared, you reach the top in 8 ÷ 20 = 0.4 seconds. Double that for the round trip.'
next:
  - label: 'Practice a soft lunar landing'
    href: '/tools/lunar-lander/'
  - label: 'Test a level with a coin'
    href: '/games/paper-prototype/'
---

### Set up the courier

Give the courier and both roofs Box Collider 2D components. On the courier’s Dynamic Rigidbody 2D, set Linear Damping to 0. Check [Physics 2D gravity](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Physics2D-gravity.html) in Project Settings. If it’s (0, -9.81), a [Gravity Scale](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D-gravityScale.html) of 2.04 gives the courier a downward acceleration of about 20.

### Jump from the stripe

Run right. When the courier’s center crosses the stripe, have your jump handler set the body’s [linearVelocity](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D-linearVelocity.html) to `new Vector2(4, 8)` once. Turn off any midair steering for this test.

### Mark the landing

Pause at touchdown. The courier’s center should be about 0.7 units onto the second roof. That’s 3.2 units of travel minus half a unit of runway and two units of alley. Put a mailbox there. At [Hack Night](/hack-night/first-visit/), have a friend jump half a unit earlier. They should land about half a unit short of the mailbox.
