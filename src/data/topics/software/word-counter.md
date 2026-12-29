---
question: 'How do I count words in a sentence with Python?'
title: 'Build a word counter in Python | Purdue Hackers'
description: 'Count the words in a one-line project description with Python. Try extra spaces and hyphens, then see how many words you have left for a Hack Night demo.'
heading:
  - 'Build a'
  - 'word counter'
lead: 'Use split() to break your sentence into a list and len() to count the words. Try it on a ten-word introduction to your Hack Night project.'
action:
  label: 'See the word counter code'
  href: '#code'
photo: '../../../assets/topics/art/software/word-counter.webp'
alt: 'Nine boxed words on paper above a mechanical counter reading 009.'
jump: 'What counts as a word?'
section: 'Ten words'
summary: 'Give yourself ten words to explain what you made to someone walking by. You can change the limit in the last line of the program.'
inset:
  label: 'One word over'
  text: '“My bike lights blink in perfect time with my favorite music.” That’s eleven words. Which one would you cut?'
next:
  - label: 'Make a laptop sign in Python'
    href: '/software/first-python-file/'
  - label: 'Describe your role in a project'
    href: '/web/project-page/'
---

### Read one line

In VS Code, save this as `words.py`. It prints the list so you can see exactly what Python counted.

```python
text = input("What did you make? ")
words = text.split()
print(words)
print("Word count", len(words))
print("Words left", 10 - len(words))
```

### Try the bike lights

Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run). Type `My bike lights blink in time with my music.` and press Enter. You should see `Word count 9` and `Words left 1`. Look for `music.` in the list. The period stays attached.

### Trade a space for a hyphen

Run it again with three spaces between `bike` and `lights`. You’ll still get nine words because `split()` treats a run of spaces as one gap. Try `bike-lights` and you’ll get eight.

Now try your own line. If you see `Words left -1`, you’re one word over. Read it to a [teammate](/projects/teammates/) and ask what they picture before you show them the project.
