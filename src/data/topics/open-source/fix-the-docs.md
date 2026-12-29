---
question: 'How can I improve Purdue Hackers documentation without writing code?'
title: 'Improve project documentation on GitHub | Purdue Hackers'
description: 'Turn a confusing instruction into a worked example. Try a documentation edit in the Purdue Hackers webring guide and preview it in GitHub.'
heading:
  - 'Fix the'
  - 'docs'
lead: 'Add a short example where you had to stop and look something up. In our webring guide, you can show which setting to change when a screenshot catches a loading spinner.'
action:
  label: 'Read the webring guide'
  href: 'https://github.com/purduehackers/webring/blob/master/docs/Configuration.md'
photo: '../../../assets/topics/art/open-source/fix-the-docs.webp'
alt: 'A sharpened pencil points to a timing diagram beside a stopwatch drawing in a spiral notebook.'
jump: 'How to check your example'
section: 'Two timers'
summary: 'The Purdue Hackers webring shows previews of people’s websites. One timer runs before the server takes the picture. The other tells it how long to keep that picture.'
inset:
  label: 'Suggested wording'
  text: 'If the preview shows a loading spinner, try a longer settle-delay. To change how long the webring keeps a screenshot before refreshing it, adjust cache-duration.'
next:
  - label: 'Write an example readers can check'
    href: '/publishing/technical-tutorial/'
  - label: 'Submit your edit on GitHub'
    href: '/open-source/small-pull-request/'
---

### Follow both timers

Find `[screenshots]` in the [configuration guide](https://github.com/purduehackers/webring/blob/master/docs/Configuration.md). With the example settings, the server waits one second after the page loads, takes a picture and keeps it for an hour and 15 minutes.

### Check the names against the project

Search [the server code](https://github.com/purduehackers/webring/blob/master/src/config.rs) for `settle-delay`. A test uses `settle-delay = "250ms"`. Keep the hyphen in your example so someone can copy the setting into their file.

### Read your edit in place

Sign in to GitHub, open the guide and click the pencil. Choose **Fork this repository** if prompted. Put your example below the table and select **Preview**. Ask a friend which setting they’d change for the spinner. If they pick `cache-duration`, ask which phrase sent them there.
