---
title: "A1 - Arquitecturas de procesadores"
description: "Arquitecturas de procesadores: OISC, CISC y RISC, y su situación actual con x86-64, ARM y RISC-V"
summary: "Qué es una arquitectura de procesador y en qué se diferencian las filosofías CISC y RISC"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2025-10-01
icon: "material/file-document-outline"
permalink: /mm/a1/9-1-arquitecturas-de-procesadores
categories:
    - "ANE"
tags:
    - "arquitecturas"
    - "cisc"
    - "risc"
    - "arm"
    - "x86"
---

# A1 - Arquitecturas de procesadores: OISC, CISC y RISC

La **arquitectura de un procesador** define cómo está diseñado internamente y qué instrucciones es capaz de ejecutar. No se trata solo de la velocidad, sino de **cómo se organizan las instrucciones**, **cómo se comunican los componentes internos** y **cómo se aprovechan los recursos del hardware**.

Este anexo amplía el apartado de conjuntos de instrucciones de la [unidad 8](../../u08/teoria/U-8-Microprocesadores.md).

## Objetivos de aprendizaje

- Explicar qué es un juego de instrucciones (ISA) y por qué un programa no funciona en otra arquitectura.
- Diferenciar las filosofías CISC y RISC, con sus ventajas e inconvenientes.
- Entender por qué hoy la frontera entre ambas es difusa.
- Reconocer las arquitecturas x86-64, ARM y RISC-V y en qué dispositivos se usan.
- Conocer qué es una arquitectura OISC y por qué solo tiene valor teórico.

---

## 1. Qué es una arquitectura de procesador

Una **arquitectura** (o juego de instrucciones, **ISA**) es el "idioma" que entiende una CPU. Incluye las instrucciones disponibles, los registros y la forma de acceder a la memoria.

!!! note "Arquitectura frente a microarquitectura"
    La **arquitectura** (ISA) es lo que ve el programador: qué instrucciones existen. La **microarquitectura** es cómo se construye internamente cada procesador para ejecutarlas (*pipeline*, caché, etc.). Dos CPU distintas, como un Intel y un AMD, pueden compartir la misma ISA (x86-64) con microarquitecturas muy diferentes.

Un programa compilado para una ISA **no funciona** en otra sin emulación o recompilación. Los enfoques de diseño más conocidos son:

- **OISC** (*One Instruction Set Computer*)
- **CISC** (*Complex Instruction Set Computer*)
- **RISC** (*Reduced Instruction Set Computer*)

---

## 2. Arquitectura OISC

### 2.1. Qué es OISC

Una arquitectura **OISC** dispone de **una única instrucción**. Toda operación, por compleja que sea, se construye repitiendo esa instrucción con distintos datos (por ejemplo, "restar y saltar si es negativo").

!!! warning "No confundir con otros términos"
    A veces se encuentra la sigla "SISC" para referirse a este enfoque o a diseños "simplificados". No es una categoría estándar de la industria: el término correcto en la bibliografía es **OISC**.

### 2.2. Características

- Un conjunto de instrucciones **mínimo**: una sola instrucción.
- Hardware muy sencillo a nivel conceptual.
- Todo el trabajo recae en el software, que necesita muchísimas instrucciones.

### 2.3. Uso real

No se emplea en procesadores comerciales. Su valor es **teórico y educativo**: demuestra que con una única instrucción se puede construir cualquier cálculo y sirve para entender qué es realmente una instrucción.

---

## 3. Arquitectura CISC

### 3.1. Qué es CISC

La filosofía **CISC** consiste en ofrecer un **conjunto amplio y complejo de instrucciones**, capaces de realizar operaciones avanzadas con una sola orden. Surgió cuando la memoria era cara y limitada, y los programas compactos eran una ventaja.

### 3.2. Características

- Conjunto de instrucciones **muy amplio**.
- Instrucciones de **longitud variable**.
- Una instrucción puede **leer de memoria, operar y guardar el resultado**.
- Uso de **microcódigo** interno.
- Hardware de decodificación más complejo.

### 3.3. Ventajas e inconvenientes

| Ventajas | Inconvenientes |
|---|---|
| Programas más compactos | Decodificación más compleja |
| Menos instrucciones por tarea | Instrucciones de duración muy distinta |
| Compatibilidad hacia atrás con software muy antiguo | Más difícil de optimizar con *pipeline* |

