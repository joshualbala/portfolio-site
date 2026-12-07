---
title: Maze
course: CS0330 · Brown · Fall 2024
stack: [C]
demo: server
summary: Generates a random maze and solves it with depth-first search, using my original C programs.
order: 2
---

## About

For CS0330, Brown's introduction to computer systems, I wrote two C programs:
a generator that carves a random maze with a randomised depth-first walk, and
a solver that finds a path through it with a recursive depth-first search.
Each room is stored as four bits, one per wall, so a whole maze is a grid of
hex digits.

Both programs run unchanged on a private server. This page sends the size you
choose, draws the maze that comes back, and animates the solver's output.
Course policy doesn't allow sharing the code, so there is no source link.

## Reading the animation

The solver can report two things: every room the search visits, in order and
including the rooms it backs out of; and the final path from start to end.
The animation plays the first and then draws the second.

## Limits

Mazes here go up to 100 by 100. The programs recurse once per room, and very
large mazes (400 by 400) run out of stack.

One adjustment lives in the wrapper, not the original: when a path ends at the
top-left room, the server asks the solver for the same path in the other
direction and reverses it, because the original solver misreports that case.
The start and end must also be different rooms.

## What I learned

<!-- TODO(Josh): a few sentences on what you learned from this project. -->
