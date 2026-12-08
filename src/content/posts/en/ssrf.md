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

I followed a destination that was not on my list, "just to see." Two minutes later I knew I had gone too far. I stopped. That day's note is not about the destination. It is about why I should not have kept going.

## What it is

Server-side request forgery: a feature that was supposed to fetch a public resource accepts a destination chosen by the caller. The server looks at places that person could not open alone.

<span class="sidenote">The server goes out. You stay at the door. That is the whole story.</span>

## Analogy

You ask a doorman to pick up a package. If he accepts any address, one day the package is in a room you have no key to, and he walks in anyway. You did not force the door. You sent someone who already has the building keys.

## The diagram

```diagram
visitor -- destination --> server -- errand --> a place the visitor cannot open
                           (the server goes where it is told)
```

## Myth and reality

**Myth.** If the feature is called "import" or "preview," the destination can only be public.

**Reality.** The feature's name does not choose the destination. The caller does, if nobody stops them.

## The mistake I made

Curiosity dressed up as rigor. "Just to see" is not a scope. By the time I doubted, I had already looked too far. Stopping was the useful part of the day. The rest does not deserve a page.

## Where to practice

PortSwigger's labs for this class teach you to tell an internal destination from a public one, on a target that gets wiped. Hack The Box, with a retired machine and the platform's scope, is the same idea. The address and the request do not go here.

## How to report it

Name the feature (import, preview, webhook) and what kind of destination it accepted. The impact is the network or service that came into view, not the trick.

## Question

<details>
<summary>Who runs the errand, you or the server?</summary>
<p>The server. That is why a destination you could not open can still come into view.</p>
</details>
