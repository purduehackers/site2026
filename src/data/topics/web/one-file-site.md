---
question: 'How do I publish a single HTML file on GitHub Pages for my Purdue project?'
title: 'Publish one HTML file on GitHub Pages | Purdue Hackers'
description: 'Make a tiny website for a Purdue project right in your browser. Write index.html on GitHub, turn on Pages and check the published address.'
heading:
  - 'One file'
  - 'one site'
lead: 'You can put a handmade page online without leaving GitHub. Write a file called index.html, turn on Pages and you’ll have a link to share with friends at Purdue.'
action:
  label: 'Copy the starter page'
  href: '#code'
photo: '../../../assets/topics/art/web/one-file-site.webp'
alt: 'A single folded-corner page with code brackets rises out of a yellow file folder.'
jump: 'From index.html to a public link'
section: 'Tiny buses'
summary: 'Give your project a name and tell us what you’re making. We’ll use a collection of bus drawings as an example. The whole page fits in a few lines.'
inset:
  label: 'First result'
  text: 'Look for “Tiny buses” in the browser tab and as a big heading. Underneath it you should see “I draw the buses at Purdue.”'
next:
  - label: 'Add jump links to your page'
    href: '/web/site-navigation/'
  - label: 'Build a webring widget'
    href: '/web/ring-widget/'
---

### Make a home for your page

On [GitHub](https://github.com/new), create a public repository called `tiny-buses`. Turn on **Add README** so you have a branch to work on. Open **Add file**, choose **Create new file** and type `index.html` as the filename.

### Write the whole thing

Paste these lines into the editor. The title names the tab. Everything inside `body` goes on the page. Click **Commit changes**, choose the default branch and confirm.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tiny buses</title>
</head>
<body>
  <h1>Tiny buses</h1>
  <p>I draw the buses at Purdue.</p>
</body>
</html>
```

### Turn on Pages

In the repository’s **Settings**, open [Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Under **Source**, choose **Deploy from a branch**. Pick the branch you just used and **/(root)**, then **Save**. Once the site is live, click **Visit site**. Try changing just the heading and committing again. When the update arrives, the tab should still say Tiny buses.
