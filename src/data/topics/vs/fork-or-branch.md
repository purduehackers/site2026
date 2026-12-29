---
question: 'Should I fork a GitHub repository or create a branch for a Purdue Hackers project?'
title: 'GitHub fork vs. branch for a student project | Purdue Hackers'
description: 'Check where you can push code before your first pull request. See how a branch in a shared GitHub repo differs from a branch on your own fork.'
heading:
  - 'GitHub fork'
  - 'vs. branch'
lead: 'Can you push a new branch to your team’s GitHub repository? Make one there. If you’re contributing to a public Purdue Hackers project without write access, fork it first.'
action:
  label: 'Browse Purdue Hackers on GitHub'
  href: 'https://github.com/purduehackers'
photo: '../../../assets/topics/art/vs/fork-or-branch.webp'
alt: 'A folded campus map shows a yellow route branching in two beside a compass and a small map key.'
jump: 'Where do my changes go?'
section: 'Two owners'
summary: 'A branch lives inside a repository. A fork gives you a copy of that repository under your own account, still connected to the original. You can make branches there too.'
inset:
  label: 'Read the names'
  text: 'Say the original is club/map and your fork is kiwi/map. A fix on kiwi/map can go back to club/map in a pull request. Both repos can have a branch named main.'
next:
  - label: 'Open your first pull request'
    href: '/open-source/small-pull-request/'
  - label: 'Review a teammate’s change'
    href: '/open-source/review-a-change/'
---

### Working with a friend

Check the project’s contribution instructions together at [Hack Night](/hack-night/first-visit/). If you both have write access, start a [branch](https://docs.github.com/en/get-started/using-github/github-flow) called `fix-map-legend` from the team’s default branch. Commit your change there and push that branch for your friend to review.

### Sending a fix from your account

On the public project’s GitHub page, choose **Fork** and select your account as the owner. Once [your copy](https://docs.github.com/en/pull-requests/reference/forks) opens, check the owner above the files. Create `fix-map-legend` in that copy and commit your edit there.

### Check the direction

Start a pull request in the original project. For a fork, choose [compare across forks](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork). **Base** is where you want the fix to land. **Compare** is your branch. Check that the diff shows just the legend before you send it.
