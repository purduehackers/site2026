---
question: 'Where can a beginner try pair programming at Purdue?'
title: 'Try pair programming at Purdue Hack Night | Purdue Hackers'
description: 'Share a keyboard with a friend at Purdue Hack Night. Take turns typing and predicting what a small program will do, even if you’re both new to code.'
heading:
  - 'Pair'
  - 'programming'
lead: 'Come to Hack Night on Fridays at 8pm in BHEE 270/280 during the semester. Share a laptop and take turns coding a button that picks a lunch spot.'
action:
  label: 'See the next Hack Night'
  href: 'https://events.purduehackers.com/events/hack-night'
photo: '../../../assets/topics/art/hack-night/pair-programming.webp'
alt: 'A mechanical keyboard with the yellow F and J keys lifted above their switches and an arrow curving each way.'
jump: 'Who gets the keyboard first?'
section: 'Two jobs'
summary: 'The person typing is the driver. The navigator follows along and suggests what to try next. If you’re learning a new language, take the keyboard first and have your friend talk you through the unfamiliar bits.'
inset:
  label: 'A tiny challenge'
  text: 'Make a button that cycles through three lunch spots. Four clicks should give you the deli, the taco truck, the diner and then the deli again.'
next:
  - label: 'Decide when to split the code'
    href: '/vs/pair-or-split/'
  - label: 'Build with someone from another major'
    href: '/purdue/mixed-majors/'
---

### Make the first click work

At [Hack Night](/hack-night/first-visit/), have the driver save this as `lunch.html` and open it in a browser. The navigator predicts what you’ll see on the second click.

```html
<button>Pick lunch</button>
<script>
  const spots = [
    "Deli", "Taco truck", "Diner"
  ]
  const button =
    document.querySelector("button")
  let index = 0
  button.onclick = () => {
    button.textContent = spots[index]
  }
</script>
```

### Get to the taco truck

Right now the button always says Deli. Have the navigator point out which number picks a spot on the list. The driver can add `index += 1` right after the line that changes the button text. Save the file, refresh and click twice.

### Switch drivers

Pass the keyboard across the table when you get to Taco truck. Click twice more. There’s no fourth spot. Have the new driver replace the line you added with `index = (index + 1) % spots.length`. The `%` gives you the remainder, so after 2 the index wraps back to 0. Refresh and check all four clicks together.
