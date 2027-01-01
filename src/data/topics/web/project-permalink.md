---
question: 'How do I keep an old project link working when I move my portfolio page on Vercel?'
title: 'Keep old project links working on Vercel | Purdue Hackers'
description: 'Moved a page you shared on Purdue Hackers Ships? Add a permanent redirect in vercel.json and check that the original link goes straight to the new page.'
heading:
  - 'Keep the'
  - 'old link'
lead: 'If you move a project you shared on Purdue Hackers Ships, keep its old address working. On Vercel, point that path straight to the new project page with a permanent redirect.'
action:
  label: 'Copy the redirect rule'
  href: '#code'
photo: '../../../assets/topics/art/web/project-permalink.webp'
alt: 'A sheet marked with chain links slides from a gray archive box into a yellow one.'
jump: 'How to check the old address'
section: 'One move'
summary: 'We love seeing how a project changes between demos. Give it a short path you’ll want to keep through graduation, even if you redesign the rest of your portfolio.'
inset:
  label: 'A second redesign'
  text: 'Moved from /loom to /work/loom and then to /projects/loom? Send both older paths directly to /projects/loom so nobody has to make two stops.'
next:
  - label: 'Test a link before sharing it'
    href: '/publishing/ships-link/'
  - label: 'Update your project preview'
    href: '/web/open-graph/'
---

### Find the original path

Open your post on [Ships](https://ships.purduehackers.com/) and copy the project link. For `https://example.org/loom`, the path is `/loom`. On the same domain, open `/projects/loom` and check that the weaving demo works there.

### Point the old address at the demo

Create `vercel.json` at the root of your Vercel project. Replace both paths below with yours. If you already have a [redirects array](https://vercel.com/docs/project-configuration/vercel-json#redirects), add just the object inside the square brackets. Keep your other settings and deploy.

```json
{
  "redirects": [
    {
      "source": "/loom",
      "destination": "/projects/loom",
      "permanent": true
    }
  ]
}
```

### Count the hops

In a terminal, run `curl -IL https://example.org/loom` with the original URL. Look for a 308 response with a `location` pointing to the new path, then a 200. Open the old link in a browser too. You should land on the loom with the new address in the bar.
