---
title: "Auth, in one sentence"
summary: "Who gets in, and what they can do after. The report keeps those two questions apart."
topic: pentest
techniques: ["auth"]
platform: tryhackme
level: intro
minutes: 3
date: 2026-12-06
---

## What it is

An authentication bug confuses identity: someone who should not get in does, or a session stays alive when it should not. An authorization bug is the next step: the identity is right and still reaches another role's action.

## Where to practice

TryHackMe and the PortSwigger access labs use fake accounts. [Stopping is part of the work](/en/blog/alcance/) is the limit: if the scope condition is not there, you do not continue.

## How it is reported

Say which test account and which extra action. Passwords are not published, even when they belong to the lab.
