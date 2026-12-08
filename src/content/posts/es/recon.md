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

Empecé a cambiar algo porque el primer servicio que contestó me pareció el importante. No lo era. Perdí un rato y, peor, la nota de ese día trata de lo que tenía que haber mirado antes de mover un dedo. El mapa aburrido me habría ahorrado la prisa.

## Qué es

El reconocimiento es la lista de lo que el objetivo admite mostrar: nombres, servicios que contestan, páginas públicas. Todavía no es una prueba contra un fallo. Es el mapa.

<span class="sidenote">Anotar «responde» no es probar un fallo. Es dejar de adivinar.</span>

## Analogía

Antes de mover un mueble, miras la habitación: la puerta, la ventana, lo que ya está a la vista. Mover algo antes del mapa es cómo se rompe un jarrón que no era el objetivo. El jarrón no estaba en el alcance. Yo sí estaba impaciente.

## El diagrama

```diagram
yo -- miro --> lo que responde
yo -- no toco --> lo que cambiaría el objetivo
     (el mapa va primero)
```

## Mito y realidad

**Mito.** El reconocimiento es la parte aburrida, y se salta.

**Realidad.** Sin el mapa, la hipótesis de después no tiene de dónde salir. La nota corta dice qué contestó y qué ignoré. Ignorar también es un dato.

## El error que cometí

Confundí el primer ruido con la señal. El servicio que habló primero solo estaba cerca de la puerta. El que importaba contestó después, más callado. Lo anoté y seguí mirando. No lo toqué hasta tener la frase.

## Bitácora

Esta semana en HTB pasó exactamente eso. La bandera se quedó en la plataforma. La nota se quedó con el orden: primero el mapa, luego la hipótesis.

## Dónde se practica

En Hack The Box y TryHackMe el mapa es parte del laboratorio. Fuera de ahí, solo sobre lo que el alcance llama explícitamente. Anotar «responde» no es lo mismo que probar un fallo.

## Cómo se anota

Identidad, qué contestó, qué hipótesis salió de eso. La nota de [cómo archivo un laboratorio](/blog/notas-de-laboratorio/) es el formato. Sin banderas y sin cadenas.

## Pregunta

<details>
<summary>¿Qué diferencia hay entre anotar «responde» y probar un fallo?</summary>
<p>La primera es el mapa. La segunda cambia el objetivo. Si el alcance no nombra esa prueba, no se hace.</p>
</details>
