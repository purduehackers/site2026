---
question: 'How do I clone and run a Purdue Hackers website on my laptop?'
title: 'Run the Purdue Hackers blog locally | GitHub setup'
description: 'Clone our blog, install its dependencies and preview a Markdown edit on your laptop. Start with Git, Node.js 22 and pnpm 9.'
heading:
  - 'Run our blog'
  - 'locally'
lead: 'You can try a change to the Purdue Hackers blog on your own laptop. The Markdown posts work locally with Git, Node.js 22 and pnpm 9.'
action:
  label: 'Open the blog repository'
  href: 'https://github.com/purduehackers/blog'
photo: '../../../assets/topics/art/open-source/run-locally.webp'
alt: 'A silver laptop with a yellow Enter key shows a terminal prompt and localhost:3000.'
jump: 'From a fresh clone to a live edit'
section: 'Check tools'
summary: 'Open a terminal in the folder where you keep your projects. Check the tools you have installed so you can spot a version mismatch before you download anything.'
inset:
  label: 'Version check'
  text: 'Run git --version, node --version and pnpm --version separately. Check for Git, Node v22.x and pnpm 9.x.'
next:
  - label: 'Document a tricky setup step'
    href: '/open-source/fix-the-docs/'
  - label: 'Choose a fork or branch'
    href: '/vs/fork-or-branch/'
---

### Make a copy on your laptop

On [the blog’s GitHub page](https://github.com/purduehackers/blog), click Code, select HTTPS and copy the address. Type `git clone` followed by a space, paste the address and press Enter. When the download finishes, run `cd blog`.

### Start the preview

Run `pnpm install` to download the packages the blog uses. Once that finishes, run `pnpm dev` and leave the terminal open. Visit `localhost:3000` in your browser or use the address printed in the terminal if that port was busy.

### Make one word change

Open a Markdown file in `src/content/blog`. Use the [filename rule in our guide](https://github.com/purduehackers/blog/blob/main/docs/content.md) to find it in the preview. For example, a file called `robot.md` would appear at `/posts/robot`. Change a word in the first paragraph, save and check the page. Undo your edit and save again.
