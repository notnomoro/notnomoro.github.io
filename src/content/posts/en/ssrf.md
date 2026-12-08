---
title: "SSRF, in one sentence"
summary: "The server fetches an address the user chose. The report says which internal network becomes visible."
topic: bug-bounty
techniques: ["ssrf"]
platform: portswigger
level: medio
minutes: 3
date: 2026-12-04
---

## What it is

Server-side request forgery: a feature that should fetch a public resource accepts a destination chosen by the caller. The effect is that the server looks at places the user could not open alone.

## Where to practice

PortSwigger labs for this class teach the difference between an internal destination and a public one. A retired Hack The Box machine is the same idea inside a closed scope. The address and the request do not belong here.

## How it is reported

Name the feature (import, preview, webhook) and what class of destination it accepted. Impact is the network or service that came into reach, not the trick.
