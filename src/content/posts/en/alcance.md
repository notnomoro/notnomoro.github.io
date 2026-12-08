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

phpwn is written for a red team with a closed scope, for a blue team studying the same class of bug in a lab, and for a classroom. If the target does not meet the vulnerable condition, it stops. It does not continue "to see what else is there".

<span class="sidenote">I write the list before I turn anything on. After that it is too late to negotiate.</span>

That stop is not a script detail. It is the rule. A scope is a list of what is in and what is out: hosts, hours, data that is not touched, and the action that stays forbidden even if it looks small. Credential stuffing, databases, and configuration changes are on the forbidden side of that project.

In a lab of my own I write the list before I turn anything on. In someone else's program, the program writes the list. If I am unsure, it is out.

Publishing the test without that sentence teaches the gesture and hides the limit. I prefer the reverse. The limit fits on one page. The gesture, if it is needed, stays in the repository and in the lab that is deleted when it is done.
