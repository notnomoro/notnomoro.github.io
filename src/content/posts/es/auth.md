---
title: "La sesión que quedó abierta"
summary: "Quién entra, y qué puede hacer después de entrar. El reporte separa las dos preguntas."
topic: pentest
techniques: ["auth"]
platform: tryhackme
level: intro
order: 9
series: en-una-frase
date: 2026-12-06
---

Junté dos ideas en una frase porque en mi cabeza eran la misma escena: alguien entra, y luego puede hacer de más. El programa me preguntó dos veces. A la segunda entendí que no era una escena. Eran dos fallos, y yo los había mezclado para ahorrarme una línea.

## Qué es

Un fallo de autenticación confunde la identidad: entra quien no debía, o una sesión sigue viva cuando ya no. Un fallo de autorización es el siguiente paso: la identidad es correcta y aun así alcanza una acción de otro rol.

<span class="sidenote">Dos preguntas. Si las juntas en una frase, el programa te las separa.</span>

## Analogía

La puerta se abre con un nombre. Al rato, la puerta sigue abierta y entra quien pasaba. No hace falta forzar nada. Nadie la cerró al salir, y el edificio confía en que quien está dentro ya demostró quién es.

## El diagrama

```diagram
persona -- nombre --> puerta
sesión -- sigue abierta --> quien pasa después
          (nadie giró la llave al salir)
```

## Mito y realidad

**Mito.** Si la cuenta es de prueba, da igual dejar la sesión abierta.

**Realidad.** La sesión abierta es el fallo, aunque la cuenta sea de mentira. El reporte dice qué cuenta y qué acción de más. No dice la contraseña.

## El error que cometí

Quise sonar fluido. «El usuario entró y pudo hacer X» cabe en una oración y miente un poco, porque esconde si el problema fue la puerta o lo que había detrás. Las separé. El texto quedó más feo y más cierto.

## Dónde se practica

TryHackMe y los laboratorios de PortSwigger sobre acceso tienen cuentas de mentira. [Parar es parte del trabajo](/blog/alcance/) dice el límite: si la condición del alcance no está, no se sigue.

## Cómo se reporta

Se dice qué cuenta de prueba y qué acción de más. No se publican contraseñas, ni aunque sean del laboratorio.

## Pregunta

<details>
<summary>¿Qué dos preguntas no caben en la misma frase?</summary>
<p>Quién entró, y qué pudo hacer después de entrar. La identidad y la acción son dos fallos distintos.</p>
</details>
