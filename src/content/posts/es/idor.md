---
title: "IDOR, en una frase"
summary: "Cambiar un identificador muestra el objeto de otra persona. El reporte dice qué objeto y qué acción."
topic: bug-bounty
techniques: ["idor"]
platform: bounty
level: intro
minutes: 3
date: 2026-12-05
---

## Qué es

Insecure direct object reference: la aplicación confía en un número o una clave que viaja con la petición, y no comprueba si esa cuenta puede ver ese objeto. El efecto es leer, y a veces cambiar, algo ajeno.

## Dónde se practica

En un programa, solo dentro de las cuentas de prueba que el alcance permite. En un laboratorio, con dos usuarios que tú creaste. No se publica el identificador de nadie.

## Cómo se reporta

Objeto (factura, archivo, perfil), acción (leer o modificar) y que la segunda cuenta no era dueña. Sin la petición cruda.
