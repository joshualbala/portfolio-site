---
title: Othello
course: CS15 · Brown · 2023
stack: [Java, JavaFX]
demo: server
summary: Two-player Othello, played against my original Java board rules.
order: 1
---

## About

I built Othello in Java with JavaFX for CS15, Brown's introductory
object-oriented programming course. The board rules (finding legal moves and
flipping captured pieces) are my original code. They run unchanged on a
private server; this page only draws the board and sends your clicks. Course
policy doesn't allow sharing the code, so there is no source link.

## Added for this portfolio

My original game never finished handing the turn from one player to the
next. For this page, a small wrapper around my board rules adds three things:

- players alternate turns;
- a player with no legal move passes;
- the game ends when neither player can move.

Everything else, including which moves are legal and which pieces flip, is
the original code.

## Planned: a computer opponent

<!-- TODO(Josh): a paragraph on the minimax computer opponent you planned but
did not finish. Until then, the line below stands in. -->

I planned a computer opponent using a minimax search, but didn't finish it,
so this demo is two players on one screen.

## What I learned

<!-- TODO(Josh): a few sentences on what you learned from this project. -->
