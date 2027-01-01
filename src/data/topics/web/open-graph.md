---
question: 'How do I give my Purdue portfolio project its own image when I share a link?'
title: 'Set a project link preview with Open Graph | Purdue Hackers'
description: 'Give a project on your Purdue portfolio its own preview. Crop a share image, add Open Graph tags to the HTML and check both public URLs.'
heading:
  - 'A link'
  - 'with a photo'
lead: 'Put Open Graph tags in the head of your project page. When you share the link with friends at Purdue, apps that read those tags can show a photo and the project’s name.'
action:
  label: 'Copy the preview tags'
  href: '#code'
photo: '../../../assets/topics/art/web/open-graph.webp'
alt: 'A small print of a mountain sunset expands into a wide preview of the same scene.'
jump: 'How to check the preview image'
section: 'The crop'
summary: 'We’re making a page for a little printer that draws sunsets. A photo of the whole desk leaves the print barely visible. Crop in until you can see the paper coming out.'
inset:
  label: 'At chat size'
  text: 'Start with a 1200 × 630 pixel crop. Zoom out to 25% and cover the outer edges. Can you still tell that a printer made the sunset?'
next:
  - label: 'Resize portfolio images'
    href: '/web/portfolio-images/'
  - label: 'Test your project link for Ships'
    href: '/publishing/ships-link/'
---

### Give the picture an address

Save the crop as `sunset.jpg` beside the project’s `index.html` in the `sunset` folder. The page and the photo each need a public URL.

### Name the page and the picture

Put these [Open Graph tags](https://ogp.me/) inside `head`, replacing any existing tags for the same properties. Swap in your own URLs and words. The description tells us what the project does. The image alt text describes what’s in the photo.

```html
<meta property="og:title" content="Pocket sunsets">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.org/sunset/">
<meta property="og:description" content="Print a sunset in three colors at the push of a button.">
<meta property="og:image" content="https://example.org/sunset/sunset.jpg">
<meta property="og:image:alt" content="A pink sun over blue hills on paper curling out of a tiny printer.">
```

### Try both links

Publish the page and open it in Chrome. Right-click and choose **View page source**. Find `og:image` and open its full URL in a private window. You should get just the photo. Now open the `og:url` value. That’s the project page to share.
