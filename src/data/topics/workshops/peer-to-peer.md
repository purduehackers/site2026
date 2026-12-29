---
question: 'Can I try the Purdue Hackers peer-to-peer game workshop on my own?'
title: 'Trace a move in our peer-to-peer game | Purdue Hackers'
description: 'Try the Purdue Hackers peer-to-peer workshop on paper. Follow a Tic-Tac-Toe move through the source code and see why both players need the same turn order.'
heading:
  - 'Two boards'
  - 'one game'
lead: 'Draw two Tic-Tac-Toe boards, one for each browser in our peer-to-peer game. Pass a move between them on paper and see how each browser decides whether to draw X or O.'
action:
  label: 'Open the workshop code'
  href: 'https://github.com/purduehackers/p2p-workshop-web'
photo: '../../../assets/topics/art/workshops/peer-to-peer.webp'
alt: 'Arrows connect two paper Tic-Tac-Toe boards with matching center Xs and an O on just one board.'
jump: 'Trace a move between two browsers'
section: 'Square four'
summary: 'Draw a three-by-three grid on each sheet. Number the squares 0 through 8, left to right across each row, starting at the top. Both players agree that X goes first.'
inset:
  label: 'First message'
  text: 'X takes the center. Write down the three parts of the message on a slip of paper. The type is “move”, the index is 4 and the player is X.'
next:
  - label: 'Build a game on one keyboard'
    href: '/games/local-multiplayer/'
  - label: 'Try coding in pairs'
    href: '/hack-night/pair-programming/'
---

### Mark the first board

Put an X in square 4 on the first sheet. In [the workshop code](https://github.com/purduehackers/p2p-workshop-web/blob/main/src/components/TicTacToe.tsx), find `handleSquareClick`. The game updates your board and sends a [move message](https://github.com/purduehackers/p2p-workshop-web/blob/main/src/lib/networking/protocol.ts) to the other browser over WebRTC.

### Read it on the other side

In `TicTacToe.tsx`, find `handleMessage`. Even though your slip says X, the browser passes only `message.index` to `makeMove`. The [game logic](https://github.com/purduehackers/p2p-workshop-web/blob/main/src/lib/game/logic.ts) checks `isXNext` on its own board. Mark X in the center of the second sheet. Both boards now expect O.

### Hold back the reply

Put O in square 0 on the second sheet. Write a reply with index 0 and player O, then set it aside. The second board now expects X, but the first still expects O. Deliver the reply, mark O in the top left of the first board and check that both expect X again.
