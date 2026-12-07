---
title: State Machine Visualizer
course: Teaching tool · CSCI 0320/1340 · Brown · Fall 2026
stack: [TypeScript, React, Vite, React Flow]
demo: static
summary: Define a finite state machine in TypeScript, run a string through it, and watch every step.
site: https://cs0320.github.io/State-Machine-Visualizer/
repo: https://github.com/cs0320/State-Machine-Visualizer
order: 4
---

## About

An educational tool for teaching finite state machines, which I built for
Brown's CSCI 0320/1340. You define a machine in a small, recognizable subset of
TypeScript, run a string through it character by character, and watch each
step: the diagram, the machine's variables and the source line that produced
it, all in sync.

It ships with three examples: a progression of increasingly correct CSV
parsers, each showing the previous version's specific bug. State names are
anonymized and comments stripped on purpose, so students work out what each
machine does from its behaviour.

It runs entirely in your browser. The link opens the course's own copy.

<!-- TODO(Josh): your role (the README says other staff may have contributed
and that much of it was co-designed with Claude Code), how it is used in the
course, and anything you would like to say about it. -->

## What I learned

<!-- TODO(Josh): a few sentences on what you learned from this project. -->
