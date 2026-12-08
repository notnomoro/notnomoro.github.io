---
title: "The number that wasn't yours"
summary: "Changing an identifier shows someone else's object. The report says which object and which action."
topic: bug-bounty
techniques: ["idor"]
platform: bounty
level: intro
order: 7
series: en-una-frase
date: 2026-12-05
---

## What it is

Insecure direct object reference: the application trusts a number or a key that travels with the request, and never checks whether that account may see that object. The effect is reading, and sometimes changing, something that belongs to someone else.

<span class="sidenote">The number is not the secret. The secret is that nobody asked whose it was.</span>

## Analogy

A coat check hands you any coat if you show any ticket. The ticket exists. The coat exists. What is missing is a look at the name that belongs with the ticket.

## The diagram

```
account A -- ticket --> coat check -- coat --> account A
account B -- the same ticket --> coat check -- the same coat --> account B
                                  (nobody looks at the name)
```

## Myth and reality

**Myth.** If the number is long, it is already protected.

**Reality.** Length does not say who owns the object. The check does, and it is either there or it is not.

## The mistake I made

In the lab I wrote down the kind of object and forgot to write that the second account was not the owner. The note looked like a feature. The bug was the missing sentence.

## Where it is practiced

In a program, only inside the test accounts the scope allows. In a lab, with two users you created. Nobody's identifier gets published.

## How it is reported

Object (invoice, file, profile), action (read or modify), and that the second account was not the owner. Without the raw request.

## Question

<details>
<summary>If the coat check hands any coat to any ticket, what failed?</summary>
<p>The check of the name. The ticket can be valid and still not be yours.</p>
</details>
