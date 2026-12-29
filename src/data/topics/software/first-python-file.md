---
question: 'How do I run my first Python file in VS Code at Purdue?'
title: 'Run your first Python file in VS Code | Purdue Hackers'
description: 'Write two lines of Python in VS Code, choose an interpreter and run your file. Make a custom introduction for your first Hack Night at Purdue.'
heading:
  - 'Your first'
  - 'Python file'
lead: 'Let’s write an introduction for Hack Night at Purdue. Your first Python program will ask what you’re building and turn your answer into a sign for your laptop.'
action:
  label: 'Set up VS Code'
  href: 'https://code.visualstudio.com/docs/python/python-tutorial'
photo: '../../../assets/topics/art/software/first-python-file.webp'
alt: 'A laptop showing “Ask me about my paper airplane” beside a folded yellow glider.'
jump: 'Where do I type the code?'
section: 'Two lines'
summary: 'You’ll type the instructions in the editor at the top of VS Code. When you run the file, the terminal opens below it. That’s where you’ll answer the question.'
inset:
  label: 'Try it twice'
  text: 'Type paper airplane the first time. You should see “Ask me about my paper airplane” on the next line. Run it again with your own project.'
next:
  - label: 'Count words in your introduction'
    href: '/software/word-counter/'
  - label: 'Code a study timer in Python'
    href: '/software/study-timer/'
---

### Give your file a home

Install Python 3, VS Code and Microsoft’s [Python extension](https://code.visualstudio.com/docs/python/python-tutorial). Open a folder in VS Code and make a file called `sign.py`. Press F1, search for `Python: Select Interpreter` and pick the Python 3 installation you just added.

### Ask a question

Type `project = input("What are you making? ")` on the first line and `print("Ask me about my", project)` on the second. Save the file. Python remembers your answer as `project` so you can use it again in the message.

### Put your sign up

Click the [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run) play button at the top right. Click after the question in the terminal, type your answer and press Enter. At [Hack Night](/hack-night/first-visit/), turn your screen around and see what the person across from you asks first.
