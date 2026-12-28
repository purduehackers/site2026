---
question: 'Why is my Arduino Uno printing garbled characters in Serial Monitor?'
title: 'Fix garbled Arduino Serial Monitor text | Purdue Hackers'
description: 'Match the baud rate on your Arduino Uno R3, print a word you recognize and check whether your sketch is sending raw bytes or digits.'
heading:
  - 'Garbled'
  - 'serial text'
lead: 'On an Arduino Uno R3, find Serial.begin in your sketch. If the number in parentheses is 9600, open Serial Monitor and choose 9600 baud in the dropdown.'
action:
  label: 'See the monitor controls'
  href: 'https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-monitor/'
photo: '../../../assets/topics/art/electronics/serial-monitor.webp'
alt: 'A serial monitor shows garbled characters followed by two readable lines at 9600 baud.'
jump: 'What if the baud rates match?'
section: 'Try a word'
summary: 'It’s hard to tell if a sensor reading looks right when you’ve never used the sensor before. You know exactly what the word “hello” should look like.'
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

Temporarily replace a repeating print call with `Serial.println("hello")`. Upload the edited sketch. If you can read the word, leave the monitor settings alone and look at the line that sent your original reading.

### Print a number as text

If you used [Serial.write](https://docs.arduino.cc/language-reference/en/functions/communication/serial/write/) to send a byte, the monitor tries to display it as a character. For an integer called `reading`, try `Serial.println(reading)`. You’ll get a number on its own line.

### Still getting symbols?

Check the board and port selected in this sketch’s window. The [baud rate setting](https://docs.arduino.cc/language-reference/en/functions/communication/serial/begin/) works differently on boards like the Leonardo, where USB Serial ignores it. Bring the sketch to [Hack Night](/hack-night/first-visit/) at Purdue. Show us the first line that comes out wrong and the code that printed it.