### 3.4. Ejemplo: x86 y x86-64

La familia **x86**, creada por Intel con el 8086 en 1978, y su extensión de 64 bits, **x86-64** (o AMD64), son el ejemplo clásico de CISC. La usan los procesadores de **Intel y AMD** en PC y servidores.

<figure markdown="1">
  ![Fotografía al microscopio del chip del procesador Intel 8086 con sus bloques internos](assets/intel_8086_die.jpg)
  <figcaption>Chip (die) del Intel 8086, origen de la familia x86. Autor: Pdesousa359, CC BY-SA 3.0.</figcaption>
</figure>

---

## 4. Arquitectura RISC

### 4.1. Qué es RISC

La filosofía **RISC** es la contraria: **un conjunto reducido de instrucciones simples**, pensadas para ejecutarse muy rápido. Las tareas complejas se construyen combinando varias instrucciones sencillas, tarea de la que se encarga el compilador.

### 4.2. Características

- Conjunto de instrucciones **reducido y uniforme**.
- Instrucciones de **longitud fija**, normalmente.
- Arquitectura **load/store**: solo las instrucciones de carga y almacenamiento acceden a memoria; el resto trabaja con registros.
- Muy adecuada para el *pipeline* y la ejecución en paralelo.
- Buena **eficiencia energética**.

### 4.3. Ventajas e inconvenientes

| Ventajas | Inconvenientes |
|---|---|
| Hardware más simple y eficiente | Programas con más instrucciones |
| Facilita el *pipeline* y el paralelismo | Mayor dependencia del compilador |
| Mejor rendimiento por vatio | Menor compatibilidad con software antiguo (en sus inicios) |

### 4.4. Ejemplos: ARM, RISC-V y otros

- **ARM**: domina móviles y tabletas, y se usa en portátiles, servidores y placas como la Raspberry Pi.
- **RISC-V**: juego de instrucciones **abierto y libre**, en crecimiento en microcontroladores y sistemas embebidos.
- **PowerPC**: usado en servidores de IBM y en consolas antiguas.
- **SPARC**: histórico en servidores, hoy poco usado.

<figure markdown="1">
  ![Placa Raspberry Pi 3 B+, un ordenador de placa reducida con procesador ARM](assets/raspberry_pi_3b_plus.png)
  <figcaption>Raspberry Pi 3 B+, con un procesador ARM Cortex-A53. Autor: Gareth Halfacree, CC BY-SA 2.0.</figcaption>
</figure>

<figure markdown="1">
  ![Placa de desarrollo SiFive HiFive1 con un microcontrolador RISC-V](assets/sifive_hifive1.jpg)
  <figcaption>Placa SiFive HiFive1, una de las primeras con procesador RISC-V. Autor: Brucehoult, CC BY-SA 4.0.</figcaption>
</figure>

---

## 5. Comparación entre las arquitecturas

<figure markdown="1">
  ![Comparación de una suma de dos valores en memoria con una instrucción CISC y con cuatro instrucciones RISC](assets/cisc_vs_risc.svg)
  <figcaption>La misma operación con CISC (una instrucción compleja) y con RISC (varias simples). Esquema propio.</figcaption>
</figure>

| Característica | OISC | CISC | RISC |
|---|---|---|---|
| Nº de instrucciones | Una sola | Muy alto | Reducido |
| Complejidad de cada instrucción | Mínima | Alta | Baja |
| Longitud de instrucciones | Fija | Variable | Normalmente fija |
| Acceso a memoria | Mediante la propia instrucción | Directo en muchas instrucciones | Solo con *load/store* |
| Complejidad del hardware de decodificación | Muy baja | Alta | Baja |
| Tamaño de los programas | Enorme | Más compactos | Más largos |
| Facilidad para el *pipeline* | Baja | Menor | Mayor |
| Eficiencia energética | No aplicable (teórica) | Menor, aunque depende del diseño | Mayor, aunque depende del diseño |
| Ejemplos | Máquinas teóricas y educativas | x86-64 (Intel, AMD) | ARM, RISC-V, PowerPC |
| Uso actual | Educativo | PC, portátiles y servidores | Móviles, tabletas, embebidos y servidores |

