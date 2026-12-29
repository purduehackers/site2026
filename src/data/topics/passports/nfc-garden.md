---
question: 'How do I get a random drawing prompt by tapping my iPhone on an NFC sticker?'
title: 'Build an NFC drawing prompt generator | Purdue Hackers'
description: 'Turn a spare NFC sticker and an iPhone into a drawing prompt generator with Apple Shortcuts. Invite your Hack Night table to sketch a garden together.'
heading:
  - 'An NFC'
  - 'garden'
lead: 'Use Apple Shortcuts to pick a random plant to draw each time you scan a spare NFC sticker. Stick it inside your sketchbook cover and pass the book around the table at Hack Night.'
action:
  label: 'Try three drawing prompts'
  href: '#example'
photo: '../../../assets/topics/art/passports/nfc-garden.webp'
alt: 'An NFC tag sits between a phone showing a fern growing from a keyboard and a sketch of a sunflower facing a lamp.'
jump: 'Build the shortcut'
section: 'Seed packets'
summary: 'We put an NFC sticker inside every Purdue Hackers passport. For this project, you’ll need a spare tag and one iPhone that supports NFC triggers in Shortcuts. The phone holds the prompts. The sticker tells it when to pick one.'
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

Make a new shortcut called Garden. Add the **List** action and type one prompt per item. Follow it with **Get Item from List**, set that to **Random Item** and add **Quick Look** to show the result.

### Give it a test run

Run Garden by hand. You should see a single sentence. If you get the whole list, check that Quick Look takes its input from Get Item from List. You can play this way while you’re waiting for a sticker.

### Make the cover interactive

On iOS 27, open Garden in Shortcuts. Tap **Edit**, then [Automation](https://support.apple.com/guide/shortcuts/add-automations-apdfbdbd7123/ios) and choose **NFC**. Scan your spare tag, name it and save. Tuck it inside the cover and test it before sticking it down.

At [Hack Night](/hack-night/first-visit/), give everyone a patch of the same page. Use the phone you set up to scan the cover for each artist. If two people get the same plant, see how differently they draw it.
