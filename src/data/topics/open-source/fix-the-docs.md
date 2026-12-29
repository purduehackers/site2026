---
question: 'How can I improve Purdue Hackers documentation without writing code?'
title: 'Improve project documentation on GitHub | Purdue Hackers'
description: 'Turn a confusing instruction into a worked example. Try a documentation edit in the Purdue Hackers webring guide and preview it in GitHub.'
heading:
  - 'Fix the'
  - 'docs'
lead: 'Write down the question that made you stop and look something up. Once you’ve found the answer, put a short example right where the next person will have that question.'
action:
  label: 'Read the webring guide'
  href: 'https://github.com/purduehackers/webring/blob/master/docs/Configuration.md'
photo: '../../../assets/topics/art/open-source/fix-the-docs.webp'
alt: 'A sharpened pencil points to a timing diagram beside a stopwatch drawing in a spiral notebook.'
jump: 'How to check your example'
section: 'Two timers'
summary: 'The Purdue Hackers webring shows previews of people’s websites. Its guide lists two settings for time. Which one would you change if a preview catches a page halfway through loading?'
inset:
  label: 'Suggested wording'
  text: 'If your screenshot catches a loading spinner, try a longer settle-delay. To change how long the webring keeps that screenshot, adjust cache-duration.'
next:
  - label: 'Write an example readers can check'
    href: '/publishing/technical-tutorial/'
  - label: 'Submit your edit on GitHub'
    href: '/open-source/small-pull-request/'
---

### Find the decision a reader has to make

Look for the screenshots table in the [configuration guide](https://github.com/purduehackers/webring/blob/master/docs/Configuration.md). Read both definitions and write down what happens first. The server waits for the page to settle, takes a picture, then saves it for later.

### Check the names against the project

Compare the spelling in the guide’s example with the settings in [the server code](https://github.com/purduehackers/webring/blob/master/src/config.rs). Search for `settle-delay` to see an example the project uses in a test. Keep the same spelling so a reader can copy it.

### Read your edit in place

Open the guide on GitHub, click the pencil and put your example beside the table. Choose Preview. Can you now answer the question about the spinner just by reading that section? Ask a friend which setting they’d change and why. If they pick the wrong one, find the phrase that led them there and try again.
