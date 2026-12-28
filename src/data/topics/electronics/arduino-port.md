---
question: 'Why isn’t my Arduino showing up under Tools > Port in Arduino IDE 2?'
title: 'Find a missing Arduino port in IDE 2 | Purdue Hackers'
description: 'Plug your Arduino back in and watch the port list change. Try a USB data cable and check whether Windows or macOS sees the board.'
heading:
  - 'Where is'
  - 'my port?'
lead: 'Unplug your Arduino, open the board selector in Arduino IDE 2 and look at the list. Plug it back in and reopen the selector. Which entry just appeared?'
action:
  label: 'Open Arduino’s connection guide'
  href: 'https://support.arduino.cc/hc/en-us/articles/4412955149586-If-your-board-is-not-detected-by-Arduino-IDE'
photo: '../../../assets/topics/art/electronics/arduino-port.webp'
alt: 'A USB data cable aligned with the square USB port on an Arduino Uno.'
jump: 'What if the list stays empty?'
section: 'Two menus'
summary: 'Board tells the IDE which model you’re writing code for. Port tells it where to send that code. You can pick an Uno from the board menu with the whole thing still in your backpack.'
inset:
  label: 'A Windows example'
  text: 'You see COM3 and COM7. COM7 disappears when you unplug the Uno and comes back when you reconnect it. Pick COM7.'
next:
  - label: 'Test the connection with Blink'
    href: '/electronics/arduino-blink/'
  - label: 'Make Serial Monitor output readable'
    href: '/electronics/serial-monitor/'
---

### Does it say Unknown?

If that entry appeared when you plugged in the board, click it. Choose the model printed on your board and confirm. Arduino’s [board selector guide](https://support.arduino.cc/hc/en-us/articles/4406856349970-Select-board-and-port-in-Arduino-IDE) shows what that dialog looks like. If the IDE detects zero ports, it hides the Port menu entirely.

### Try a cable you’ve moved files with

A charging cable can light up the board without carrying any data. Try a cable you’ve used to transfer photos. Plug it directly into your laptop and check the selector again.

### Does your laptop see it?

Compare Device Manager on Windows or the USB list in System Information on a Mac before and after plugging in. Still stuck? Bring the same board and cable to [Hack Night](/hack-night/first-visit/) at Purdue. Ask someone to try that pair on their laptop so you can change just one thing at a time.
