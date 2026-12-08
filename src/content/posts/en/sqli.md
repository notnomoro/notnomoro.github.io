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

## What it is

SQL injection is a class of bug: a value that was supposed to be data gets mixed into the query. The effect can be reading extra rows, or changing the result of an access check.

<span class="sidenote">The value sits down inside the sentence. From there, the sentence is no longer only yours.</span>

## Analogy

You fill in a form and the filing cabinet copies it into the question, not into the answer box. One mark too many and the question changes meaning.

## The diagram

```
person -- value --> form -- query --> filing cabinet
                    (the value sits in the sentence
                     instead of staying a value)
```

## Myth and reality

**Myth.** If the field is a search box, the worst that happens is a strange search.

**Reality.** The effect is measured by what ends up out of place: a row, an account, an access check. The field's name does not decide that.

## The mistake I made

I stayed on the query and did not write which data ended up out of place. The impact sentence was empty. Without that sentence, the report says nothing.

## Where it is practiced

PortSwigger Academy splits this class into labs with a database that belongs to nobody. A retired Hack The Box machine, if the scope is the platform's, is the same study. The query is not pasted here.

## How it is reported

Name the parameter and whether the effect was a read or a change of access. The impact is which table or which account came into reach.

## Question

<details>
<summary>What does the report have to say, if it cannot paste the query?</summary>
<p>Which value got mixed into the sentence, and what ended up out of place: a row, an account, or an access check.</p>
</details>
