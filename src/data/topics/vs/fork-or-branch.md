---
question: 'Should I fork a GitHub repository or create a branch for a Purdue Hackers project?'
title: 'GitHub fork vs. branch for a student project | Purdue Hackers'
description: 'Check where you can push code before your first pull request. See how a branch in a shared GitHub repo differs from a branch on your own fork.'
heading:
  - 'GitHub fork'
  - 'vs. branch'
lead: 'If you can push a new branch to your team’s GitHub repository, make one there. For a public Purdue Hackers project you can’t push to, fork it and make a branch in your copy.'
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
  text: 'Our makerspace site lives at purduehackers/makerspace-website. Your fork would be your-username/makerspace-website. Both can have a branch called main.'
next:
  - label: 'Open your first pull request'
    href: '/open-source/small-pull-request/'
  - label: 'Review a teammate’s change'
    href: '/open-source/review-a-change/'
---

### Working with a friend

Check the project’s contribution instructions together at [Hack Night](/hack-night/first-visit/). To change a button on a site you both maintain, start a [branch](https://docs.github.com/en/get-started/using-github/github-flow) called `edit-button-label` from the team’s default branch. Commit your change there and push that branch for your friend to review.

### Sending a fix from your account

For a change to [our makerspace site](https://github.com/purduehackers/makerspace-website), choose **Fork**, select your account as the owner and click **Create fork**. Check for your username above the files in [your copy](https://docs.github.com/en/pull-requests/reference/forks). Create `edit-button-label` there and push your edit to that branch.

### Check the direction

Start a pull request in the original project. For the makerspace edit, choose [compare across forks](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork). The **base** should be `main` in our repository. Choose your copy under **head fork** and `edit-button-label` under **compare**. Check that the diff shows just the button text.
