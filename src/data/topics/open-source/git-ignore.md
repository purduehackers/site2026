---
question: 'How do I keep build output out of Git and check which .gitignore rule matched?'
title: 'Check your .gitignore rules with Git | Purdue Hackers'
description: 'Keep a generated dist folder out of a new Git repository. Check which line matched and make sure the source file still shows up.'
heading:
  - 'What does'
  - 'Git ignore?'
lead: 'Put /dist/ in the .gitignore file at the top of your project before you add any files. Use git check-ignore to see which rule caught your build output.'
action:
  label: 'Copy the ignore rules'
  href: '#code'
photo: '../../../assets/topics/art/open-source/git-ignore.webp'
alt: 'A yellow grate catches large blocks while smaller files fall into an open folder.'
jump: 'Test two copies of index.html'
section: 'Two paths'
summary: 'Our Purdue Hackers Lightning Time clock has an index.html you can edit. Building the site puts a second index.html in dist. We keep the first one in Git.'
inset:
  label: 'What the slashes do'
  text: 'The first slash in /dist/ anchors the rule to the folder containing .gitignore. The last one makes it match directories. A folder at examples/dist/ stays visible.'
next:
  - label: 'Explore the Lightning Time source'
    href: '/open-source/choose-a-repo/'
  - label: 'Run a teammate’s Node demo'
    href: '/open-source/reproducible-demo/'
---

### Start with an empty .gitignore

In a new repository, create `index.html` and save these two lines in a file called `.gitignore` beside it. We use [similar rules for Lightning Time](https://github.com/purduehackers/lightning-time-demo/blob/main/.gitignore). Here we’ll narrow the first rule to the top level.

```text
/dist/
node_modules/
```

### Read the matching line

From that folder, run `git check-ignore -v dist/index.html`. Look for `.gitignore:1:/dist/` followed by the path. The 1 tells you which line to edit. The second rule catches installed packages in any folder named `node_modules`.

### Check the file you wrote

Run `git check-ignore -v index.html` before staging anything. You want silence. Confirm that `git status --short` lists `?? index.html` and `?? .gitignore`. Keep both in your first commit. If Git already tracks a file, adding a rule won’t stop it from recording changes.
