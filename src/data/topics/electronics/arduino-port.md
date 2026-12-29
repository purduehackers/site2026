---
question: 'Why isn’t my Arduino showing up under Tools > Port in Arduino IDE 2?'
title: 'Find a missing Arduino port in IDE 2 | Purdue Hackers'
description: 'Plug your Arduino back in and watch the port list change. Try a USB data cable and check whether Windows or macOS sees the board.'
heading:
  - 'Where is'
  - 'my port?'
lead: 'Arduino IDE 2 hides Tools > Port when it detects no ports. Compare the board selector before and after plugging in your Arduino and pick the new entry, even if it says Unknown.'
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

### Select an Unknown board

Click **Unknown** to open the [board and port dialog](https://support.arduino.cc/hc/en-us/articles/4406856349970-Select-board-and-port-in-Arduino-IDE). Select the model printed on your board, check that the new port is selected and click **OK**.

### Try a cable you’ve moved files with

If no new entry appears, try a cable you’ve used to transfer photos. A charge-only cable can light up the board without carrying any data. Plug directly into your laptop and reopen the selector.

### Does your laptop see it?

Open Device Manager on Windows or **System Information → USB** on a Mac. Look for a new device when you plug in. If nothing changes, try the same board and cable on a second laptop at [Hack Night](/hack-night/first-visit/). That way you’re changing just one thing at a time.
