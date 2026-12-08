---
title: "Stopping is part of the work"
summary: "If the target does not meet the scope condition, the test stops."
topic: pentest
techniques: ["auth"]
platform: lab
level: intro
order: 4
date: 2026-12-02
---

phpwn is written for a red team with a closed scope, for a blue team studying the same class of bug in a lab, and for a classroom. If the target does not meet the vulnerable condition, it stops. It does not continue "to see what else is there." That sentence was hard to write, because curiosity always has an argument.

<span class="sidenote">I write the list before I turn anything on. After that it is too late to negotiate.</span>

## The rule

Stopping is not a detail of the script. It is the rule. A scope is a list of what is in and what is out: hosts, hours, data that is not touched, and the action that stays forbidden even if it looks small. Credential attacks, databases, and configuration changes are forbidden in that project. Not because I do not know they exist. Because they are not on the list.

## Who writes the list

In my own lab I write it, before I turn anything on. In someone else's program, the program writes it. If I doubt, it is not in. <span class="redact">████</span> <span class="sealed">[SENSITIVE — NOT PUBLISHED]</span>

## What I would rather publish

Publishing the test without that sentence teaches the gesture and hides the limit. I prefer the reverse. The limit fits on a page. The gesture, if it is needed, stays in the repository and in the lab that gets wiped when it is done. I have wanted to tell the gesture. Wanting is not a scope.
