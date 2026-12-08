---
title: "El texto que se creyó página"
summary: "La página trata un texto como si fuera parte de ella. El reporte nombra dónde se refleja y a quién alcanza."
topic: bug-bounty
techniques: ["xss"]
platform: portswigger
level: intro
order: 6
series: en-una-frase
date: 2026-12-04
---

## Qué es

Cross-site scripting es una clase de fallo: un dato que debía mostrarse se interpreta como código de la página. El efecto habitual es que el navegador de otra persona hace algo que el sitio no pidió.

<span class="sidenote">No es que el texto sea listo. Es que la página se lo creyó.</span>

## Analogía

Dejas una nota en un tablón. El tablón, en vez de enseñarla como nota, la lee en voz alta como si fuera un aviso del propio tablón. Quien pasa por delante obedece el aviso.

## El diagrama

```
autor -- texto --> página -- pinta --> lector
                   (la página cree que el texto es parte de ella)
```

## Mito y realidad

**Mito.** Si solo lo ve quien lo escribió, no hay a quién alcanzar.

**Realidad.** El impacto es el público: quién más lo ve, y qué sesión o qué acción queda al alcance. Sin público, es un ensayo.

## El error que cometí

Describí la clase y olvidé quién más podía verlo. Un impacto sin audiencia es un rumor. El reporte me lo devolvió con esa pregunta.

## Dónde se practica

PortSwigger Academy tiene laboratorios de esta clase, con permiso y un objetivo que se borra. Ahí se aprende a reconocer el reflejo. Esta nota no trae la cadena.

## Cómo se reporta

El título dice si es reflejado, almacenado o de DOM, y en qué campo. El impacto dice qué sesión o qué acción queda al alcance. Los pasos van en el reporte privado del programa, no aquí.

## Pregunta

<details>
<summary>¿A quién tiene que nombrar el impacto?</summary>
<p>A quien más ve el texto, y a qué sesión o qué acción le queda al alcance. Sin esa persona, no hay impacto: hay un ensayo.</p>
</details>
