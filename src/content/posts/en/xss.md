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

I closed the draft thinking the title already said the bug. The program sent it back with one question in the margin: who else sees it. I was embarrassed by how obvious it was. I rewrote it before sending it again.

## What it is

Cross-site scripting is a class, not a trick. Data that was supposed to be shown is treated as part of the page. Someone else's browser then does something the site did not ask for.

<span class="sidenote">The text is not clever. The page believed it.</span>

## Analogy

You leave a note on a board. Instead of showing it as a note, the board reads it aloud as if it were its own notice. People walking by obey the notice. The note was not in charge. The board was.

## The diagram

```diagram
author -- text --> page -- paints --> reader
                   (the page thinks the text is part of itself)
```

## Myth and reality

**Myth.** If only the person who wrote it can see it, there is no one to reach.

**Reality.** Impact is the audience. Who else sees it, and which session or action comes within reach. Without an audience, it is a rehearsal I did alone.

## The mistake I made

I described the class and forgot the audience. It sounded technical and said nothing. Impact without a person is a rumor. The report marked it, and it was right.

## Where to practice

PortSwigger Academy has labs for this class, with permission and a target that gets wiped. That is where you learn to recognize the reflection. This note does not carry the chain. If you need it, it lives in the lab, not here.

## How to report it

The title says whether it is reflected, stored, or DOM, and in which field. The impact says which session or action comes within reach. The steps stay in the program's private report.

## Question

<details>
<summary>Who does the impact have to name?</summary>
<p>Whoever else sees the text, and which session or action comes within their reach. Without that person, there is no impact. There is a rehearsal.</p>
</details>
