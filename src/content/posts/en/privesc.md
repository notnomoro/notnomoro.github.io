---
title: "The intern with the director's keys"
summary: "A low account reaches a high account's action. The report names both."
topic: pentest
techniques: ["privesc"]
platform: htb
level: medio
order: 12
series: en-una-frase
date: 2026-12-07
---

I wrote the arrival user and thought that was enough. "I ended up as admin." It sounds like an ending. It is not. Without the starting user, the sentence does not say where the jump began. I rewrote it before I closed the machine, a little annoyed with myself, because I already had the fact and left it out from laziness.

## What it is

Privilege escalation is the jump. What started as a limited user ends up able to do what only an administrator should, on the machine or in the application.

<span class="sidenote">A jump with one name is not a jump. You need the name you left and the name you arrived as.</span>

## Analogy

The intern opens the director's office because the keyring does not ask for a job title. The door is not broken. The missing question is "whose key is this?" The intern did not become the director. They became someone holding a key that was not theirs.

## The diagram

```diagram
intern -- director's key --> office door
        (the lock did not ask for the job title)
```

## Myth and reality

**Myth.** If you are already inside, the jump is a detail.

**Reality.** Inside, and holding someone else's keys, are two different places. The report names both, or it does not name the jump.

## The mistake I made

I wanted the short sentence and I ate the origin. A jump told only from the end looks like a power, not a bug. With both names it becomes a bug again: a low account reached a high action, and the control that should have stopped it was not there.

## Log

On HTB this week the note fits in three names: where from, where to, and the control that was missing. The path stayed in the private notebook.

## Where to practice

Retired Hack The Box machines are built for that jump, inside the platform. Outside a lab, that jump is not attempted. This page does not describe the path.

## How I write it down

Starting user, arrival user, and which control was missing, in one sentence. If the sentence needs a command to be understood, it stays in the private notebook.

## Question

<details>
<summary>Which two names does the sentence have to carry?</summary>
<p>The starting user and the arrival user. A jump with one name does not say where it started.</p>
</details>
