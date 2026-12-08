---
title: "El número que no era tuyo"
summary: "Cambiar un identificador muestra el objeto de otra persona. El reporte dice qué objeto y qué acción."
topic: bug-bounty
techniques: ["idor"]
platform: bounty
level: intro
order: 7
series: en-una-frase
date: 2026-12-05
---

Tenía dos cuentas que yo mismo había creado. La segunda vio el objeto de la primera. En el cuaderno escribí el tipo de objeto y me fui a dormir contento. A la mañana siguiente el texto parecía la descripción de una función, no de un fallo. Faltaba la frase tonta: la segunda cuenta no era la dueña.

## Qué es

Insecure direct object reference: la aplicación confía en un número o una clave que viaja con la petición, y no comprueba si esa cuenta puede ver ese objeto. El efecto es leer, y a veces cambiar, algo ajeno.

<span class="sidenote">El número no es el secreto. El secreto es que nadie preguntó de quién era.</span>

## Analogía

Un guardarropa te da cualquier abrigo si le enseñas cualquier ficha. La ficha existe. El abrigo existe. Lo que falta es mirar el nombre que va con la ficha. El sistema no está roto por fuera. Está educado de más.

## El diagrama

```diagram
cuenta A -- ficha --> guardarropa -- abrigo --> cuenta A
cuenta B -- la misma ficha --> guardarropa -- el mismo abrigo --> cuenta B
                               (nadie mira el nombre)
```

## Mito y realidad

**Mito.** Si el número es largo, ya está protegido.

**Realidad.** La longitud no dice de quién es el objeto. Lo dice la comprobación, y o está o no está.

## El error que cometí

Me enamoré del identificador y olvidé a las personas. Sin la segunda cuenta, y sin decir que no era dueña, el párrafo no prueba nada. Lo reescribí en tres líneas. Esas tres líneas eran el reporte.

## Dónde se practica

En un programa, solo dentro de las cuentas de prueba que el alcance permite. En un laboratorio, con dos usuarios que tú creaste. No se publica el identificador de nadie.

## Cómo se reporta

Objeto (factura, archivo, perfil), acción (leer o modificar) y que la segunda cuenta no era dueña. Sin la petición cruda.

## Pregunta

<details>
<summary>Si el guardarropa entrega cualquier abrigo a cualquier ficha, ¿qué falló?</summary>
<p>La comprobación del nombre. La ficha puede ser válida y aun así no ser tuya.

<!--
L
a
s
_
p
r
i
m
e
r
a
s
_
l
e
t
r
a
s
trozo-12: o
--></p>
</details>
