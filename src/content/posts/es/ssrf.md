---
title: "El servidor que hacía recados"
summary: "El servidor pide una dirección que eligió el usuario. El reporte dice qué red interna queda a la vista."
topic: bug-bounty
techniques: ["ssrf"]
platform: portswigger
level: medio
order: 5
series: en-una-frase
date: 2026-12-04
---

Seguí un destino que no estaba en mi lista, «solo para ver». A los dos minutos ya sabía que me había pasado. Paré. La nota de ese día no habla del destino. Habla de por qué no debí seguir.

## Qué es

Server-side request forgery: una función que debía traer un recurso público acepta un destino elegido por quien llama. El servidor mira sitios que esa persona no podría abrir sola.

<span class="sidenote">El servidor sale. Tú te quedas en la puerta. Esa es toda la historia.</span>

## Analogía

Le pides a un conserje que recoja un paquete. Si acepta cualquier dirección, un día el paquete está en un cuarto al que tú no tienes llave, y el conserje entra igual. Tú no forzaste la puerta. Mandaste a alguien que sí tiene las llaves del edificio.

## El diagrama

```diagram
visitante -- destino --> servidor -- recado --> sitio que el visitante no abre
                         (el servidor sale a donde le dicen)
```

## Mito y realidad

**Mito.** Si la función se llama «importar» o «previsualizar», el destino solo puede ser público.

**Realidad.** El nombre de la función no elige el destino. Lo elige quien llama, si nadie lo frena.

## El error que cometí

La curiosidad se disfrazó de rigor. «Solo para ver» no es un alcance. Cuando dudé, ya había mirado de más. Parar fue la parte útil del día. El resto no merece una página.

## Dónde se practica

Los laboratorios de PortSwigger sobre esta clase enseñan a distinguir un destino interno de uno público, dentro de un objetivo que se borra. Hack The Box, con la máquina retirada y el alcance de la plataforma, sirve para la misma idea. Aquí no va la dirección ni la petición.

## Cómo se reporta

Se nombra la función (importar, previsualizar, webhook) y qué clase de destino aceptó. El impacto es la red o el servicio que quedó al alcance, no el truco.

## Pregunta

<details>
<summary>¿Quién hace el recado, tú o el servidor?</summary>
<p>El servidor. Por eso un destino que tú no podrías abrir puede quedar a la vista igual.</p>
</details>
