---
question: 'How do I find the I2C address of an OLED display on an Arduino?'
title: 'Find your OLED display’s I2C address | Purdue Hackers'
description: 'Scan the I2C bus on an Arduino, identify which address belongs to your OLED and put the result into the Adafruit SSD1306 example.'
heading:
  - 'Find an I2C'
  - 'address'
lead: 'Save your sketch and upload Adafruit’s I2C scanner. Open Serial Monitor at 9600 baud and look for the address that appears when you add the OLED, such as 0x3C.'
action:
  label: 'Get the Arduino scanner'
  href: 'https://learn.adafruit.com/scanning-i2c-addresses/arduino'
photo: '../../../assets/topics/art/electronics/i2c-address.webp'
alt: 'An OLED showing 0x3C connects to a second board labeled 0x76.'
jump: 'Which address is the display?'
section: 'Scan twice'
summary: 'Scan once without the OLED, then again with it connected. Disconnect power before changing any wiring. Leave the other devices alone so you can spot what changed.'
inset:
  label: 'Spot the new entry'
  text: 'The first scan shows 0x76. With the OLED added, you see 0x3C and 0x76. Try 0x3C in the display sketch.'
next:
  - label: 'Fix garbled scanner output'
    href: '/electronics/serial-monitor/'
  - label: 'Compare two ways to measure distance'
    href: '/electronics/distance-sensors/'
---

### Read the scanner output

[Adafruit’s scanner](https://learn.adafruit.com/scanning-i2c-addresses/arduino) waits five seconds between scans. Copy the new address with the `0x` at the front. That tells Arduino you’re writing a hexadecimal number.

### Put it in the display example

For a 128 × 64 SSD1306, open [Adafruit’s I2C example](https://github.com/adafruit/Adafruit_SSD1306/blob/master/examples/ssd1306_128x64_i2c/ssd1306_128x64_i2c.ino). Find `#define SCREEN_ADDRESS 0x3D`. If your scan gave you `0x3C`, replace `0x3D` with `0x3C`. Upload the example and watch for the graphics on the OLED.

### What if the scan is empty?

Check which pins your board labels SDA and SCL. On boards with multiple I2C buses, a scanner using `Wire` can miss a display on `Wire1`. If you’re asking in [Purdue Hackers Discord](https://discord.gg/5paFjKzdPE), include your board model, a photo showing those two labels and the scanner output.
