---
title: "The shape of a report"
summary: "What a bug bounty program needs to read before anyone talks about impact."
topic: bug-bounty
techniques: ["recon"]
platform: bounty
level: intro
order: 2
date: 2026-11-20
---

A public note on this blog does not carry the reproduction. It carries the shape. The report I actually send has these parts, in this order.

<span class="sidenote">If a step does not change the result, it is gone. It is gone here too.</span>

The title names the asset and the effect, not the trick. Next is scope: the URL or component the program lists, and a sentence that says I did not leave it. Then impact in one sentence: what someone who should not be able to do it can do, and who it affects.

Reproduction stays in the private report, numbered, with the result of each step and no decoration. If a step does not change the result, it is gone. At the end, a note on what I did not test. That stops the program from imagining a scope I never walked.

I do not paste requests, payloads, or test accounts here. If the finding is mine and the program accepts it, the public note says the class of bug and the effect. The how stays where they asked for it.
