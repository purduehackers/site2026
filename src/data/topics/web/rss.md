---
question: 'How do I add an RSS feed to a static project site and avoid duplicate posts?'
title: 'Add an RSS feed to a project log | Purdue Hackers'
description: 'Let friends at Purdue follow your build log. Put one RSS file beside your homepage, subscribe to it and check that your next post appears once.'
heading:
  - 'Your own'
  - 'RSS feed'
lead: 'Save an RSS file beside your homepage so people at Purdue can follow your project between demos. Give each post a permanent ID and keep that ID when you edit the post.'
action:
  label: 'Copy the RSS file'
  href: '#code'
photo: '../../../assets/topics/art/web/rss.webp'
alt: 'Three curved strips of perforated paper radiate from a yellow broadcast point.'
jump: 'How to test the second post'
section: 'One entry'
summary: 'We’re keeping a build log for a pocket radio. The channel describes the whole project. Each item tells readers what changed and takes them to the full write-up.'
inset:
  label: 'A typo or a new post?'
  text: 'Fixed a spelling mistake in the tuner post? Keep its ID. Wrote a separate post about the speaker? Give that entry its own ID.'
next:
  - label: 'Keep a project build log'
    href: '/projects/build-log/'
  - label: 'Keep old project URLs working'
    href: '/web/project-permalink/'
---

### Start with one working link

Save this as `feed.xml` next to `index.html`. Replace the channel link with your homepage address. Use the full URL of your first post for both its link and its `guid`, the ID a reader can use to recognize it.

```xml
<rss version="2.0">
  <channel>
    <title>Pocket radio</title>
    <link>https://example.org/</link>
    <description>Building a radio that fits in a mint tin.</description>
    <item>
      <title>A bigger tuning knob</title>
      <link>https://example.org/tuner/</link>
      <guid>https://example.org/tuner/</guid>
    </item>
  </channel>
</rss>
```

### Be your first subscriber

Publish the file and link to it from your homepage with the label RSS. Copy the feed’s address into a reader like [NetNewsWire](https://netnewswire.com/help/mac/5.1/en/adding-feeds.html). Open the tuning knob entry and check that it takes you to the post.

### Add the speaker

Copy the entire `item` block above the original. Change the copy’s title, link and ID to match the new post. Publish again and refresh the feed in your reader. Look for one speaker entry and one tuner entry. If the speaker is missing, check whether you reused the tuner’s ID.
