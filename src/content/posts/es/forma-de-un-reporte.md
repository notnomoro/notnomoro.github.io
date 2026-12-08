---
title: "La forma de un reporte"
summary: "Lo que un programa de bug bounty necesita leer antes de hablar de impacto."
topic: bug-bounty
techniques: ["recon"]
platform: bounty
level: intro
order: 2
date: 2026-11-20
---

Un reporte público, en este blog, no lleva la reproducción. Lleva la forma. El informe que sí envío a un programa tiene estas piezas, en este orden.

<span class="sidenote">Si un paso no cambia el resultado, sobra. También sobra aquí.</span>

El título nombra el activo y el efecto, no el truco. Después va el alcance: la URL o el componente que el programa lista, y la frase que dice que no salí de ahí. Luego el impacto en una oración: qué puede hacer alguien que no debería, y a quién afecta.

La reproducción va en el reporte privado, numerada, con el resultado de cada paso y sin adornos. Si un paso no cambia el resultado, sobra. Al final, una nota de qué no probé. Eso evita que el programa imagine un alcance que no recorrí.

Aquí no pego solicitudes, cargas ni cuentas de prueba. Si el hallazgo es mío y el programa lo acepta, la nota pública dice el tipo de fallo y el efecto. El cómo se queda donde lo pidieron.
