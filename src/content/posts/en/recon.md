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

I started changing something because the first service that answered looked like the important one. It was not. I lost a while and, worse, that day's note is about what I should have looked at before moving. The boring map would have saved me the rush.

## What it is

Reconnaissance is the list of what the target is willing to show: names, services that answer, public pages. It is not yet a test against a bug. It is the map.

<span class="sidenote">Writing down "it answers" is not testing a bug. It is stopping the guesswork.</span>

## Analogy

Before you move a piece of furniture, you look at the room: the door, the window, what is already in sight. Moving something before the map is how you break a vase that was not the target. The vase was not in scope. I was impatient.

## The diagram

```diagram
me -- I look --> what answers
me -- I don't touch --> what would change the target
    (the map comes first)
```

## Myth and reality

**Myth.** Reconnaissance is the boring part, so you skip it.

**Reality.** Without the map, the later hypothesis has nowhere to come from. The short note says what answered and what I ignored. Ignoring is data too.

## The mistake I made

I mistook the first noise for the signal. The service that spoke first was only near the door. The one that mattered answered later, quieter. I wrote it down and kept looking. I did not touch it until I had the sentence.

## Log

That is exactly what happened on HTB this week. The flag stayed on the platform. The note kept the order: map first, hypothesis after.

## Where to practice

On Hack The Box and TryHackMe the map is part of the lab. Outside of that, only on what the scope names out loud. Writing "it answers" is not the same as testing a bug.

## How I write it down

Identity, what answered, what hypothesis came out of that. [How I file a lab](/en/blog/notas-de-laboratorio/) is the format. No flags and no chains.

## Question

<details>
<summary>What is the difference between writing "it answers" and testing a bug?</summary>
<p>The first is the map. The second changes the target. If the scope does not name that test, it does not get done.</p>
</details>
