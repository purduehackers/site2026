---
question: 'Which Purdue Hackers GitHub repository should I contribute to first?'
title: 'Choose a GitHub repository | Purdue Hackers'
description: 'Find a Purdue Hackers repository by following a feature you use. Trace a printer listing or a clock digit to the file you’d change on GitHub.'
heading:
  - 'Pick a'
  - 'repository'
lead: 'Start with something you’ve used at Purdue Hackers. Can you find the line that puts a printer on our website or makes a digit tick on our clock?'
action:
  label: 'Browse our GitHub repositories'
  href: 'https://github.com/orgs/purduehackers/repositories'
photo: '../../../assets/topics/art/open-source/choose-a-repo.webp'
alt: 'A yellow folder marked equipment.ts with a drawing of a 3D printer rises from an open steel file drawer.'
jump: 'Follow a feature into the code'
section: 'Two leads'
summary: 'A repository is where we keep a project’s files and the conversations about changing them. Here are two you can explore in your browser, even if you’ve never used Git.'
inset:
  label: 'A clue in plain sight'
  text: 'The clock has a little vertical bar between two digits. Search App.svelte for timeString to see where that bar gets added.'
next:
  - label: 'Run our blog on your laptop'
    href: '/open-source/run-locally/'
  - label: 'Send a small website change'
    href: '/open-source/small-pull-request/'
---

### Curious about the makerspace?

Pick a machine on our [equipment list](https://makerspace.purduehackers.com/). Open [equipment.ts](https://github.com/purduehackers/makerspace-website/blob/main/src/data/equipment.ts) and use Find to look up the model. Match the photo description and specs to what you saw on the page.

### Want to know why the clock changes color?

Open [the Lightning Time clock’s source](https://github.com/purduehackers/lightning-time-demo/blob/main/src/App.svelte). Find `linear-gradient` and pick one variable, like `bolts`. Follow it up the page to see how the clock uses the same number for a color and a digit.

### Pick the one you’d keep exploring

Open the repository’s Pull requests tab and look through past changes. Check the Issues tab for a question you can answer with what you just found. If you can point someone to the right file, you can already help.
