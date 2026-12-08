---
title: "Parar es parte del trabajo"
summary: "Si el objetivo no cumple la condición del alcance, la prueba se detiene."
topic: pentest
techniques: ["auth"]
platform: lab
level: intro
order: 4
date: 2026-12-02
---

phpwn está escrito para un red team con alcance cerrado, para un blue team que estudia la misma clase de fallo en un laboratorio, y para un aula. Si el objetivo no cumple la condición vulnerable, se detiene. No sigue «a ver qué más hay». Esa frase me costó ponerla, porque la curiosidad siempre tiene un argumento.

<span class="sidenote">La lista la escribo antes de encender nada. Después ya es tarde para negociar.</span>

## La regla

Parar no es un detalle del script. Es la regla. Un alcance es una lista de lo que sí y de lo que no: hosts, horarios, datos que no se tocan, y la acción que queda prohibida aunque parezca pequeña. Fuerza de credenciales, bases de datos y cambios de configuración entran en lo prohibido de ese proyecto. No porque no sepa que existen. Porque no están en la lista.

## Quién escribe la lista

En un laboratorio propio la escribo yo, antes de encender nada. En un programa ajeno, la escribe el programa. Si dudo, no está dentro. <span class="redact">████</span> <span class="sealed">[DATO SENSIBLE — NO SE PUBLICA]</span>

## Qué prefiero publicar

Publicar la prueba sin esa frase enseña el gesto y esconde el límite. Prefiero al revés. El límite cabe en una página. El gesto, si hace falta, se queda en el repositorio y en el laboratorio que se borra al terminar. He tenido ganas de contar el gesto. Las ganas no son un alcance.
