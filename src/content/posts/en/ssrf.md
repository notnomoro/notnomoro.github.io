---
title: "The server that ran errands"
summary: "The server requests an address the user chose. The report says which internal network comes into view."
topic: bug-bounty
techniques: ["ssrf"]
platform: portswigger
level: medio
order: 5
series: en-una-frase
date: 2026-12-04
---

## What it is

Server-side request forgery: a function that was supposed to fetch a public resource accepts a destination chosen by the caller. The effect is that the server looks at places the user could not open alone.

<span class="sidenote">The server goes out. You stay at the door. That is the whole story.</span>

## Analogy

You ask a doorman to pick up a package. If he accepts any address, one day the package is in a room you have no key for, and the doorman walks in anyway.

## The diagram

```
visitor -- destination --> server -- errand --> a place the visitor cannot open
                           (the server goes where it is told)
```

## Myth and reality

**Myth.** If the function is called "import" or "preview", the destination can only be public.

**Reality.** The function's name does not choose the destination. The caller does, if nobody stops them.

## The mistake I made

In a lab I followed a destination that was not on the list, "just to see". I stopped. The note from that day is about stopping, not about the destination.

## Where it is practiced

PortSwigger labs on this class teach you to tell an internal destination from a public one. Hack The Box, once a machine is retired, is the same idea inside a closed scope. The address and the request do not go here.

## How it is reported

Name the function (import, preview, webhook) and what kind of destination it accepted. The impact is the network or the service that came into reach, not the trick.

## Question

<details>
<summary>Who runs the errand, you or the server?</summary>
<p>The server. That is why a destination you could not open can still come into view.</p>
</details>
