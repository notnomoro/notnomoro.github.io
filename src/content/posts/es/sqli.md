---
title: "Una comilla de más"
summary: "Un dato entra en la consulta como si fuera parte de ella. El reporte dice qué datos quedan fuera de su sitio."
topic: pentest
techniques: ["sqli"]
platform: portswigger
level: medio
order: 8
series: en-una-frase
date: 2026-12-05
---

## Qué es

SQL injection es una clase de fallo: un valor que debía ser un dato se mezcla con la consulta. El efecto puede ser leer filas de más, o cambiar el resultado de un acceso.

<span class="sidenote">El dato se sienta en la frase. A partir de ahí, la frase ya no es solo tuya.</span>

## Analogía

Rellenas un formulario y el archivo lo copia dentro de la pregunta, no en el espacio de la respuesta. Una marca de más y la pregunta cambia de sentido.

## El diagrama

```
persona -- dato --> formulario -- consulta --> archivo
                    (el dato se sienta en la frase
                     en vez de quedarse como dato)
```

## Mito y realidad

**Mito.** Si el campo es un buscador, lo peor que pasa es una búsqueda rara.

**Realidad.** El efecto se mide por lo que queda fuera de su sitio: una fila, una cuenta, un acceso. El nombre del campo no lo decide.

## El error que cometí

Me quedé en la consulta y no escribí qué datos quedaron fuera de su sitio. La frase de impacto estaba vacía. Sin esa frase, el reporte no dice nada.

## Dónde se practica

PortSwigger Academy separa esta clase en laboratorios con una base que no es de nadie. Una máquina retirada de Hack The Box, si el alcance es el de la plataforma, es el mismo estudio. La consulta no se pega aquí.

## Cómo se reporta

Se nombra el parámetro y si el efecto fue lectura o un cambio de acceso. El impacto es qué tabla o qué cuenta quedó al alcance.

## Pregunta

<details>
<summary>¿Qué tiene que decir el reporte, si no puede pegar la consulta?</summary>
<p>Qué dato se mezcló con la frase, y qué quedó fuera de su sitio: una fila, una cuenta o un acceso.</p>
</details>
