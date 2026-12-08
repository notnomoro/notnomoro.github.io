---
title: "The session left open"
summary: "Who gets in, and what they can do after. The report keeps the two questions apart."
topic: pentest
techniques: ["auth"]
platform: tryhackme
level: intro
order: 9
series: en-una-frase
date: 2026-12-06
---

I put two ideas in one sentence because in my head they were the same scene: someone gets in, and then they can do too much. The program asked me twice. The second time I understood it was not one scene. It was two bugs, and I had mixed them to save a line.

## What it is

An authentication bug confuses identity: someone gets in who should not, or a session stays alive after it should have ended. An authorization bug is the next step: the identity is correct and still reaches another role's action.

<span class="sidenote">Two questions. If you join them in one sentence, the program splits them for you.</span>

## Analogy

The door opens with a name. A while later the door is still open and whoever walks by comes in. Nothing has to be forced. Nobody locked it on the way out, and the building trusts that whoever is inside already proved who they are.

## The diagram

```diagram
person -- name --> door
session -- stays open --> whoever comes by later
          (nobody turned the key on the way out)
```

## Myth and reality

**Myth.** If the account is a test account, leaving the session open does not matter.

**Reality.** The open session is the bug, even if the account is fake. The report says which account and which extra action. It does not say the password.

## The mistake I made

I wanted it to sound smooth. "The user got in and could do X" fits in one sentence and lies a little, because it hides whether the problem was the door or what was behind it. I split them. The text got uglier and truer.

## Where to practice

TryHackMe and PortSwigger's access labs use fake accounts. [Stopping is part of the work](/en/blog/alcance/) is the limit: if the scope condition is not there, you do not continue.

## How to report it

Say which test account and which extra action. Passwords are not published, not even lab ones.

## Question

<details>
<summary>Which two questions do not fit in the same sentence?</summary>
<p>Who got in, and what they could do after. Identity and action are two different bugs.</p>
</details>
