---
question: 'What can I make with an NFC sticker and iPhone Shortcuts at Purdue Hackers?'
title: 'Build an NFC drawing prompt generator | Purdue Hackers'
description: 'Turn a spare NFC sticker and an iPhone into a drawing prompt generator with Apple Shortcuts. Invite your Hack Night table to sketch a garden together.'
heading:
  - 'An NFC'
  - 'garden'
lead: 'We put an NFC sticker inside every Purdue Hackers passport. Stick a spare tag in your sketchbook and you can tap the cover with your iPhone to get a strange plant to draw.'
action:
  label: 'Peek inside our passports'
  href: 'https://blog.purduehackers.com/posts/papers-please'
photo: '../../../assets/topics/art/passports/nfc-garden.webp'
alt: 'An NFC tag sits between a phone showing a fern growing from a keyboard and a sketch of a sunflower facing a lamp.'
jump: 'Build the shortcut'
section: 'Seed packets'
summary: 'Bring a sketchbook, a spare NFC tag and an iPhone that supports NFC triggers in Shortcuts. Give everyone at your table a patch of the same page. You’ll use one phone to deal out the prompts.'
inset:
  label: 'Three prompts to try'
  text: 'A fern growing out of a keyboard. A cactus that folds up like an umbrella. A sunflower that turns to face the nearest desk lamp.'
next:
  - label: 'Fold a booklet for plant sketches'
    href: '/passports/pocket-book/'
  - label: 'Draw matching leaves in p5.js'
    href: '/creative-coding/mouse-brush/'
---

### Put your plants in a list

Make a new shortcut called Garden. Add the List action and type one prompt per item. Follow it with Get Item from List, set that to Random Item and add Quick Look to show the result.

### Give it a test run

Run Garden by hand. You should see a single sentence. If you get the whole list, check that Quick Look takes its input from Get Item from List. You can play this way while you’re waiting for a sticker.

### Make the cover interactive

Open Garden in Shortcuts. Tap Edit, then [Automation](https://support.apple.com/guide/shortcuts/add-automations-apdfbdbd7123/ios) and choose NFC. Scan your spare tag, name it and save. Tuck it inside the sketchbook cover and test it before sticking it down. At [Hack Night](/hack-night/first-visit/), tap the cover for each artist. Two people got the same plant? See how differently they drew it.
