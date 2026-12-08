---
title: "La forma de un reporte"
summary: "Lo que un programa de bug bounty necesita leer antes de hablar de impacto."
topic: bug-bounty
techniques: ["recon"]
platform: bounty
level: intro
order: 2
date: 2026-11-20
---

El primer reporte que envié estaba orgulloso del truco y tímido con el daño. Me lo devolvieron sin mala leche: no se entendía qué podía hacer alguien que no debía, ni a quién le pasaba. Desde entonces escribo la forma antes de enamorarme del hallazgo.

<span class="sidenote">Si un paso no cambia el resultado, sobra. También sobra aquí.</span>

## El título

Nombra el activo y el efecto, no el truco. Si el título necesita un guiño para entenderse, todavía no está. Un triaje lee doce de estos antes del café. El mío tiene que aguantar ese cansancio.

## El alcance

La URL o el componente que el programa lista, y una frase que dice que no salí de ahí. Esa frase me protege a mí también. Sin ella, alguien puede imaginar un recorrido que no hice.

## El impacto

Una oración. Qué puede hacer alguien que no debería, y a quién afecta. Si no cabe en una oración, no lo he entendido. Lo estoy narrando.

## La reproducción

Va en el reporte privado, numerada, con el resultado de cada paso y sin adornos. Si un paso no cambia el resultado, sobra. Al final, qué no probé. Eso evita que el programa me atribuya un alcance de más.

## Lo que sí publico

Aquí no pego solicitudes, cargas ni cuentas de prueba. Si el hallazgo es mío y el programa lo acepta, la nota pública dice el tipo de fallo y el efecto. El cómo se queda donde lo pidieron.
