---
title: IP and TCP over a virtual network
course: CS1680 · Brown · Spring 2026
stack: [Go]
demo: server
summary: Routers, RIP and a TCP stack built from scratch, running live on small virtual networks.
order: 5
---

## About

For CS1680, Brown's computer networks course, my partner and I built a
virtual IP network and a TCP implementation on top of it, in Go. Each host
and router is its own program; they talk to each other over UDP as if UDP
were the wire. Routers learn routes from each other with RIP, and hosts open
TCP connections across them: three-way handshake, sliding window,
retransmission, out-of-order packets and connection teardown.

Course policy doesn't allow sharing the code, so there is no source link.

## What the demo does

Pick one of the project's example networks and press Run. On a private
server, the original programs start up, one per node; the routers share
routes; then a script types at each node's prompt exactly as a person
would:

1. `a 9999` on h2: listen for connections.
2. `c 10.1.0.1 9999` on h1: connect to h2 (the three-way handshake).
3. `s` on h1 sends your message; `r` on h2 reads it.
4. `cl` on h1 closes the connection; `ls` on both shows the sockets winding down.

What you see is what the programs printed, with real timings, replayed at
twice the speed. The script and the diagram are added for this portfolio;
the hosts and routers are the original code.

<!-- TODO(Josh): credit your partner (name as they'd like it), say who did
what, and anything else about the project. -->

## What I learned

<!-- TODO(Josh): a few sentences on what you learned from this project. -->
