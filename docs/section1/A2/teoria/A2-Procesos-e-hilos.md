---
title: "A2 - Procesos e hilos"
description: "Procesos, hilos, planificación, cambio de contexto y Hyper-Threading/SMT en relación con el procesador"
summary: "Cómo el sistema operativo organiza la ejecución de programas sobre los núcleos de la CPU"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2025-10-01
icon: "material/file-document-outline"
permalink: /mm/a2/10-1-procesos-e-hilos
categories:
    - "ANE"
tags:
    - "procesos"
    - "hilos"
    - "multitarea"
    - "smt"
---

# A2 - Procesos e hilos: relación con el procesador

Los sistemas operativos modernos permiten que un ordenador ejecute **muchos programas aparentemente al mismo tiempo**. Para conseguirlo trabajan con dos conceptos fundamentales: **procesos** e **hilos**. Están muy ligados al procesador, porque es el hardware quien finalmente ejecuta las instrucciones.

Este anexo amplía los apartados de núcleos e hilos de la [unidad 8](../../u08/teoria/U-8-Microprocesadores.md).

## Objetivos de aprendizaje

- Definir proceso e hilo y explicar en qué se diferencian.
- Describir los estados de un proceso y el papel del planificador.
- Distinguir concurrencia y paralelismo.
- Explicar el cambio de contexto y su coste.
- Entender qué aportan Hyper-Threading y SMT, y cuáles son sus límites.
- Identificar procesos e hilos en un sistema real con herramientas del sistema.

---

## 1. Qué es un proceso

Un **proceso** es una **instancia de un programa en ejecución**. Cuando se inicia una aplicación, el sistema operativo crea un proceso para poder ejecutarla.

Un proceso incluye:

- El código del programa.
- Un **espacio de memoria propio**.
- Datos y variables.
- Recursos asignados (archivos, conexiones de red, dispositivos).
- Información de control para el sistema operativo.

Cada proceso está **aislado** del resto, lo que aporta seguridad, estabilidad y protección frente a errores. Si un proceso falla, no debería afectar directamente a los demás.

!!! note "Programa, proceso y servicio"
    Un **programa** es el archivo guardado en el disco. Un **proceso** es ese programa ya en ejecución. Un **servicio** es un proceso que se ejecuta en segundo plano, sin interfaz, y suele arrancar con el sistema.

## 2. Estados de un proceso

Durante su vida, un proceso pasa por varios estados:

- **Nuevo** (*New*): el proceso se está creando.
- **Listo** (*Ready*): preparado, esperando que se le asigne CPU.
- **En ejecución** (*Running*): usando el procesador.
- **Bloqueado** (*Waiting*): esperando un evento, como una operación de disco o de red.
- **Terminado** (*Terminated*): ha finalizado.

<figure markdown="1">
  ![Diagrama de estados de un proceso: nuevo, listo, en ejecución, bloqueado y terminado](assets/estados_proceso.svg)
  <figcaption>Estados de un proceso y transiciones entre ellos. Esquema propio.</figcaption>
</figure>

El sistema operativo mueve continuamente los procesos entre estos estados para repartir el tiempo de CPU.

## 3. Multitarea y planificación

La **multitarea** permite que varios procesos avancen de forma concurrente. El **planificador** (*scheduler*) del sistema operativo decide:

- Qué proceso o hilo se ejecuta.
- Durante cuánto tiempo.
- En qué núcleo del procesador.

En un sistema **mononúcleo**, la CPU alterna rápidamente entre procesos. En un sistema **multinúcleo**, varios procesos o hilos pueden ejecutarse realmente en paralelo.

## 4. Qué es un hilo

Un **hilo** (*thread*) es la **unidad mínima de ejecución** que el sistema operativo puede planificar. Un proceso puede tener un solo hilo (monohilo) o varios (multihilo).

Los hilos de un mismo proceso:

- **Comparten** la memoria y los recursos del proceso.
- Ejecutan el mismo programa, pero pueden hacer tareas diferentes a la vez.

Cada hilo tiene su **propio** contador de programa, sus registros y su pila de ejecución.

<figure markdown="1">
  ![Un proceso con tres hilos que comparten memoria y recursos, cada uno con su contador, registros y pila](assets/proceso_hilos.svg)
  <figcaption>Un proceso con tres hilos: comparten memoria, pero cada uno tiene su estado. Esquema propio.</figcaption>
</figure>

## 5. Diferencias entre procesos e hilos

| Característica | Proceso | Hilo |
|---|---|---|
| Aislamiento | Alto | Bajo |
| Memoria | Propia | Compartida con el proceso |
| Coste de creación | Alto | Bajo |
| Cambio de contexto | Más costoso | Más rápido |
| Comunicación | Más compleja | Más sencilla |

!!! tip "Idea clave"
    Un proceso **contiene uno o varios hilos**.

