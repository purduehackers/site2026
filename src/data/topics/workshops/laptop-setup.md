---
question: 'How do I get my laptop ready for a coding workshop?'
title: 'Get your laptop ready for a coding workshop | Purdue Hackers'
description: 'Check your Purdue workshop’s setup instructions and run a tiny program before you go. Try a three-command Rust example and see what to bring if it fails.'
heading:
  - 'Laptop'
  - 'setup'
lead: 'Start with the tools in your Purdue Hackers workshop listing. If the host shares a starter project, get it running and change one thing you can see on screen.'
action:
  label: 'Browse workshop listings'
  href: 'https://events.purduehackers.com/?cat=workshop'
photo: '../../../assets/topics/art/workshops/laptop-setup.webp'
alt: 'A laptop runs a Rust greeting beside its charger and looping yellow cord.'
jump: 'Try a tiny test run'
section: 'Hello Rust'
summary: 'For a Rust workshop, try changing the greeting in a tiny program. With Rust and Cargo installed, open a terminal in the folder where you keep projects.'
inset:
  label: 'First run'
  text: 'Look for “Hello, world!” in your terminal. Once you can change that to “Hello, Purdue!” you’re ready to edit and run your own code.'
next:
  - label: 'Get help with a setup error'
    href: '/community/technical-questions/'
  - label: 'Find your next beginner workshop'
    href: '/workshops/find-a-workshop/'
---

### Check what the host picked

Read [the event details](https://events.purduehackers.com/) before installing anything. If the workshop uses a browser editor, open the shared example there. If the host gives you a starter project, use that for your test run.

### Run a Rust example

For the [Rust example](https://doc.rust-lang.org/book/ch01-03-hello-cargo.html), run `cargo new hello_purdue`, then `cd hello_purdue`, then `cargo run`. Open `src/main.rs`, change `world` to `Purdue` inside the quotes and save. Run `cargo run` again. If the greeting changes, your editor and terminal are working on the same project.

### Bring the part that broke

If you get stuck, save the first error and the command that produced it. Remove private details before you share them in [#code on Discord](https://discord.gg/5paFjKzdPE). Tell us which operating system you’re using. Bring your charger and the laptop with that window open.
