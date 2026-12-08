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

## What it is

Privilege escalation is the jump: what started as a limited user ends up able to do what only an administrator should, on the machine or in the application.

<span class="sidenote">A jump with one name is not a jump. You need the one you left and the one you arrived at.</span>

## Analogy

The intern opens the director's office because the keyring does not ask about the job title. The door is not broken. The missing question is "whose key is this?".

## The diagram

```
intern -- director's key --> office door
        (the lock did not ask about the job title)
```

## Myth and reality

**Myth.** If you are already inside, the jump is a detail.

**Reality.** Inside, and holding someone else's keys, are two different places. The report names both, or it does not name the jump.

## The mistake I made

I wrote the user I arrived at and not the one I started from. Without the first, the sentence does not say where the jump began. I rewrote it before closing the machine.

## Log

This week on HTB the note fits in three names: from where, to where, and the control that was missing. The path stayed in the private notebook.

## Where it is practiced

Retired Hack The Box machines are built for that jump, inside the platform. Outside a lab, that jump is not attempted. This page does not describe the path.

## How it is written down

Starting user, arriving user, and which control was missing, in one sentence. If the sentence needs a command to be understood, it stays in the private notebook.

## Question

<details>
<summary>Which two names does the sentence have to carry?</summary>
<p>The starting user and the arriving user. A jump with one name does not say where it began.</p>
</details>
