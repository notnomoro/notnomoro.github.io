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

Cerré el borrador creyendo que el título ya decía el fallo. El programa me lo devolvió con una sola pregunta, escrita al margen: quién más lo ve. Me dio vergüenza lo obvia que era. La reescribí antes de volver a enviarlo.

## Qué es

Cross-site scripting es una clase, no un truco. Un dato que debía mostrarse se interpreta como parte de la página. El navegador de otra persona hace entonces algo que el sitio no pidió.

<span class="sidenote">El texto no es listo. La página se lo creyó.</span>

## Analogía

Dejas una nota en un tablón. El tablón, en vez de enseñarla como nota, la lee en voz alta como si fuera un aviso propio. Quien pasa por delante obedece el aviso. La nota no mandaba. El tablón sí.

## El diagrama

```diagram
autor -- texto --> página -- pinta --> lector
                   (la página cree que el texto es parte de ella)
```

## Mito y realidad

**Mito.** Si solo lo ve quien lo escribió, no hay a quién alcanzar.

**Realidad.** El impacto es el público. Quién más lo ve, y qué sesión o qué acción queda al alcance. Sin público, es un ensayo que hice yo solo.

## El error que cometí

Describí la clase y me olvidé de la audiencia. Sonaba técnico y no decía nada. Un impacto sin persona es un rumor. El reporte me lo marcó, y tenía razón.

## Dónde se practica

PortSwigger Academy tiene laboratorios de esta clase, con permiso y un objetivo que se borra. Ahí se aprende a reconocer el reflejo. Esta nota no trae la cadena. Si la necesitas, está en el laboratorio, no aquí.

## Cómo se reporta

El título dice si es reflejado, almacenado o de DOM, y en qué campo. El impacto dice qué sesión o qué acción queda al alcance. Los pasos van en el reporte privado del programa.

## Pregunta

<details>
<summary>¿A quién tiene que nombrar el impacto?</summary>
<p>A quien más ve el texto, y a qué sesión o qué acción le queda al alcance. Sin esa persona, no hay impacto: hay un ensayo.</p>
</details>
