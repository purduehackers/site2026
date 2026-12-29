---
question: 'How do I run my first Python file in VS Code?'
title: 'Run your first Python file in VS Code | Purdue Hackers'
description: 'Write two lines of Python in VS Code, choose an interpreter and run your file. Make a custom introduction for your first Hack Night at Purdue.'
heading:
  - 'Your first'
  - 'Python file'
lead: 'In VS Code, save these two lines as sign.py and click Run Python File in Terminal. Tell it what you’re building and you’ve got a sign for your laptop at Hack Night.'
action:
  label: 'Set up Python in VS Code'
  href: 'https://code.visualstudio.com/docs/python/python-tutorial'
photo: '../../../assets/topics/art/software/first-python-file.webp'
alt: 'A laptop showing “Ask me about my paper airplane” beside a folded yellow glider.'
jump: 'Where do I type the code?'
section: 'Two lines'
summary: 'You’ll type the instructions in the editor at the top of VS Code. When you run the file, the terminal opens below it. That’s where you’ll answer the question.'
inset:
  label: 'Waiting for an answer'
  text: 'If the last line says “What are you making?” and nothing else happens, your program is working. Click in the terminal and type your answer.'
next:
  - label: 'Count words in your introduction'
    href: '/software/word-counter/'
  - label: 'Code a study timer in Python'
    href: '/software/study-timer/'
---

### Set up VS Code

Install Python 3, VS Code and Microsoft’s [Python extension](https://code.visualstudio.com/docs/python/python-tutorial). Open a folder in VS Code and create `sign.py`. Press F1, choose `Python: Select Interpreter` and pick the Python 3 installation you just added.

### Write your sign

Put these two lines in `sign.py` and save the file.

```python
project = input("What are you making? ")
print("Ask me about my", project)
```

The first line saves your answer in `project`. The second prints it after the words “Ask me about my”.

### Put your sign up

Click the [Run Python File in Terminal](https://code.visualstudio.com/docs/python/run) play button at the top right. In the terminal, type `paper airplane` and press Enter. You should see `Ask me about my paper airplane`.

Run it again with your own project. At [Hack Night](/hack-night/first-visit/), turn your screen around and see what the person across from you asks first.
