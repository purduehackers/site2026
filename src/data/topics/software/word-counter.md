---
question: 'How can I count words in a sentence with Python and see what counts as a word?'
title: 'Build a word counter in Python | Purdue Hackers'
description: 'Count the words in a one-line project description with Python. Try extra spaces and hyphens, then see how many words you have left for a Purdue demo.'
heading:
  - 'Build a'
  - 'word counter'
lead: 'Can you describe your project in ten words? Write a Python counter that shows you how it splits up a sentence, then try your ten words on us at Purdue Hackers.'
action:
  label: 'See how Python splits text'
  href: 'https://docs.python.org/3/builtins/stdtypes.html#str.split'
photo: '../../../assets/topics/art/software/word-counter.webp'
alt: 'Nine boxed words on paper above a mechanical counter reading 009.'
jump: 'What counts as a word?'
section: 'Ten words'
summary: 'Give yourself ten words to explain what you made to someone walking by. That’s our writing challenge. You can change the limit in the last line of your program.'
inset:
  label: 'Count this one'
  text: '“My bike lights blink in time with my music.” That’s nine words. Change “bike lights” to “bike-lights” and this counter finds eight.'
next:
  - label: 'Make a laptop sign in Python'
    href: '/software/first-python-file/'
  - label: 'Describe your role in a project'
    href: '/web/project-page/'
---

### Read one line

Create `words.py` in VS Code. Type `text = input("What did you make? ")` and put `words = text.split()` on the next line. Python reads up to the first Enter and breaks your text into a list wherever it finds whitespace.

### Look inside the list

Add `print(words)` and then `print(len(words))` on separate lines. Click [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run) and type a sentence. Try it again with three spaces between two words. The count stays the same. A comma attached to a word stays with it in the list.

### Trim your description

Finish with `print("Words left", 10 - len(words))`. Try eleven words. A result of `-1` means you’ve got one word to cut. Read your line to a [teammate](/projects/teammates/) and ask what they picture before you show them the project.
