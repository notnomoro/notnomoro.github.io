---
title: "SQLi, en una frase"
summary: "Un dato entra en la consulta como si fuera parte de ella. El reporte dice qué consulta y qué datos quedan fuera de su sitio."
topic: pentest
techniques: ["sqli"]
platform: portswigger
level: medio
minutes: 3
date: 2026-12-05
---

## Qué es

SQL injection es una clase de fallo: un valor que debía ser un dato se mezcla con la consulta. El efecto puede ser leer filas de más, o cambiar el resultado de un acceso.

## Dónde se practica

PortSwigger Academy separa esta clase en laboratorios con una base que no es de nadie. Una máquina retirada de Hack The Box, si el alcance es el de la plataforma, es el mismo estudio. La consulta no se pega aquí.

## Cómo se reporta

Se nombra el parámetro y si el efecto fue lectura o un cambio de acceso. El impacto es qué tabla o qué cuenta quedó al alcance.
