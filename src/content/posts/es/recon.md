---
title: "Mirar antes de tocar"
summary: "Mirar qué responde, antes de tocar nada que cambie el objetivo."
topic: hackthebox
techniques: ["recon"]
platform: htb
level: intro
order: 10
series: en-una-frase
date: 2026-12-06
---

## Qué es

El reconocimiento es la lista de lo que el objetivo admite mostrar: nombres, servicios que contestan, páginas públicas. No es todavía una prueba contra un fallo. Es el mapa.

<span class="sidenote">Anotar «responde» no es probar un fallo. Es dejar de adivinar.</span>

## Analogía

Antes de mover un mueble, miras la habitación: la puerta, la ventana, lo que ya está a la vista. Mover algo antes del mapa es cómo se rompe un jarrón que no era el objetivo.

## El diagrama

```
yo -- miro --> lo que responde
yo -- no toco --> lo que cambiaría el objetivo
     (el mapa va primero)
```

## Mito y realidad

**Mito.** El reconocimiento es la parte aburrida, y se salta.

**Realidad.** Sin el mapa, la hipótesis de después no tiene de dónde salir. La nota corta dice qué contestó y qué ignoré.

## El error que cometí

Empecé a cambiar algo antes de terminar el mapa. La nota de ese día es, sobre todo, lo que tenía que haber mirado primero.

## Bitácora

Esta semana en HTB el servicio que contestó primero no era el que importaba. Lo anoté y seguí mirando. La bandera se quedó en la plataforma.

## Dónde se practica

En Hack The Box y TryHackMe el mapa es parte del laboratorio. Fuera de ahí, solo sobre lo que el alcance llama explícitamente. Anotar «responde» no es lo mismo que probar un fallo.

## Cómo se anota

Identidad, qué contestó, qué hipótesis salió de eso. La nota de [cómo archivo un laboratorio](/blog/notas-de-laboratorio/) es el formato. Sin banderas y sin cadenas.

## Pregunta

<details>
<summary>¿Qué diferencia hay entre anotar «responde» y probar un fallo?</summary>
<p>La primera es el mapa. La segunda cambia el objetivo. Si el alcance no nombra esa prueba, no se hace.</p>
</details>
