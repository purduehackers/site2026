---
question: 'How do I open my first GitHub pull request for Purdue Hackers?'
title: 'Open a small GitHub pull request | Purdue Hackers'
description: 'Follow one button label from the Purdue Hackers makerspace page to GitHub. Propose an edit in your browser and check what reviewers will see.'
heading:
  - 'Your first'
  - 'pull request'
lead: 'You can open a pull request right in your browser. Edit one button label on GitHub, compare it with the original and tell us why you’d change it.'
action:
  label: 'Open equipment.ts on GitHub'
  href: 'https://github.com/purduehackers/makerspace-website/blob/main/src/data/equipment.ts'
photo: '../../../assets/topics/art/open-source/small-pull-request.webp'
alt: 'A yellow plus key and an opened mechanical switch beside a graphite minus key.'
jump: 'How to propose one change'
section: 'One button'
summary: 'Our makerspace page has a button labeled “Open PrintHive” under 3D printing. Try writing a label that tells someone who’s never heard of PrintHive where it goes.'
inset:
  label: 'One possible edit'
  text: 'Change “Open PrintHive” to “View print queue” so someone checking on a print knows where to click. Keep the link itself intact.'
next:
  - label: 'Review someone else’s pull request'
    href: '/open-source/review-a-change/'
  - label: 'See when to use a fork'
    href: '/vs/fork-or-branch/'
---

### Locate the label

Try **Open PrintHive** on the [makerspace site](https://makerspace.purduehackers.com/) and check that it opens the queue. Search [equipment.ts](https://github.com/purduehackers/makerspace-website/blob/main/src/data/equipment.ts) for `print.purduehackers.com`. The `label` sits beside the `href`. Check [open pull requests](https://github.com/purduehackers/makerspace-website/pulls) for the same idea.

### Edit your own copy

Sign in to GitHub and click the pencil on the file. Choose **Fork this repository** if prompted. Edit just the words inside the label’s quotes, then choose **Preview**. If you’re practicing, you can stop here.

### Check the change and send it

Click **Commit changes**, describe the change and choose **Propose changes**. Check that the base is `purduehackers/makerspace-website` on `main` and the edit comes from your fork. Make sure only the label changed. Write a title, explain what you checked and select **Create pull request**.
