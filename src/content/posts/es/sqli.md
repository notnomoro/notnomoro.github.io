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

Me quedé mirando la consulta como si el fallo viviera ahí. No vivía ahí. Vivía en lo que esa frase dejaba ver de más. Tardé un rato en escribirlo, porque la consulta se siente como la parte interesante y el impacto se siente como un trámite. Al revés.

## Qué es

SQL injection es una clase de fallo. Un valor que debía ser un dato se mezcla con la consulta. El efecto puede ser leer filas de más, o cambiar el resultado de un acceso.

<span class="sidenote">El dato se sienta en la frase. A partir de ahí, la frase ya no es solo tuya.</span>

## Analogía

Rellenas un formulario y el archivo lo copia dentro de la pregunta, no en el espacio de la respuesta. Una marca de más y la pregunta cambia de sentido. El archivo no se volvió malvado. Se volvió crédulo.

## El diagrama

```diagram
persona -- dato --> formulario -- consulta --> archivo
                    (el dato se sienta en la frase
                     en vez de quedarse como dato)
```

## Mito y realidad

**Mito.** Si el campo es un buscador, lo peor que pasa es una búsqueda rara.

**Realidad.** El efecto se mide por lo que queda fuera de su sitio: una fila, una cuenta, un acceso. El nombre del campo no lo decide.

## El error que cometí

Entregué una nota que explicaba la mezcla y callaba el daño. La frase de impacto estaba vacía. Sin esa frase, el reporte no dice nada que un triaje pueda usar. Me lo leí al día siguiente y parecía un apunte de clase.

## Dónde se practica

PortSwigger Academy separa esta clase en laboratorios con una base que no es de nadie. Una máquina retirada de Hack The Box, si el alcance es el de la plataforma, sirve para estudiar la misma idea. La consulta no se pega aquí.

## Cómo se reporta

Se nombra el parámetro y si el efecto fue lectura o un cambio de acceso. El impacto es qué tabla o qué cuenta quedó al alcance. El cómo se queda en el reporte privado.

## Pregunta

<details>
<summary>¿Qué tiene que decir el reporte, si no puede pegar la consulta?</summary>
<p>Qué dato se mezcló con la frase, y qué quedó fuera de su sitio: una fila, una cuenta o un acceso.</p>
</details>
