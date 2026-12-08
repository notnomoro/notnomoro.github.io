---
title: "One quote too many"
summary: "A value enters the query as if it were part of it. The report says which data ends up out of place."
topic: pentest
techniques: ["sqli"]
platform: portswigger
level: medio
order: 8
series: en-una-frase
date: 2026-12-05
---

I stared at the query as if the bug lived there. It did not. It lived in what that sentence revealed beyond itself. It took me a while to write that down, because the query feels like the interesting part and the impact feels like paperwork. It is the other way around.

## What it is

SQL injection is a class of bug. A value that was supposed to be data gets mixed into the query. The effect can be reading extra rows, or changing the result of an access check.

<span class="sidenote">The data sits down inside the sentence. From then on, the sentence is not only yours.</span>

## Analogy

You fill in a form and the file copies your answer into the question, not into the answer box. One extra mark and the question changes meaning. The file did not turn mean. It turned gullible.

## The diagram

```diagram
person -- value --> form -- query --> file
                    (the value sits in the sentence
                     instead of staying data)
```

## Myth and reality

**Myth.** If the field is a search box, the worst that happens is a weird search.

**Reality.** The effect is measured by what ends up out of place: a row, an account, an access check. The field's name does not decide it.

## The mistake I made

I handed in a note that explained the mix and stayed quiet about the harm. The impact sentence was empty. Without that sentence, triage has nothing to use. I reread it the next day and it looked like class notes.

## Where to practice

PortSwigger Academy splits this class into labs with a database that belongs to no one. A retired Hack The Box machine, if the scope is the platform's, is the same study. The query is not pasted here.

## How to report it

Name the parameter, and whether the effect was a read or a change in access. The impact is which table or account came within reach. The how stays in the private report.

## Question

<details>
<summary>What does the report have to say, if it cannot paste the query?</summary>
<p>Which value got mixed into the sentence, and what ended up out of place: a row, an account, or an access check.</p>
</details>
