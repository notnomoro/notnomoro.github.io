---
title: "IDOR, in one sentence"
summary: "Changing an identifier shows someone else's object. The report says which object and which action."
topic: bug-bounty
techniques: ["idor"]
platform: bounty
level: intro
minutes: 3
date: 2026-12-05
---

## What it is

Insecure direct object reference: the application trusts a number or a key that rides with the request, and does not check whether that account may see that object. The effect is reading, and sometimes changing, something that is not yours.

## Where to practice

On a program, only inside the test accounts the scope allows. In a lab, with two users you created. Nobody's identifier gets published.

## How it is reported

Object (invoice, file, profile), action (read or modify), and that the second account did not own it. Without the raw request.
