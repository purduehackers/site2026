---
question: 'How do I make my terminal readable for a demo at Purdue Hack Night?'
title: 'Demo a command-line tool at Hack Night | Purdue Hackers'
description: 'Make your command and its output fit on one screen at Purdue Hack Night. Try a tiny folder of test files and a readability check across the table.'
heading:
  - 'Demo your'
  - 'CLI'
lead: 'Enlarge the terminal text and give your tool a tiny test folder. At Checkpoints, we should still be able to read the command when the answer appears.'
action:
  label: 'See how Checkpoints works'
  href: '/hack-night/checkpoints/'
photo: '../../../assets/topics/art/demos/terminal.webp'
alt: 'Two identical owl pictures labeled owl.jpg and moon.jpg appear as a match on a vintage computer terminal.'
jump: 'Fit a run on one screen'
section: 'Three files'
summary: 'For a duplicate photo finder, give two copies of the same picture completely different names. Then give a different picture a name that looks like a match.'
inset:
  label: 'Try this test'
  text: 'Copy owl.jpg to moon.jpg. Add a different photo called owl2.jpg. A tool that compares file contents should pair owl.jpg with moon.jpg.'
next:
  - label: 'Record just the terminal window'
    href: '/media/screen-recording/'
  - label: 'Turn a demo into a Ships post'
    href: '/vs/checkpoints-or-ships/'
---

### Leave room for the answer

Open a fresh terminal in your test folder. Enlarge the text until a friend across the table at [Hack Night](/hack-night/first-visit/) can read the filenames. Run your command once. If the full path to a photo takes up three lines, have your tool print just the filename.

### Keep the command in sight

Clear the window, list the three files and type your command. Pause before you hit Enter. Ask us which two files we think will match. Leave the result up long enough for us to check our guess.

### Put the count at the bottom

Have your tool end with a count. For this folder, we should see “3 photos checked, 1 duplicate pair.” Remove moon.jpg from the test folder and run it again. Now we should see two photos and zero pairs.
