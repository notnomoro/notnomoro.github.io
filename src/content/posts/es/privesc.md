---
title: "El becario con llaves de director"
summary: "Una cuenta baja alcanza una acción de una cuenta alta. El reporte nombra las dos."
topic: pentest
techniques: ["privesc"]
platform: htb
level: medio
order: 12
series: en-una-frase
date: 2026-12-07
---

Escribí el usuario de llegada y me pareció suficiente. «Terminé como admin.» Suena a cierre. No lo es. Sin el usuario de partida, la frase no dice desde dónde se saltó. La reescribí antes de cerrar la máquina, un poco molesto conmigo, porque el dato ya lo tenía y lo había dejado fuera por flojera.

## Qué es

La escalada de privilegios es el salto. Lo que empezó como un usuario limitado termina pudiendo hacer lo que solo debía un administrador, en la máquina o en la aplicación.

<span class="sidenote">Un salto con un solo nombre no es un salto. Hacen falta el de salida y el de llegada.</span>

## Analogía

El becario abre el despacho del director porque el llavero no pregunta el cargo. La puerta no está rota. La pregunta que faltaba es «¿esta llave es de quién?». El becario no se volvió director. Se volvió alguien con una llave que no le correspondía.

## El diagrama

```diagram
becario -- llave de director --> puerta del despacho
          (la cerradura no preguntó el cargo)
```

## Mito y realidad

**Mito.** Si ya estás dentro, el salto es un detalle.

**Realidad.** Dentro y con las llaves de otro son dos sitios distintos. El reporte nombra los dos, o no nombra el salto.

## El error que cometí

Quise la frase corta y me comí el origen. Un salto contado solo por el final parece un poder, no un fallo. Con los dos nombres vuelve a ser un fallo: alguien bajo alcanzó una acción alta, y el control que debía impedirlo no estaba.

## Bitácora

Esta semana en HTB la nota cabe en tres nombres: de dónde, a dónde, y el control que faltaba. El camino se quedó en el cuaderno privado.

## Dónde se practica

Las máquinas retiradas de Hack The Box están hechas para ese salto, dentro de la plataforma. Fuera de un laboratorio, ese salto no se intenta. Esta página no describe el camino.

## Cómo se anota

Usuario de partida, usuario de llegada, y qué control faltaba, en una frase. Si la frase necesita un comando para entenderse, se queda en el cuaderno privado.

## Pregunta

<details>
<summary>¿Qué dos nombres tiene que llevar la frase?</summary>
<p>El usuario de partida y el de llegada. Un salto con un solo nombre no dice desde dónde se saltó.</p>
</details>
