---
question: 'How do I tag the version I showed at Checkpoints so a teammate can download it?'
title: 'Tag your Checkpoints demo in Git | Purdue Hackers'
description: 'Save the commit you showed at Checkpoints with a Git tag. Download its ZIP from GitHub and verify that a teammate can run the same demo.'
heading:
  - 'Tag your'
  - 'demo'
lead: 'Give the commit you showed at Checkpoints a name with git tag. Push that tag to GitHub so a teammate can download the same source files as you keep working.'
action:
  label: 'See the archive test'
  href: '#example'
photo: '../../../assets/topics/art/open-source/release-tag.webp'
alt: 'A yellow tag bearing a branch symbol hangs from the twine around a wrapped parcel.'
jump: 'Can a friend replay your demo?'
section: 'One version'
summary: 'You made a tiny drum machine for Hack Night. The next thing you want to try is a whole new set of sounds. Keep a way back to the one we heard at midnight.'
inset:
  label: 'Test the download'
  text: 'Unzip the project into an empty folder. Open index.html there, then press A, S and D. You should hear a kick, a snare and a hi-hat in that order.'
next:
  - label: 'Run a Node demo from source'
    href: '/open-source/reproducible-demo/'
  - label: 'Show a project at Checkpoints'
    href: '/hack-night/checkpoints/'
---

### Find the commit you played

Before you demo, commit the page and its three audio files. Test that copy. Run `git status --short` and look for an empty result. Use `git log -1 --oneline` to write down the current commit ID and title.

### Give it a name

With that commit still checked out, run `git tag -a drums-1 -m "Three drum pads"`. This creates an [annotated tag](https://git-scm.com/book/en/v2/Git-Basics-Tagging) locally. If you have write access and `origin` points to your team’s GitHub repository, run `git push origin drums-1`. Look for `[new tag]` in the output.

### Check the ZIP together

On GitHub, open **Releases**, then **Tags**. Match the commit ID beside `drums-1` to your notes. Have a friend [download the ZIP](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives) for that tag and try all three keys. If a sample is missing, commit the fix and give the new version its own tag.
