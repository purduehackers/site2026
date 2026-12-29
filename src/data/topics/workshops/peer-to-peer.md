---
question: 'Can I try the Purdue Hackers peer-to-peer game workshop on my own?'
title: 'Trace a move in our peer-to-peer game | Purdue Hackers'
description: 'Try the Purdue Hackers peer-to-peer workshop on paper. Follow a Tic-Tac-Toe move through the source code and see why both players need the same turn order.'
heading:
  - 'Two boards'
  - 'one game'
lead: 'You can try our peer-to-peer workshop with two scraps of paper. Each one stands in for a browser running Purdue Hackers’ Tic-Tac-Toe game.'
action:
  label: 'Open the workshop code'
  href: 'https://github.com/purduehackers/p2p-workshop-web'
photo: '../../../assets/topics/art/workshops/peer-to-peer.webp'
alt: 'Arrows connect two paper Tic-Tac-Toe boards with matching center Xs and an O on just one board.'
jump: 'What travels between players?'
section: 'Square four'
summary: 'Draw a three-by-three grid on each sheet. Number the squares 0 through 8, left to right across each row, starting at the top. Both players agree that X goes first.'
inset:
  label: 'First message'
  text: 'X takes the center. Send a “move” message with index 4 and player X. Count from zero and you’ll see why the fifth square is number 4.'
next:
  - label: 'Build a game on one keyboard'
    href: '/games/local-multiplayer/'
  - label: 'Try coding in pairs'
    href: '/hack-night/pair-programming/'
---

### Mark the first board

Put an X in square 4 on the first sheet. In [the workshop code](https://github.com/purduehackers/p2p-workshop-web/blob/main/src/components/TicTacToe.tsx), find `handleSquareClick`. The game updates your board and sends a [move message](https://github.com/purduehackers/p2p-workshop-web/blob/main/src/lib/networking/protocol.ts) to the other browser over WebRTC.

### Read it on the other side

Back in `TicTacToe.tsx`, find `handleMessage`. It passes just the square number to `makeMove`. The [game logic](https://github.com/purduehackers/p2p-workshop-web/blob/main/src/lib/game/logic.ts) looks up whose turn it is locally. Mark X in the center of your second sheet. Both boards now expect O.

### Leave out one turn

Put O in square 0 on the second sheet. Cover that sheet and skip delivering the message. Which player does the first board expect? It still expects O. Deliver the missing move and check that both boards agree again.
