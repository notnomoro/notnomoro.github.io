---
title: "Lo que no cabe en el navegador"
summary: "Lo que puede quedarse en la máquina, se queda. Lo demás se pide."
topic: privacy
techniques: ["privacy"]
platform: lab
level: intro
order: 11
series: en-una-frase
date: 2026-12-07
---

Casi añado un contador «solo para mí». Me justificaba con que era pequeño y con que yo era el único que lo iba a mirar. Seguía siendo un dato que salía de la máquina sin que nadie lo pidiera. Lo quité antes de tener que escribir una nota explicándolo. Esta es esa nota, por si me vuelve la tentación.

## Qué es

Una herramienta privacy-first funciona sin una copia remota de lo que haces. Cuenta, analítica y servidor son excepciones, y cada una se justifica en voz alta. Si no puedes justificarla en una frase, no entra.

<span class="sidenote">Si la función cabe aquí, una copia fuera sobra. Aunque sea «solo para mí».</span>

## Analogía

Un cuaderno que vive en el cajón no necesita un doble en casa de otra persona para recordar en qué página te quedaste. El doble no mejora la página. La hace viajar. Y una vez que viaja, ya no decides solo quién la lee.

## El diagrama

```diagram
herramienta -- interruptor --> este equipo
herramienta -- no copia --> un servidor
              (sale solo si tú lo pides)
```

## Mito y realidad

**Mito.** Un contador pequeño no cuenta como copia.

**Realidad.** Si viaja solo y tú no lo pediste, es una copia. El tamaño no la convierte en local. «Pequeño» es cómo uno se miente.

## El error que cometí

Disfracé la curiosidad de producto. Quería saber si alguien usaba el interruptor. Esa gana es mía, no de la herramienta. Si quiero saberlo, lo miro en mi máquina. El visitante no me debe un evento.

## Dónde se mira

[El navegador no es un cuaderno](/blog/navegador/) es el caso de Plano: interruptores locales, sin eventos de uso. La misma pregunta sirve para un lector de clase o para unas notas de laboratorio.

## Cómo se comprueba

¿Hay una petición que no pedí? ¿Hay un identificador que viaja solo? Si la respuesta es sí y la función podía vivir en local, sobra.

## Pregunta

<details>
<summary>¿Cuándo puede salir un dato de la máquina?</summary>
<p>Cuando tú lo pides, y la función no podía vivir en local. El resto es una copia que no pediste.</p>
</details>
