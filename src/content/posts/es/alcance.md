---
title: "Parar es parte del trabajo"
summary: "Si el objetivo no cumple la condición del alcance, la prueba se detiene."
topic: pentest
techniques: ["auth"]
platform: lab
level: intro
minutes: 3
date: 2026-12-02
---

phpwn está escrito para un red team con alcance cerrado, para un blue team que estudia la misma clase de fallo en un laboratorio, y para un aula. Si el objetivo no cumple la condición vulnerable, se detiene. No sigue "a ver qué más hay".

Esa parada no es un detalle del script. Es la regla. Un alcance es una lista de lo que sí y de lo que no: hosts, horarios, datos que no se tocan, y la acción que queda prohibida aunque parezca pequeña. Fuerza de credenciales, bases de datos y cambios de configuración entran en lo prohibido de ese proyecto.

En un laboratorio propio la lista la escribo yo antes de encender nada. En un programa ajeno, la lista la escribe el programa. Si dudo, no está dentro.

Publicar la prueba sin esa frase enseña el gesto y esconde el límite. Prefiero al revés. El límite cabe en una página. El gesto, si hace falta, se queda en el repositorio y en el laboratorio que se borra al terminar.
