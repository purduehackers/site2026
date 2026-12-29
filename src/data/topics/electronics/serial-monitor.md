---
question: 'Why is my Arduino Uno printing garbled characters in Serial Monitor?'
title: 'Fix garbled Arduino Serial Monitor text | Purdue Hackers'
description: 'Match the baud rate on your Arduino Uno R3, print a word you recognize and check whether your sketch is sending raw bytes or digits.'
heading:
  - 'Garbled'
  - 'serial text'
lead: 'On an Arduino Uno R3, match the baud rate in Serial Monitor to the number in Serial.begin(). For Serial.begin(9600), choose 9600 baud in the dropdown.'
action:
  label: 'See the monitor controls'
  href: 'https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-monitor/'
photo: '../../../assets/topics/art/electronics/serial-monitor.webp'
alt: 'A serial monitor shows garbled characters followed by two readable lines at 9600 baud.'
jump: 'What if the baud rates match?'
section: 'Try a word'
summary: 'Print a word you know before you try to interpret a sensor reading. If “hello” comes through clearly, check how the sketch sends the number.'
inset:
  label: 'One byte'
  text: 'Serial.write(65) sends the byte for the letter A. Serial.print(65) sends two characters, a 6 followed by a 5.'
next:
  - label: 'Calibrate a sensor from raw readings'
    href: '/electronics/sensor-calibration/'
  - label: 'Read an OLED’s I2C address'
    href: '/electronics/i2c-address/'
---

### Give yourself a familiar line

Temporarily replace a repeating print call with `Serial.println("hello");` and upload the sketch. You should see `hello` on its own line each time that code runs.

### Print a number as text

If you used [Serial.write](https://docs.arduino.cc/language-reference/en/functions/communication/serial/write/) to send a byte, the monitor tries to display it as a character. For an integer called `reading`, try `Serial.println(reading)`. You’ll get a number on its own line.

### Still getting symbols?

Check the board and port selected in this sketch’s window. The [baud rate setting](https://docs.arduino.cc/language-reference/en/functions/communication/serial/begin/) works differently on boards like the Leonardo, where USB Serial ignores it. If you bring the sketch to [Hack Night](/hack-night/first-visit/), show us the first line that comes out wrong and the code that printed it.
