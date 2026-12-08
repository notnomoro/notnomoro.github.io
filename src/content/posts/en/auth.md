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

## What it is

An authentication bug confuses identity: someone gets in who should not, or a session stays alive when it is already over. An authorization bug is the next step: the identity is correct and still reaches another role's action.

<span class="sidenote">Two questions. If you join them in one sentence, the program splits them for you.</span>

## Analogy

The door opens with a name. A while later the door is still open and whoever was passing walks in. Nothing had to be forced: nobody closed it.

## The diagram

```
person -- name --> door
session -- stays open --> whoever comes next
          (nobody turned the key on the way out)
```

## Myth and reality

**Myth.** If the account is a test account, leaving the session open does not matter.

**Reality.** The open session is the bug, even when the account is fake. The report says which account and which extra action. It does not say the password.

## The mistake I made

I joined "who got in" and "what they could do after" in a single sentence. The program asked twice. The second time I had the sentences apart.

## Where it is practiced

TryHackMe and the PortSwigger access labs have fake accounts. [Stopping is part of the work](/en/blog/alcance/) states the limit: if the scope condition is not there, you do not continue.

## How it is reported

Say which test account and which extra action. Passwords are not published, not even lab ones.

## Question

<details>
<summary>Which two questions do not fit in the same sentence?</summary>
<p>Who got in, and what they could do after getting in. Identity and action are two different bugs.</p>
</details>
