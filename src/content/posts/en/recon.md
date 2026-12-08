---
title: "Look before you touch"
summary: "Look at what answers, before touching anything that would change the target."
topic: hackthebox
techniques: ["recon"]
platform: htb
level: intro
order: 10
series: en-una-frase
date: 2026-12-06
---

## What it is

Reconnaissance is the list of what the target is willing to show: names, services that answer, public pages. It is not yet a test against a bug. It is the map.

<span class="sidenote">Writing down "it answers" is not testing a bug. It is how you stop guessing.</span>

## Analogy

Before you move a piece of furniture, you look at the room: the door, the window, what is already in sight. Moving something before the map is how a vase that was not the target gets broken.

## The diagram

```
me -- look --> what answers
me -- do not touch --> what would change the target
    (the map comes first)
```

## Myth and reality

**Myth.** Recon is the boring part, so you skip it.

**Reality.** Without the map, the later hypothesis has nowhere to come from. The short note says what answered and what I ignored.

## The mistake I made

I started changing something before the map was finished. The note from that day is mostly what I should have looked at first.

## Log

This week on HTB the service that answered first was not the one that mattered. I wrote it down and kept looking. The flag stayed on the platform.

## Where it is practiced

On Hack The Box and TryHackMe the map is part of the lab. Outside of that, only on what the scope names explicitly. Writing "it answers" is not the same as testing a bug.

## How it is written down

Identity, what answered, what hypothesis came out of that. The note on [how I file a lab](/en/blog/notas-de-laboratorio/) is the format. No flags and no chains.

## Question

<details>
<summary>What is the difference between writing "it answers" and testing a bug?</summary>
<p>The first is the map. The second changes the target. If the scope does not name that test, it does not happen.</p>
</details>
