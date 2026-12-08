---
title: "The text that thought it was the page"
summary: "The page treats text as if it were part of itself. The report names where it shows up and who it reaches."
topic: bug-bounty
techniques: ["xss"]
platform: portswigger
level: intro
order: 6
series: en-una-frase
date: 2026-12-04
---

## What it is

Cross-site scripting is a class of bug: data that was supposed to be shown is interpreted as code of the page. The usual effect is that someone else's browser does something the site did not ask for.

<span class="sidenote">The text is not clever. The page believed it.</span>

## Analogy

You leave a note on a board. Instead of showing it as a note, the board reads it aloud as if it were an announcement of its own. Whoever walks past obeys the announcement.

## The diagram

```
author -- text --> page -- paints --> reader
                   (the page believes the text is part of itself)
```

## Myth and reality

**Myth.** If only the person who wrote it can see it, there is nobody to reach.

**Reality.** The impact is the audience: who else sees it, and which session or which action comes into reach. Without an audience, it is a rehearsal.

## The mistake I made

I described the class and forgot who else could see it. An impact without an audience is a rumor. The report came back with that question.

## Where it is practiced

PortSwigger Academy has labs of this class, with permission and a target that gets wiped. That is where you learn to recognize the reflection. This note does not carry the chain.

## How it is reported

The title says whether it is reflected, stored, or DOM, and in which field. The impact says which session or which action comes into reach. The steps go in the program's private report, not here.

## Question

<details>
<summary>Who does the impact have to name?</summary>
<p>Whoever else sees the text, and which session or action comes into their reach. Without that person, there is no impact: there is a rehearsal.</p>
</details>
