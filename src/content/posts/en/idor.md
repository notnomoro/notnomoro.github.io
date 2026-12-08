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

I had two accounts I had created myself. The second one saw the first one's object. I wrote down the kind of object and went to sleep pleased. The next morning the text read like a feature, not a bug. The plain sentence was missing: the second account was not the owner.

## What it is

Insecure direct object reference: the application trusts a number or a key that travels with the request, and does not check whether that account may see that object. The effect is reading, and sometimes changing, something that is not yours.

<span class="sidenote">The number is not the secret. The secret is that nobody asked whose it was.</span>

## Analogy

A coat check hands you any coat if you show any ticket. The ticket exists. The coat exists. What is missing is a look at the name that belongs with the ticket. The system is not broken on the outside. It is too polite.

## The diagram

```diagram
account A -- ticket --> coat check -- coat --> account A
account B -- the same ticket --> coat check -- the same coat --> account B
                                 (nobody looks at the name)
```

## Myth and reality

**Myth.** If the number is long, it is already protected.

**Reality.** Length does not say whose object it is. The check does, and the check is either there or it is not.

## The mistake I made

I fell for the identifier and forgot the people. Without the second account, and without saying it was not the owner, the paragraph proves nothing. I rewrote it in three lines. Those three lines were the report.

## Where to practice

In a program, only inside the test accounts the scope allows. In a lab, with two users you created. Nobody's real identifier gets published.

## How to report it

Object (invoice, file, profile), action (read or change), and that the second account was not the owner. Without the raw request.

## Question

<details>
<summary>If the coat check hands any coat to any ticket, what failed?</summary>
<p>The check of the name. The ticket can be valid and still not be yours.</p>
</details>