## 6. Concurrencia y paralelismo

- La **concurrencia** ocurre cuando varias tareas progresan en el tiempo, aunque no se ejecuten en el mismo instante. Ejemplo: un único núcleo alternando entre varios hilos.
- El **paralelismo** ocurre cuando varias tareas se ejecutan **simultáneamente**, gracias a varios núcleos físicos o a hilos lógicos. Ejemplo: dos hilos ejecutándose a la vez en dos núcleos distintos.

## 7. Relación entre procesos, hilos y procesador

La CPU **no ejecuta procesos directamente**, sino **hilos**. La relación es jerárquica:

1. Un **programa** se convierte en un **proceso**.
2. Un **proceso** contiene uno o más **hilos**.
3. El **procesador ejecuta hilos** en sus núcleos o en sus hilos lógicos.

El sistema operativo asigna hilos a núcleos, decide cuándo se ejecuta cada uno y cambia entre ellos para repartir la CPU. Cuando observas el uso del procesador, en realidad estás viendo la ejecución de hilos.

<figure markdown="1">
  ![Captura de la herramienta htop en Linux con la lista de procesos, su uso de CPU y memoria](assets/htop.png)
  <figcaption>La herramienta htop (Linux) muestra los procesos con su uso de CPU y memoria. Autor: Per Erik Strandberg, CC BY-SA 3.0.</figcaption>
</figure>

!!! tip "Cómo verlo en tu equipo"
    En Windows, el **Administrador de tareas** (pestaña *Procesos* y *Rendimiento*) muestra los procesos y los núcleos e hilos lógicos. En Linux puedes usar `top` o `htop`.

## 8. Cambio de contexto

El **cambio de contexto** es el proceso por el que el sistema operativo **interrumpe un hilo** y pasa a ejecutar otro. Durante él:

- Guarda el estado actual (registros, contador de programa).
- Carga el estado del siguiente hilo.
- Continúa la ejecución desde el punto donde se quedó.

Es necesario para la multitarea, pero **consume tiempo de CPU** sin producir trabajo útil. Cambiar entre hilos del mismo proceso es **más rápido** que cambiar entre procesos distintos, porque en este segundo caso cambia el espacio de memoria. Un exceso de cambios de contexto puede reducir el rendimiento.

## 9. Hyper-Threading y SMT

**Hyper-Threading** (Intel) y **SMT** (*Simultaneous Multithreading*, nombre genérico usado por AMD) permiten que **un núcleo físico ejecute dos hilos a la vez**.

- Un núcleo físico se presenta al sistema operativo como **dos núcleos lógicos**.
- Se **duplica el estado arquitectónico** (registros, contador de programa), pero se **comparten** las unidades de ejecución y la caché.
- Una CPU de 4 núcleos con SMT ofrece **hasta 8 hilos lógicos**.

Ventajas:

- Mejor aprovechamiento del núcleo.
- Mejora en multitarea y aplicaciones multihilo.

Limitaciones:

- **Un hilo lógico no es un núcleo físico**: no se duplica la potencia real.
- Los hilos comparten recursos internos.
- La mejora depende del tipo de software.

!!! note "Núcleos de rendimiento y de eficiencia"
    Muchas CPU actuales combinan núcleos de alto rendimiento (P), que suelen tener SMT, con núcleos de eficiencia (E), que normalmente no lo tienen. El planificador del sistema operativo reparte los hilos entre ambos tipos.

## 10. Problemas habituales en sistemas multihilo

El uso intensivo de hilos puede provocar:

- **Condiciones de carrera**: el resultado depende del orden en que se ejecutan los hilos.
- **Bloqueos mutuos** (*deadlocks*): dos hilos se esperan entre sí indefinidamente.
- **Inanición** (*starvation*): un hilo no consigue nunca los recursos que necesita.
- Mayor complejidad para depurar y sobrecarga por cambios de contexto.

---

## Resumen final

- Un **proceso** es un programa en ejecución con memoria propia; un **hilo** es la unidad mínima que planifica el sistema operativo.
- La CPU ejecuta **hilos**, no procesos completos.
- El **planificador** decide qué hilo se ejecuta, cuánto tiempo y en qué núcleo.
- El **cambio de contexto** permite la multitarea, pero tiene coste.
- **Hyper-Threading y SMT** ofrecen dos hilos lógicos por núcleo sin duplicar su potencia.
- Procesos e hilos se pueden observar con el Administrador de tareas, `top` o `htop`.

---

## Fuentes, créditos y derechos

Los esquemas SVG son de elaboración propia. La captura pertenece a su autor y se incluye con fines educativos.

| Imagen | Autoría y licencia | Fuente |
|---|---|---|
| Captura de htop | Per Erik Strandberg, CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Htop.png) |

**Fecha de actualización:** 18/12/2026
