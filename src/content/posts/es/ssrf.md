---
title: "SSRF, en una frase"
summary: "El servidor pide una dirección que eligió el usuario. El reporte dice qué red interna queda a la vista."
topic: bug-bounty
techniques: ["ssrf"]
platform: portswigger
level: medio
minutes: 3
date: 2026-12-04
---

## Qué es

Server-side request forgery: una función que debía traer un recurso público acepta un destino elegido por quien llama. El efecto es que el servidor mira sitios que el usuario no podría abrir solo.

## Dónde se practica

Los laboratorios de PortSwigger sobre esta clase enseñan a distinguir un destino interno de uno público. Hack The Box, cuando la máquina ya está retirada, sirve para ver la misma idea dentro de un alcance cerrado. Aquí no va la dirección ni la petición.

## Cómo se reporta

Se nombra la función (importar, previsualizar, webhook) y qué clase de destino aceptó. El impacto es la red o el servicio que quedó al alcance, no el truco.
