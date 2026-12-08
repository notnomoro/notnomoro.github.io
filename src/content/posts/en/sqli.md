---
title: "SQLi, in one sentence"
summary: "A value joins the query as if it were part of it. The report says which query and which data left its place."
topic: pentest
techniques: ["sqli"]
platform: portswigger
level: medio
minutes: 3
date: 2026-12-05
---

## What it is

SQL injection is a class of bug: a value that should have been data is mixed into the query. The effect can be reading extra rows, or changing the result of a login.

## Where to practice

PortSwigger Academy splits this class into labs with a database that belongs to no one. A retired Hack The Box machine, inside the platform's scope, is the same study. The query is not pasted here.

## How it is reported

Name the parameter and whether the effect was a read or a change of access. Impact is which table or which account came into reach.
