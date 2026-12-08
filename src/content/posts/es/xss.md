---
title: "XSS, en una frase"
summary: "La página trata un texto como si fuera parte de ella. El reporte nombra dónde se refleja y a quién alcanza."
topic: bug-bounty
techniques: ["xss"]
platform: portswigger
level: intro
minutes: 3
date: 2026-12-04
---

## Qué es

Cross-site scripting es una clase de fallo: un dato que debía mostrarse se interpreta como código de la página. El efecto habitual es que el navegador de otra persona hace algo que el sitio no pidió.

## Dónde se practica

PortSwigger Academy tiene laboratorios de esta clase, con permiso y un objetivo que se borra. Ahí se aprende a reconocer el reflejo. Esta nota no trae la cadena.

## Cómo se reporta

El título dice si es reflejado, almacenado o de DOM, y en qué campo. El impacto dice qué sesión o qué acción queda al alcance. Los pasos van en el reporte privado del programa, no aquí.
