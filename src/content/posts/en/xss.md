---
title: "XSS, in one sentence"
summary: "The page treats text as part of itself. The report names where it is reflected and who it reaches."
topic: bug-bounty
techniques: ["xss"]
platform: portswigger
level: intro
minutes: 3
date: 2026-12-04
---

## What it is

Cross-site scripting is a class of bug: data that should have been shown is interpreted as page code. The usual effect is that someone else's browser does something the site did not ask for.

## Where to practice

PortSwigger Academy has labs for this class, with permission and a target that is thrown away. That is where the reflection is learned. This note does not carry the string.

## How it is reported

The title says whether it is reflected, stored, or DOM, and in which field. Impact says which session or action is in reach. The steps stay in the program's private report, not here.
