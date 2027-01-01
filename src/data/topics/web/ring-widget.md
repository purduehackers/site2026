---
question: 'How do I make my Purdue Hackers webring widget work with a keyboard?'
title: 'Build a keyboard-friendly webring widget | Purdue Hackers'
description: 'Put three labeled links on your homepage, give each one a visible focus outline and travel the Purdue Hackers webring with Tab and Enter.'
heading:
  - 'Webring'
  - 'by keyboard'
lead: 'Give the Purdue Hackers webring its own row of links on your homepage. Someone reading your site with a keyboard can visit either neighbor or open the whole ring.'
action:
  label: 'Copy the three links'
  href: '#code'
photo: '../../../assets/topics/art/web/ring-widget.webp'
alt: 'Two yellow arrows orbit a miniature house with a pitched roof and lit windows.'
jump: 'How to follow the links with Tab'
section: 'Three stops'
summary: 'Drawing arrows for the ring? Keep the words beside them so a visitor can tell where Next goes, especially if you have a Next project link nearby.'
inset:
  label: 'Try it backwards'
  text: 'With Next site in focus, press Shift+Tab twice. The outline should move to Purdue Hackers webring, then Previous site.'
next:
  - label: 'Join the Purdue Hackers webring'
    href: '/publishing/join-webring/'
  - label: 'Fix a webring 400 error'
    href: '/publishing/webring-error/'
---

### Give the ring a name

Paste this into a visible part of your homepage, outside your main menu. The label on `nav` lets someone using a screen reader find the ring among the other groups of links. Leave `target` off both direction links so visitors stay in one tab.

```html
<nav aria-label="Purdue Hackers webring">
  <a href="https://ring.purduehackers.com/previous">Previous site</a>
  <a href="https://ring.purduehackers.com/">Purdue Hackers webring</a>
  <a href="https://ring.purduehackers.com/next">Next site</a>
</nav>
```

### Make the outline easy to see

In Chrome, press Tab until you reach Previous site. If you lose track of the keyboard focus, add this rule to your stylesheet. It draws a box in the link’s own color with a little breathing room around the words.

```css
nav[aria-label="Purdue Hackers webring"] a:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
```

### Take a lap

Tab once more and press Enter. You should see [our member list](https://ring.purduehackers.com/). Once your site is listed, return to your homepage and try the same test on each outside link. Each should open another member’s site.