---

## 6. Dispositivos en los que se usa cada arquitectura

| Tipo de dispositivo | Arquitectura habitual | Ejemplos |
|---|---|---|
| **Móviles** | ARM | Samsung Galaxy, iPhone, Xiaomi |
| **Tabletas** | ARM | iPad, tabletas Android |
| **Portátiles y ordenadores de sobremesa** | x86-64 (Intel, AMD); ARM en algunos | La mayoría de PC con Windows; Mac con Apple Silicon (ARM) y Mac antiguos con Intel; portátiles Windows sobre ARM |
| **Consolas de sobremesa** | x86-64 (AMD) | PlayStation 4 y 5, Xbox One y Xbox Series |
| **Consolas portátiles** | ARM; x86-64 en las de tipo PC | Nintendo Switch (ARM); Steam Deck (x86-64) |
| **Consolas antiguas** | PowerPC y MIPS | Xbox 360, Wii, PlayStation 2 |
| **Servidores** | x86-64; ARM y Power en crecimiento | Intel Xeon, AMD EPYC, servidores ARM en la nube, IBM Power |
| **Supercomputadores** | x86-64, ARM y aceleradores GPU | Muchos del TOP500; el Fugaku usa ARM |
| **Placas de aprendizaje y ordenadores pequeños** | ARM | Raspberry Pi |
| **Microcontroladores y electrónica embebida** | ARM Cortex-M, AVR y RISC-V | Arduino, ESP32, placas como la HiFive1 |
| **Routers, televisores y electrodomésticos** | ARM y MIPS | Routers domésticos, televisores inteligentes |
| **Automóviles** | ARM y PowerPC | Unidades de control y sistemas de información |

!!! note "Las cifras y los modelos cambian"
    Esta tabla muestra la tendencia general. Los fabricantes pueden cambiar de arquitectura entre generaciones (por ejemplo, Apple pasó de Intel a ARM en sus ordenadores).

---

## 7. Situación actual: la frontera es difusa

En la práctica actual:

- **Intel y AMD** mantienen x86-64 por compatibilidad, pero internamente sus núcleos **traducen las instrucciones CISC a microoperaciones simples**, de estilo RISC.
- Los procesadores **ARM** modernos han incorporado instrucciones más complejas y extensiones vectoriales.
- Por eso **no se puede decir que un procesador moderno sea "puramente" CISC o RISC**: lo que importa es la microarquitectura.

<figure markdown="1">
  ![Esquema donde un decodificador convierte instrucciones x86 en microoperaciones que ejecuta el núcleo](assets/x86_microoperaciones.svg)
  <figcaption>Un procesador x86 mantiene el juego de instrucciones por fuera, pero ejecuta microoperaciones por dentro. Esquema propio.</figcaption>
</figure>

!!! note "ARM llega al ordenador personal"
    Además de dominar el móvil, ARM está presente en ordenadores con chips Apple Silicon, en portátiles con Windows sobre ARM y en servidores en la nube. Esto no cambia las reglas: un programa x86-64 necesita emulación o recompilación para funcionar en ARM.

---

## Resumen final

- Una **arquitectura** (ISA) es el idioma que entiende la CPU; un programa solo funciona en la arquitectura para la que se compiló.
- **CISC** ofrece muchas instrucciones complejas y de longitud variable; **RISC**, pocas, simples y uniformes.
- **x86-64** (Intel y AMD) se considera CISC; **ARM** y **RISC-V** son RISC.
- **OISC** es una arquitectura teórica de una sola instrucción, de valor educativo.
- Hoy la frontera entre RISC y CISC es difusa: los x86 traducen a microoperaciones.

---

## Fuentes, créditos y derechos

Los esquemas SVG son de elaboración propia. Las fotografías pertenecen a sus autores y se incluyen con fines educativos.

| Imagen | Autoría y licencia | Fuente |
|---|---|---|
| Chip del Intel 8086 | Pdesousa359, CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intel_8086_CPU_Die.JPG) |
| Raspberry Pi 3 B+ | Gareth Halfacree, CC BY-SA 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Raspberry_Pi_3_B%2B_(40759292832).png) |
| Placa SiFive HiFive1 | Brucehoult, CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HiFive1.jpg) |

**Fecha de actualización:** 18/12/2026
