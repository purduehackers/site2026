---
question: 'What should an error message say when a photo upload fails?'
title: 'Write error messages that help people recover | Purdue Hackers'
description: 'Write an upload error that names the photo, shows the size limit and offers a fix. Give someone who lost their connection a way to retry the same file.'
heading:
  - 'Write an'
  - 'error message'
lead: 'Name the photo and explain what went wrong. Use “Choose another photo” if the file is too big and “Try again” if the connection dropped.'
action:
  label: 'See the upload error'
  href: '#example'
photo: '../../../assets/topics/art/design/error-messages.webp'
alt: 'Bark.jpg is 8 MB, above the 5 MB limit. A yellow button offers “Choose another photo.”'
jump: 'Rewrite a failed upload'
section: 'One photo'
summary: 'You’re building a field guide to trees at Purdue. Someone adds a description of a sycamore and three photos, one each of the leaves, the bark and the whole tree. Only the bark photo is too big.'
inset:
  label: 'For a 5 MB limit'
  text: '“Bark.jpg is 8 MB. Choose a photo that’s 5 MB or smaller.” Put a “Choose another photo” button just below it.'
next:
  - label: 'Fit a longer button label'
    href: '/design/auto-layout/'
  - label: 'Learn from the first support requests'
    href: '/startups/first-support/'
---

### Tell them which photo

Show “5 MB or smaller” beside the file picker before anyone chooses a photo. Put the [error message](https://design-system.service.gov.uk/components/error-message/) beside the bark thumbnail. Leave the tree description and the other two photos alone.

### Let them retry the same file

Try a 4 MB copy of Bark.jpg and cut the connection during upload. Keep the file selected and write “We lost the connection while uploading Bark.jpg. Try again when you’re back online.” Label the button **Try again**.

### Follow both buttons

At [Hack Night](/hack-night/first-visit/), give a friend both versions to try. **Choose another photo** should open the picker. **Try again** should upload the same file once they’re back online. Check that the finished entry still has the description and exactly three photos.
