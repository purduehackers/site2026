---
question: 'What should my app show before anyone has added an item?'
title: 'Design an empty state for a new user | Purdue Hackers'
description: 'Write a first screen for a campus bird log. Give someone one way to add a sighting, then check what happens when a search comes up empty.'
heading:
  - 'An empty'
  - 'state'
lead: 'Put a short invitation and one button where the first entry will go. When someone saves that entry, let it take the place of the invitation.'
action:
  label: 'See the first screen'
  href: '#example'
photo: '../../../assets/topics/art/startups/empty-state.webp'
alt: 'A single yellow index card hangs above an open, empty file drawer.'
jump: 'What should the button say?'
section: 'Bird log'
summary: 'A friend sees a bright red bird on the way to class at Purdue. They open your bird log for the first time. What can they jot down before it flies away?'
inset:
  label: 'Before the first entry'
  text: "What did you spot?\nDescribe the bird and where you saw it. Your latest sighting will show up here.\n\nAdd a sighting"
next:
  - label: 'Plan your app’s first task'
    href: '/startups/first-use/'
  - label: 'Write a useful error message'
    href: '/design/error-messages/'
---

### Let them write “bright red bird”

Have **Add a sighting** open a form with two fields, “What did you see?” and “Where?” Let your friend leave the species for later. Try saving “bright red bird” and “outside the library.”

### Make room for the first card

Put those two answers at the top of the log. Move **Add a sighting** above the list so your friend can record the next bird. Open the card and check that they can change “bright red bird” to “cardinal.”

### Look for a heron

Search the log for “heron.” You’ve got one bird and zero matches. Give this [empty state](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) its own message, “No birds match ‘heron’.” Add a **Clear search** button and check that the cardinal comes right back.
