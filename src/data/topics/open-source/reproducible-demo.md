---
question: 'How do I run a teammate’s Node.js demo on a fresh laptop with npm ci?'
title: 'Run a teammate’s Node.js demo with npm ci | Purdue Hackers'
description: 'Match the project’s Node version with nvm, install the dependencies from package-lock.json and test the demo on a second laptop at Hack Night.'
heading:
  - 'Same demo'
  - 'new laptop'
lead: 'Start with a fresh copy of the commit your teammate ran. Match the Node version in .nvmrc, then run npm ci to install the versions recorded in package-lock.json.'
action:
  label: 'See the version check'
  href: '#example'
photo: '../../../assets/topics/art/open-source/reproducible-demo.webp'
alt: 'A yellow module and two matching sockets hover above an open shipping crate.'
jump: 'Start from the same files'
section: 'Swap seats'
summary: 'At Hack Night, trade laptops and try to launch each other’s projects. For this exercise we’ll use a campus map built with Node.js and npm. Its start script opens a local web server.'
inset:
  label: 'A matching pair'
  text: 'If .nvmrc contains 22.14.0, the version check should print v22.14.0. A laptop showing v22.13.1 is still running a different version.'
next:
  - label: 'Tag a working version'
    href: '/open-source/release-tag/'
  - label: 'Check which files Git ignores'
    href: '/open-source/git-ignore/'
---

### Match Node first

Open a terminal in the folder with `package.json`, `package-lock.json` and `.nvmrc`. With [nvm](https://github.com/nvm-sh/nvm) set up on macOS, Linux or WSL on Windows, run `nvm install` and then `nvm use`. Both read the version from `.nvmrc`. Check it with `node --version`.

### Install from the lockfile

Run [`npm ci`](https://docs.npmjs.com/cli/v11/commands/npm-ci/). It installs the packages without rewriting the lockfile. If npm says the dependencies disagree, ask your teammate to check that they committed both package files together.

### Try the same pin

Find `start` under `scripts` in `package.json`. Run `npm start` and open the local address the map prints. Search for the Purdue Bell Tower on both laptops. Check that each pin opens the same photo. If yours is blank, see whether the photo made it into the shared copy.
