---
question: 'How do I make command line output readable for a demo at Purdue Hack Night?'
title: 'Demo a command-line tool at Hack Night | Purdue Hackers'
description: 'Make your command and its output fit on one screen at Purdue Hack Night. Try a tiny folder of test files and a readability check across the table.'
heading:
  - 'Demo your'
  - 'CLI'
lead: 'Can we read the command after it finishes? At Checkpoints, make the type big enough to read across the room and give your tool just enough input to show what it does.'
action:
  label: 'See how Checkpoints works'
  href: '/hack-night/checkpoints/'
photo: '../../../assets/topics/art/demos/terminal.webp'
alt: 'Two identical owl pictures labeled owl.jpg and moon.jpg appear as a match on a vintage computer terminal.'
jump: 'Fit a run on one screen'
section: 'Three files'
summary: 'Say you built a tool that finds duplicate photos. Make a folder with two copies of one picture and a different picture. Give all three short names so we can follow along.'
inset:
  label: 'Try this test'
  text: 'Copy owl.jpg to moon.jpg. Add a different photo called owl2.jpg. A tool that compares file contents should pair owl.jpg with moon.jpg.'
next:
  - label: 'Record just the terminal window'
    href: '/media/screen-recording/'
  - label: 'Share your demo on Ships'
    href: '/vs/checkpoints-or-ships/'
---

### Leave room for the answer

Open a fresh terminal in your test folder. Enlarge the text until a friend across the table at [Hack Night](/hack-night/first-visit/) can read the filenames. Run your command once. If the full path to a photo takes up three lines, have your tool print just the filename.

### Keep the command in sight

Clear the window, list the three files and type your command. Pause before you hit Enter. Tell us which two photos you think will match. Leave the result up long enough for us to check your guess.

### Put the count at the bottom

If you’re still building the tool, have it print a short summary after the detailed output. Even when you run it on a whole album, we’ll know what it found if the last line reads “84 photos checked, 6 duplicate pairs.”
