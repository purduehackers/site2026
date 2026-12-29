---
question: 'Which Purdue Hackers GitHub repository should I contribute to first?'
title: 'Choose a GitHub repository | Purdue Hackers'
description: 'Find a Purdue Hackers repository by following a feature you use. Trace a printer listing or a clock digit to the file you’d change on GitHub.'
heading:
  - 'Pick a'
  - 'repository'
lead: 'Start with a feature you use. Try the makerspace website for a printer listing or the Lightning Time clock to see how a digit changes the background color.'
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
  text: 'Search App.svelte for timeString. Find the vertical bar in the line that builds the clock display. It separates sparks from charges.'
next:
  - label: 'Run our blog on your laptop'
    href: '/open-source/run-locally/'
  - label: 'Send a small website change'
    href: '/open-source/small-pull-request/'
---

### Find a printer listing

Find the Prusa CORE One on our [equipment list](https://makerspace.purduehackers.com/). Search [equipment.ts](https://github.com/purduehackers/makerspace-website/blob/main/src/data/equipment.ts) for `Prusa`. You should see the same build volume in both places, 250 × 220 × 270 mm.

### Follow a clock digit

Search [the Lightning Time clock’s source](https://github.com/purduehackers/lightning-time-demo/blob/main/src/App.svelte) for `bolts`. In `timeString`, it gives you the first digit. In `linear-gradient`, the same number helps set how much red goes into the first color.

### Pick the one you’d keep exploring

Look through recent changes in **Pull requests**. Check **Issues** for a question you can answer with what you just found. If someone’s asking where to update a printer spec, you can already point them to the file.
