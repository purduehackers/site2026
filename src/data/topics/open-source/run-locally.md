---
question: 'How do I clone and run the Purdue Hackers blog on my laptop?'
title: 'Run the Purdue Hackers blog locally | GitHub setup'
description: 'Clone the Purdue Hackers blog with Git, start a local preview with Node.js 22 and pnpm 9, then edit the greeting in hello.mdx.'
heading:
  - 'Run our blog'
  - 'locally'
lead: 'Clone the Purdue Hackers blog, open its folder and run pnpm install followed by pnpm dev. You can preview posts on your laptop without newsletter credentials.'
action:
  label: 'Open the blog repository'
  href: 'https://github.com/purduehackers/blog'
photo: '../../../assets/topics/art/open-source/run-locally.webp'
alt: 'A silver laptop with a yellow Enter key shows a terminal prompt and localhost:3000.'
jump: 'From a fresh clone to a live edit'
section: 'Check tools'
summary: 'Open a terminal in the folder where you keep your projects. The blog uses Node.js 22 and pnpm 9. You’ll also need Git to download a copy.'
inset:
  label: 'Version check'
  text: 'Run git --version, node --version and pnpm --version separately. Look for a Git version, a Node version starting with v22 and a pnpm version starting with 9.'
next:
  - label: 'Document a tricky setup step'
    href: '/open-source/fix-the-docs/'
  - label: 'Choose a fork or branch'
    href: '/vs/fork-or-branch/'
---

### Make a copy on your laptop

Run `git clone https://github.com/purduehackers/blog.git` to download [our blog](https://github.com/purduehackers/blog). When it finishes, run `cd blog` to enter the project folder.

### Start the preview

Run `pnpm install` to download the packages the blog uses. Once that finishes, run `pnpm dev` and leave the terminal open. Open the address it prints in your browser, usually `http://localhost:3000`.

### Make one word change

Open `src/content/blog/hello.mdx` in your editor. The [filename gives you the address](https://github.com/purduehackers/blog/blob/main/docs/content.md), so visit `/posts/hello` on your local site. Change `HELLO THERE!` to `HELLO PURDUE!` and save. Look for the new greeting in the first paragraph. Undo your edit, save and press Ctrl+C in the terminal to stop the preview.
