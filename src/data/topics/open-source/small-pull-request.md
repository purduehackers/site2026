---
question: 'How do I open my first GitHub pull request for Purdue Hackers?'
title: 'Open a small GitHub pull request | Purdue Hackers'
description: 'Follow one button label from the Purdue Hackers makerspace page to GitHub. Propose an edit in your browser and check what reviewers will see.'
heading:
  - 'Your first'
  - 'pull request'
lead: 'You can send us a small website change entirely in your browser. A pull request lets us read your edit next to the original and talk about it before it goes live.'
action:
  label: 'Find the equipment file'
  href: 'https://github.com/purduehackers/makerspace-website/blob/main/src/data/equipment.ts'
photo: '../../../assets/topics/art/open-source/small-pull-request.webp'
alt: 'A yellow plus key and an opened mechanical switch beside a graphite minus key.'
jump: 'How to propose one change'
section: 'One button'
summary: 'Take the 3D printing link on the Purdue Hackers makerspace site. Follow it to see where it goes. What words on that button would tell you what you’ll find on the other side?'
inset:
  label: 'Example pull request'
  text: 'Call the button “View print queue” so someone checking on a print knows where to click. I followed the existing link and checked that it opens the queue.'
next:
  - label: 'Review someone else’s pull request'
    href: '/open-source/review-a-change/'
  - label: 'See when to use a fork'
    href: '/vs/fork-or-branch/'
---

### Locate the label

Open [equipment.ts](https://github.com/purduehackers/makerspace-website/blob/main/src/data/equipment.ts) and search for `print.purduehackers.com`. The label sits beside the link. Check the [current site](https://makerspace.purduehackers.com/) and [open pull requests](https://github.com/purduehackers/makerspace-website/pulls) to see if someone’s already made the change you have in mind.

### Edit your own copy

Sign in to GitHub and click the pencil on the file. If GitHub asks you to fork the repository, accept to get your own copy. Edit just the words inside the quotes. Choose Commit changes, describe the edit and click Propose changes.

### Read the comparison

Check that the base repository is our makerspace website and the changes come from your fork. You should see the old line in red and your edit in green. Make sure the web address stayed the same. Write a title, explain what you checked and select Create pull request.
