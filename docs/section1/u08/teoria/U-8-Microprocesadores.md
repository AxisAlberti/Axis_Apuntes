---
title: "U8 - Microprocesadores"
description: "El microprocesador: arquitectura interna, caché, núcleos e hilos, integración, juegos de instrucciones, virtualización, seguridad y gestión de energía y temperatura"
summary: "Qué es un microprocesador, cómo funciona por dentro y cómo se elige, se monta y se mantiene"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2025-10-01
icon: "material/file-document-outline"
permalink: /mm/u08/8-1-microprocesadores
categories:
    - "MON"
tags:
    - "microprocesadores"
    - "cpu"
    - "nucleos"
    - "cache"
---

# U8 - Microprocesadores

El **microprocesador** (CPU) es el componente que ejecuta las instrucciones de los programas. Todo lo que hace un ordenador, desde mover el ratón hasta reproducir un vídeo, pasa directa o indirectamente por él. Por eso es una de las piezas que más influye en el rendimiento, el consumo y la temperatura de un equipo.

En esta unidad aprenderás qué es y en qué se diferencia de la GPU, cómo funciona por dentro (ciclo de instrucción, *pipeline*, caché), qué son los núcleos y los hilos, qué funciones se han integrado en la CPU moderna, qué juegos de instrucciones existen y cómo gestiona la energía y la temperatura. Al final verás cómo elegir, montar y diagnosticar un procesador, con prácticas de laboratorio.

!!! note "Unidades y anexos relacionados"
    - [Anexo 1: Arquitecturas de procesadores](../../A1/teoria/A1-Arquitecturas-de-procesadores.md)
    - [Anexo 2: Procesos e hilos](../../A2/teoria/A2-Procesos-e-hilos.md)
    - [Anexo 4: Guía para elegir procesador](../../A4/teoria/A4-Guia-para-elegir-procesador.md)
    - [Anexo 5: Nomenclatura de procesadores](../../A5/teoria/A5-Nomenclatura-de-procesadores.md)

## Objetivos de aprendizaje

- Explicar qué es un microprocesador y su relación con la memoria, el chipset y los periféricos.
- Distinguir la CPU de la GPU y de la NPU, y saber qué tarea corresponde a cada una.
- Describir los bloques internos de la CPU, los registros y las fases del ciclo de instrucción.
- Explicar qué mejoran el *pipeline*, la ejecución fuera de orden y la predicción de saltos.
- Explicar para qué sirve la memoria caché y la diferencia entre los niveles L1, L2 y L3.
- Diferenciar núcleos, hilos, Hyper-Threading y SMT.
- Distinguir los juegos de instrucciones x86-64, ARM y RISC-V.
- Interpretar el TDP, los estados de energía y el *throttling* para elegir la refrigeración y la fuente.
- Aplicar los criterios de compatibilidad, montaje y diagnóstico de un procesador.

---

## Vocabulario

| Término | Definición |
|---|---|
| **Microprocesador / CPU** | Circuito integrado que interpreta y ejecuta las instrucciones de los programas. |
| **Instrucción** | Orden elemental que la CPU sabe ejecutar (sumar, comparar, mover un dato…). |
| **Unidad de control** | Parte de la CPU que interpreta cada instrucción y coordina al resto de bloques. |
| **ALU** | Unidad aritmético-lógica: realiza las operaciones con enteros y las operaciones lógicas. |
| **FPU** | Unidad de coma flotante: realiza los cálculos con números decimales. |
| **Registro** | Memoria diminuta y rapidísima dentro del núcleo, con los datos que se usan en ese instante. |
| **Caché** | Memoria rápida entre la CPU y la RAM que guarda datos e instrucciones de uso frecuente. |
| **Núcleo (*core*)** | Unidad de procesamiento física e independiente dentro de la CPU. |
| **Hilo (*thread*)** | Línea de ejecución dentro de un proceso. |
| **Hyper-Threading / SMT** | Técnica que permite que un núcleo físico ejecute dos hilos a la vez. |
| **Frecuencia** | Número de ciclos de reloj por segundo; se mide en GHz. |
| **IPC** | Instrucciones que la CPU ejecuta por cada ciclo de reloj. |
| **IMC** | Controladora de memoria integrada en la CPU. |
| **Socket** | Zócalo de la placa base donde se instala la CPU. |
| **TDP** | Potencia térmica de diseño: referencia del calor que debe disipar la refrigeración. |
| **Turbo** | Subida temporal de la frecuencia por encima de la base cuando hay margen térmico y de potencia. |
| ***Throttling*** | Bajada automática de frecuencia para proteger la CPU del exceso de temperatura o de consumo. |
| **Virtualización** | Ejecutar varios sistemas operativos (máquinas virtuales) sobre el mismo hardware. |

---

## 1. Introducción

### 1.1. Qué es el microprocesador

El **microprocesador**, también llamado **CPU** (*Central Processing Unit*), es el componente que **interpreta y ejecuta las instrucciones** de los programas. Se le suele llamar el *cerebro del ordenador* porque controla y coordina al resto de componentes.

Físicamente es un **circuito integrado** fabricado sobre una oblea de silicio. En su interior hay **miles de millones de transistores**, que funcionan como interruptores capaces de representar los valores binarios 0 y 1. Combinándolos, la CPU realiza cualquier cálculo lógico o matemático.

<figure markdown="1">
  ![Fotografía de una oblea de silicio con una cuadrícula de chips idénticos](assets/cpu/oblea_486.jpg)
  <figcaption>Oblea de silicio con decenas de procesadores (Intel 486) todavía sin separar. Cada cuadrado es un chip. Autor: Bill Smith, CC BY 2.0.</figcaption>
</figure>

Cada chip de la oblea se corta, se comprueba y se coloca en un **encapsulado** con sus contactos. Las partes físicas de un procesador son:

- **Die**: el chip de silicio donde están los transistores.
- **Sustrato**: la placa donde se apoya el die y donde están los contactos.
- **IHS** (*Integrated Heat Spreader*): la tapa metálica que protege el die y reparte el calor hacia el disipador.

### 1.2. Funciones principales

- **Ejecutar las instrucciones** de los programas y del sistema operativo.
- **Realizar cálculos** aritméticos y lógicos.
- **Controlar el flujo** de ejecución (decisiones, bucles, saltos).
- **Coordinar** el intercambio de datos con la memoria y con los dispositivos.
- **Gestionar** interrupciones y la protección entre programas.

Sin microprocesador, un ordenador no puede arrancar ni ejecutar ninguna tarea.

### 1.3. Relación con RAM, chipset, buses y periféricos

La CPU no trabaja aislada: está conectada constantemente con otros elementos.

<figure markdown="1">
  ![Esquema de la CPU conectada a la RAM, la gráfica, el SSD NVMe y el chipset, que a su vez enlaza USB, SATA y red](assets/cpu/cpu_entorno.svg)
  <figcaption>La CPU moderna y su entorno. Esquema propio.</figcaption>
</figure>

- La **RAM** guarda los programas y los datos que se están usando.
- La **gráfica** y los **SSD NVMe** rápidos se conectan a líneas PCIe de la propia CPU.
- El **chipset** gestiona el resto de periféricos y conexiones (véase la unidad 3).

### 1.4. CPU vs GPU vs NPU

| | **CPU** | **GPU** | **NPU** |
|---|---|---|---|
| **Diseño** | Pocos núcleos, muy potentes y flexibles | Muchísimos núcleos simples | Circuitos especializados en redes neuronales |
| **Fortaleza** | Decisiones, control del flujo y tareas variadas | Muchos cálculos iguales en paralelo | Inteligencia artificial con bajo consumo |
| **Ejemplos de uso** | Sistema operativo, ofimática, navegación | Juegos, vídeo, render, entrenamiento de IA | Desenfoque de fondo, reconocimiento de voz |

En un sistema actual **cooperan**: la CPU coordina y la GPU o la NPU aceleran las tareas que se pueden paralelizar.

### 1.5. Evolución histórica y generaciones

| Año | Hito |
|---|---|
| **1971** | **Intel 4004**, el primer microprocesador comercial, de 4 bits. |
| **1978** | **Intel 8086**, origen de la familia **x86** que llega hasta hoy. |
| **Años 80** | Llegan los procesadores de 32 bits (80386) y las cachés integradas. |
| **1993** | **Pentium**: arquitectura superescalar en los PC domésticos. |
| **2003** | **AMD64** (x86-64): los PC pasan a 64 bits. AMD integra además la controladora de memoria. |
| **2005** | Primeros procesadores **multinúcleo** para PC. |
| **2008** | Intel integra la controladora de memoria en la CPU (arquitectura Nehalem). |
| **2017-2019** | Los diseños de **varios chips** (*chiplets*) se popularizan con AMD Ryzen. |
| **2020-2021** | Los procesadores ARM llegan al PC (Apple M1) y aparecen las CPUs **híbridas** de núcleos P y E en Intel. |

<figure markdown="1">
  ![Plano del chip del Intel 4004 en un póster grande, con sus pistas y transistores](assets/cpu/cpu_4004_layout.jpg)
  <figcaption>Plano del Intel 4004 (1971), el primer microprocesador comercial, expuesto como póster. Autor: Wolfgang Stief, CC0.</figcaption>
</figure>

<figure markdown="1">
  ![Fotografía al microscopio del chip de un procesador Intel 286, con sus bloques internos](assets/cpu/die_286.jpg)
  <figcaption>Fotografía del die de un Intel 286, donde se distinguen los bloques internos. Autor: rasimick, CC BY 2.0.</figcaption>
</figure>

Los procesadores de cada época se agrupan en **generaciones**, con un nombre de arquitectura y, normalmente, un socket y un chipset asociados. Para interpretar los nombres actuales, consulta el [Anexo 5](../../A5/teoria/A5-Nomenclatura-de-procesadores.md).

---

## 2. Arquitectura interna

### 2.1. Bloques principales

<figure markdown="1">
  ![Esquema de un núcleo con unidad de control, registros, ALU, FPU, unidades vectoriales y cachés L1 y L2](assets/cpu/bloques_cpu.svg)
  <figcaption>Bloques principales de un núcleo de la CPU. Esquema propio.</figcaption>
</figure>

| Bloque | Función |
|---|---|
| **Unidad de control** | Interpreta las instrucciones y coordina al resto de bloques. |
| **ALU** | Trabaja principalmente con enteros y con las operaciones lógicas (AND, OR, NOT y comparaciones). Suma y resta; la multiplicación y la división con enteros las resuelve, según la arquitectura, la propia ALU o un multiplicador y un divisor enteros dedicados. |
| **FPU** | Realiza los cálculos con números en coma flotante (con decimales): ingeniería, gráficos 3D, simulación, edición de vídeo e inteligencia artificial. |
| **Unidades vectoriales** | Aplican la misma operación a muchos datos a la vez (SSE, AVX…). |
| **Registros** | Guardan los datos y las direcciones que se usan en ese momento. |
| **Caché** | Reduce las esperas a la memoria RAM. |

### 2.2. Registros y estado arquitectónico

Los **registros** son la memoria más rápida del equipo. El conjunto de registros y de información que define el estado de un hilo en un instante se llama **estado arquitectónico**: es lo que el sistema operativo guarda y restaura al cambiar de un hilo a otro.

| Registro | Función |
|---|---|
| **PC / IP** (contador de programa o puntero de instrucción) | Indica la dirección de la siguiente instrucción que se va a ejecutar. |
| **SP** (puntero de pila) | Señala la parte superior de la pila, zona de memoria para direcciones de retorno y datos temporales. |
| **Flags** (registro de estado) | Bits que indican el resultado de la última operación (cero, negativo, acarreo, desbordamiento…). |
| **Registros de propósito general** | Guardan operandos, resultados intermedios y direcciones. |

### 2.3. Ciclo de instrucción: fetch, decode, read, execute, writeback

La CPU repite continuamente un **ciclo de instrucción**, millones de veces por segundo. Se sincroniza con el **reloj**, cuya frecuencia se mide en GHz.

```mermaid
flowchart LR
    A["1. Fetch<br/>obtener la instrucción"] --> B["2. Decode<br/>interpretarla"]
    B --> C["3. Read<br/>leer operandos"]
    C --> D["4. Execute<br/>ejecutarla"]
    D --> E["5. Writeback<br/>guardar el resultado"]
    E --> A
```

1. **Fetch**: la instrucción se obtiene de la memoria, normalmente de la caché.
2. **Decode** (decodificación): la unidad de control interpreta qué operación hay que hacer.
3. **Read** (lectura de operandos): se obtienen los datos necesarios desde registros, caché o RAM.
4. **Execute** (ejecución): las unidades de ejecución realizan la operación.
5. **Writeback** (escritura): el resultado se guarda en un registro o en memoria.

### 2.4. Prefetch, pipeline y solapamiento

!!! warning "El prefetch no es una fase del ciclo"
    El ***prefetch*** (precarga) es una **técnica de optimización**: la CPU intenta adelantarse a lo que va a necesitar y cargar datos e instrucciones en la caché antes de pedirlos. No es una etapa obligatoria del ciclo.

Si cada instrucción esperase a que terminase la anterior, la mayoría de los bloques estarían parados. La **segmentación** (***pipeline***) funciona como una cadena de montaje: mientras una instrucción se ejecuta, la siguiente se decodifica y otra se está obteniendo.

<figure markdown="1">
  ![Diagrama con cuatro instrucciones desplazadas un ciclo cada una, donde se solapan las cinco fases](assets/cpu/pipeline.svg)
  <figcaption>Pipeline de cinco fases: en cada ciclo hay varias instrucciones en marcha a la vez. Esquema propio.</figcaption>
</figure>

### 2.5. Ejecución fuera de orden, superscalar y predicción de saltos

| Técnica | Idea básica |
|---|---|
| **Superescalar** | Hay varias unidades de ejecución y se lanzan varias instrucciones a la vez. |
| **Ejecución fuera de orden** | Se ejecutan antes las instrucciones que ya tienen sus datos, sin esperar al orden del programa; los resultados se confirman en orden. |
| **Predicción de saltos** | Se adivina qué camino tomará un `if` o un bucle para no detener el *pipeline*. Si falla, hay que descartar el trabajo y se pierden ciclos. |
| ***Prefetching*** | Se cargan datos en la caché antes de que se pidan. |

Gracias a ellas, el rendimiento real depende **más de la arquitectura (IPC) que de la frecuencia bruta**. Una CPU con menos GHz puede ser más rápida que otra con más.

---

## 3. Memoria caché y jerarquía de memoria

### 3.1. Motivación de la caché

Hay una gran diferencia de velocidad entre la CPU y la RAM. Si la CPU esperara siempre a la RAM, desperdiciaría gran parte de su potencia. La **caché** es un almacén intermedio ultrarrápido que guarda los datos y las instrucciones de uso frecuente. Funciona porque los programas tienden a reutilizar datos cercanos o recientes (**principio de localidad**).

### 3.2. Niveles L1, L2, L3 y L4

| Nivel | Características | Ubicación |
|---|---|---|
| **L1** | La más rápida y la más pequeña. | Dentro de cada núcleo |
| **L2** | Más grande y algo más lenta. Recoge lo que falla en la L1. | Normalmente por núcleo |
| **L3** | La más grande y la más lenta de las tres. Fundamental en CPUs multinúcleo. | Normalmente compartida, o repartida por bloques de núcleos según la arquitectura |
| **L4** | Poco habitual. Algunos modelos la han incluido como memoria adicional fuera del die principal. | Fuera del die principal |

<figure markdown="1">
  ![Pirámide de la jerarquía de memoria desde los registros hasta el SSD y el HDD, con latencias orientativas](assets/cpu/jerarquia_memoria.svg)
  <figcaption>Jerarquía de memoria con valores orientativos de latencia y de capacidad. Esquema propio.</figcaption>
</figure>

| Nivel | Latencia orientativa |
|---|---|
| Registros | Menos de 1 ns |
| Caché L1 | Alrededor de 1 ns |
| Caché L2 | Pocos ns |
| Caché L3 | Del orden de 10 ns |
| RAM | Del orden de 100 ns |
| SSD NVMe | Del orden de decenas de microsegundos |
| HDD | Del orden de milisegundos |

Los valores concretos dependen de cada modelo; lo importante es la **proporción** entre niveles.

### 3.3. Caché de datos e instrucciones

La caché **L1** se divide normalmente en dos: **L1i** para las instrucciones y **L1d** para los datos. Así la CPU puede leer a la vez la siguiente instrucción y los datos que necesita. Las cachés L2 y L3 suelen ser **unificadas** (guardan datos e instrucciones juntos).

### 3.4. Coherencia, latencias y aciertos/fallos

- **Acierto** (*hit*): el dato está en la caché y se obtiene al instante.
- **Fallo** (*miss*): el dato no está y hay que buscarlo en un nivel inferior, con más espera.
- **Coherencia**: cada núcleo tiene su propia caché, así que, si dos núcleos usan el mismo dato, la CPU debe mantener todas las copias **coherentes**. De ello se encargan protocolos de coherencia internos que el programador no ve.

### 3.5. Controladora de memoria integrada

La CPU moderna incluye la **controladora de memoria (IMC)**, que gestiona directamente los módulos de RAM. Se explica en detalle en el apartado [5.2](#52-controladora-de-memoria-imc).

---

## 4. Núcleos, hilos y paralelismo

### 4.1. Núcleos físicos

Un **núcleo** es una unidad de procesamiento **física e independiente**, con sus propias unidades de ejecución (ALU, FPU, registros…).

- Un procesador **mononúcleo** solo puede ejecutar de verdad una tarea en cada instante. La multitarea se simulaba cambiando de tarea muy rápido.
- Un procesador **multinúcleo** puede ejecutar varias tareas realmente a la vez.

Las ventajas son ejecutar varios programas simultáneamente, repartir la carga y mejorar la eficiencia energética frente a subir solo la frecuencia.

!!! note "Núcleos de alto rendimiento y de eficiencia"
    Muchas CPUs actuales combinan núcleos **de alto rendimiento** (P) y núcleos **de eficiencia** (E). Los primeros se usan en las tareas pesadas y los segundos en las ligeras, para ahorrar energía.

### 4.2. Hilos y procesos

Un **proceso** es un programa en ejecución. Un **hilo** es una línea de ejecución dentro de un proceso. Un navegador puede usar un hilo por pestaña; un juego, hilos separados para gráficos, física y sonido.

Es el **planificador del sistema operativo** quien decide qué hilo se ejecuta en cada núcleo, y la CPU ejecuta lo que se le asigna. Si hay más hilos que núcleos, el planificador los alterna mediante **cambio de contexto**. Puedes ampliar el tema en el [Anexo 2](../../A2/teoria/A2-Procesos-e-hilos.md).

### 4.3. SMT, Hyper-Threading y AMD SMT

Las tecnologías de multihilo permiten que **un núcleo físico ejecute dos hilos a la vez**, aprovechando ciclos que de otro modo quedarían libres.

| | **Hyper-Threading** | **SMT** |
|---|---|---|
| **Qué es** | Nombre de la tecnología de **Intel** | Nombre genérico (*Simultaneous Multithreading*), usado por AMD |
| **Funcionamiento** | Cada núcleo físico aparece como **dos núcleos lógicos** para el sistema operativo | Igual: dos hilos por núcleo |
| **Qué se duplica** | El estado arquitectónico visible para el sistema operativo (registros, contador de programa…) | Igual |
| **Qué se comparte** | Las unidades de ejecución (ALU, FPU), la caché y la mayor parte del resto del núcleo | Igual |

<figure markdown="1">
  ![Cuatro núcleos físicos, cada uno con dos hilos lógicos A y B](assets/cpu/nucleos_hilos.svg)
  <figcaption>Cuatro núcleos físicos con SMT ofrecen hasta ocho hilos lógicos. Esquema propio.</figcaption>
</figure>

Una CPU de 4 núcleos con multihilo muestra **hasta 8 hilos lógicos**. Pero **un hilo lógico no es un núcleo físico**: comparten las unidades de ejecución, por lo que **no se duplica la potencia**. La mejora depende de la aplicación.

!!! tip "Cuántos núcleos e hilos tengo"
    En Windows, abre el **Administrador de tareas**, pestaña *Rendimiento*, y selecciona la CPU: verás los núcleos y los procesadores lógicos.

### 4.4. Multinúcleo, multiprocesador y NUMA

Un **servidor** puede tener varias CPUs físicas en la misma placa, cada una con muchos núcleos. Se consigue más potencia y mayor disponibilidad.

En estos sistemas, cada CPU tiene su **memoria local**, y acceder a la de otra CPU es más lento. Esta arquitectura se llama **NUMA** (*Non-Uniform Memory Access*): para el mejor rendimiento, el sistema operativo intenta que cada proceso use la memoria cercana al núcleo donde se ejecuta.

### 4.5. Rendimiento single-thread vs multi-thread

- El rendimiento **single-thread** (un solo hilo) depende sobre todo de la frecuencia y del IPC. Es el que importa en programas poco paralelizables y en muchos juegos.
- El rendimiento **multi-thread** depende también del número de núcleos e hilos. Es el que importa en edición de vídeo, render, compilación y virtualización.

Por eso un procesador con muchos hilos no siempre es más rápido en todas las tareas que otro con menos núcleos pero más potentes: depende del tipo de programa. Otras limitaciones son que no todas las aplicaciones usan varios hilos y que los hilos comparten recursos, lo que puede crear cuellos de botella.

---

## 5. Integración en la CPU moderna

### 5.1. Del northbridge/southbridge al SoC

Antes, funciones clave como la controladora de memoria estaban en un chip aparte de la placa, el **northbridge**, y la entrada y salida en el **southbridge**. En las CPUs modernas gran parte de ellas se han **integrado en el procesador**, lo que mejora el rendimiento.

!!! note "No todo está siempre dentro del mismo chip"
    Hoy hay diseños tipo **SoC** (todo en un único chip) y diseños de **varios chips** (*chiplets*), donde los núcleos están en unos dies y la controladora de memoria y las líneas PCIe en otro (*die* de E/S). Además, el **chipset (PCH)** sigue siendo un chip aparte en la placa que ofrece más conexiones.

### 5.2. Controladora de memoria IMC

La **IMC** permite que la CPU se comunique directamente con la RAM: reduce la latencia, aumenta el ancho de banda y mejora el rendimiento multinúcleo. La memoria admitida (DDR4, DDR5) y el número de canales dependen de la CPU, no solo de la placa.

### 5.3. Líneas PCIe, DMI, UPI e Infinity Fabric

| Interconexión | Qué une | Fabricante |
|---|---|---|
| **PCIe** | CPU con gráfica y SSD; y también con el chipset en AMD | Estándar |
| **DMI** | CPU con el chipset | Intel |
| **UPI** | CPU con CPU en servidores | Intel |
| **Infinity Fabric** | Las partes internas de la CPU (núcleos, die de E/S) y CPU con CPU en servidores | AMD |

!!! warning "No confundas bus, protocolo e interconexión"
    **PCIe** es un bus. **NVMe** es un *protocolo* que viaja sobre PCIe. **DMI**, **UPI** e **Infinity Fabric** son interconexiones propias de Intel y AMD, no buses genéricos de entrada y salida.

### 5.4. GPU integrada y NPU

Muchas CPUs incluyen una **GPU integrada**, suficiente para ofimática y vídeo. Reduce el coste, el consumo y el tamaño del equipo. Las gráficas dedicadas siguen siendo necesarias para juegos y cargas gráficas exigentes.

Los procesadores más recientes añaden además una **NPU** para tareas de inteligencia artificial con bajo consumo.

### 5.5. Chipset/PCH y su relación con la CPU

El **chipset (PCH)** amplía las conexiones de la placa: USB, SATA, red, audio y líneas PCIe adicionales. Se comunica con la CPU mediante un enlace dedicado (DMI en Intel, PCIe en AMD), y **todo lo conectado al chipset comparte ese enlace**. Se estudia en detalle en la [unidad 3](../../u03/teoria/U-3-Chipset.md).

---

## 6. Conjuntos de instrucciones y arquitecturas

El **juego de instrucciones** (ISA) es el "idioma" que entiende una CPU. Un programa compilado para una ISA no funciona en otra.

### 6.1. RISC vs CISC

| | **CISC** | **RISC** |
|---|---|---|
| **Instrucciones** | Muchas, variadas y a veces complejas | Pocas, simples y de tamaño regular |
| **Ejemplo** | x86 | ARM, RISC-V |
| **Idea** | Hacer más trabajo por instrucción | Instrucciones sencillas y rápidas de ejecutar |

Hoy la frontera es difusa: las CPU x86 modernas traducen internamente sus instrucciones a otras más simples.

### 6.2. x86-64, ARM y RISC-V

| Arquitectura | Características |
|---|---|
| **x86-64** | Usada por Intel y AMD en PC y servidores. Estilo CISC. Gran compatibilidad con el software existente. |
| **ARM** | Estilo RISC. Muy eficiente; domina en móviles y se usa también en portátiles y servidores. |
| **RISC-V** | ISA abierta y libre, en crecimiento. |

Puedes ampliar el tema en el [Anexo 1](../../A1/teoria/A1-Arquitecturas-de-procesadores.md).

### 6.3. Extensiones: SSE, AVX, AES-NI, virtualización

| Extensión | Para qué sirve |
|---|---|
| **SSE y AVX** | Cálculo vectorial: la misma operación sobre muchos datos a la vez |
| **AVX-512** | Versión más ancha de AVX, presente solo en algunos modelos |
| **AES-NI** | Acelera el cifrado y descifrado AES |
| **VT-x / AMD-V** | Virtualización por hardware |

### 6.4. Nomenclatura y compatibilidad

Los nombres de los procesadores incluyen la familia, la generación y un sufijo que indica características (por ejemplo, si permite el *overclock* o si carece de gráfica integrada). Se explican en el [Anexo 5](../../A5/teoria/A5-Nomenclatura-de-procesadores.md).

La compatibilidad tiene varias capas: el **socket**, el **chipset**, la **versión del firmware** y el **tipo de memoria** (se detalla en el apartado [9.1](#91-sockets-encapsulados-y-compatibilidad)). Además, el **sistema operativo y los programas** deben estar compilados para la arquitectura de la CPU.

---

## 7. Virtualización y seguridad

### 7.1. Intel VT-x y AMD-V

Las extensiones **Intel VT-x** y **AMD-V** permiten ejecutar máquinas virtuales con menos sobrecarga.

!!! tip "Si la máquina virtual va muy lenta"
    Comprueba que la virtualización esté **activada en el Setup** del firmware (véase la [unidad 7](../../u07/teoria/U-7-CMOS-BIOS-UEFI.md)).

### 7.2. VT-d, IOMMU y SR-IOV

- **VT-d** (Intel) e **IOMMU** (AMD y en general) permiten asignar un dispositivo físico (una gráfica, una tarjeta de red…) directamente a una máquina virtual, con mejor rendimiento y aislamiento.
- **SR-IOV** permite que un único dispositivo, como una tarjeta de red, se presente como varios dispositivos virtuales independientes.

### 7.3. NX/DEP, Secure Boot, TPM

La seguridad no depende solo de la CPU: **participan el firmware, el sistema operativo y la plataforma** (la placa base).

- **Bit NX / DEP**: la CPU lo ofrece y el sistema operativo lo aprovecha para impedir ejecutar código desde zonas de datos.
- **Secure Boot**: función del firmware que solo permite arrancar software firmado.
- **TPM**: módulo (o función del procesador) que guarda claves y comprueba la integridad del arranque.

### 7.4. Cifrado de memoria y enclaves seguros

Algunas CPUs ofrecen **cifrado de memoria** y **enclaves seguros** (zonas de memoria aisladas incluso del sistema operativo, como Intel SGX o AMD SEV) para proteger datos sensibles, sobre todo en servidores y en la nube. Exigen soporte de la plataforma y del software.

En entornos profesionales se usa memoria **ECC**, que detecta y corrige errores, junto con el *scrubbing* (revisión periódica) de la memoria.

### 7.5. Vulnerabilidades y microcódigo

!!! warning "Spectre y Meltdown"
    En 2018 se descubrieron las vulnerabilidades **Spectre** y **Meltdown**, que aprovechaban técnicas de optimización como la ejecución especulativa. Se mitigan con actualizaciones de microcódigo, del firmware y del sistema operativo, a veces con una pequeña pérdida de rendimiento.

El **microcódigo** es un conjunto de instrucciones internas de la CPU que se puede **actualizar** para corregir errores y vulnerabilidades. Llega con las actualizaciones del sistema operativo o del firmware, por lo que es importante mantener ambos al día.

---

## 8. Gestión de energía y temperatura

La CPU actual no busca solo ir lo más rápido posible, sino **hacerlo de forma eficiente**, controlando el consumo y la temperatura en tiempo real. Esto sirve para evitar daños, reducir el consumo, alargar la vida útil y equilibrar rendimiento y ruido.

### 8.1. Frecuencia, voltaje e IPC

La **frecuencia** (GHz) indica los ciclos de reloj por segundo. El **IPC** indica cuánto trabajo se hace en cada ciclo. El rendimiento depende de los dos.

La CPU **sube la frecuencia** cuando hay carga y la **baja** cuando no la hay. Ajusta el **voltaje** al mismo tiempo, porque más voltaje implica más consumo y más calor.

- Navegar por Internet → frecuencia baja.
- Compilar un programa o jugar → frecuencia alta (modo turbo).

### 8.2. P-states y C-states

Los estados definidos en el estándar **ACPI** son:

**P-states** (rendimiento) — frecuencia y voltaje:

- **P0**: máximo rendimiento.
- **P1, P2…**: rendimiento progresivamente menor.

**C-states** (reposo), cuando no se ejecutan instrucciones:

- **C0**: núcleo activo.
- **C1**: reposo ligero.
- **C6, C7…**: reposo profundo, con partes del núcleo apagadas.

Cuanto más profundo es el C-state, **menor es el consumo** pero **mayor la latencia** para volver a estar activo.

### 8.3. Turbo Boost y Precision Boost

**Intel Turbo Boost** y **AMD Precision Boost** permiten superar la frecuencia base mientras haya margen térmico y de potencia. El propio procesador decide cuándo subir, cuánto mantenerla y cuándo reducirla.

### 8.4. TDP, PL1/PL2, PPT y Tjmax

El **TDP** es uno de los datos más malinterpretados:

- Se expresa en vatios.
- Es una **referencia térmica** de diseño: el calor que la refrigeración debe poder disipar.
- **No es el consumo máximo real**: en modo turbo la CPU puede superarlo.
- Cada fabricante usa límites propios: Intel usa **PL1** (potencia sostenida) y **PL2** (potencia máxima durante poco tiempo); AMD usa **PPT** (límite de potencia total del procesador).
- La **Tjmax** es la temperatura máxima de funcionamiento del núcleo: al acercarse a ella, la CPU aplica *throttling*.

| TDP alto | TDP bajo |
|---|---|
| Más rendimiento sostenido | Menos consumo y menos calor |
| Más calor y más consumo | Ideal para equipos pequeños y silenciosos |
| Exige mejor refrigeración | Refrigeración más sencilla |

### 8.5. Sensores, throttling y refrigeración

La CPU tiene sensores distribuidos por el chip que miden la temperatura en tiempo real. Si se superan ciertos límites:

1. Se reduce la frecuencia (***thermal throttling***).
2. Se limita el voltaje.
3. En casos extremos, el sistema se apaga para evitar daños.

La **refrigeración** (disipador por aire, líquida o pasiva) debe elegirse según el TDP y el uso previsto.

### 8.6. Consumo y elección de fuente de alimentación

El **consumo** se mide en vatios (W) y varía según la carga, la frecuencia y el voltaje.

!!! note "Los valores son orientativos"
    En reposo, una CPU de sobremesa suele consumir **pocos vatios o algunas decenas como máximo**, y bajo carga intensa puede superar los 100 W. Depende mucho del modelo, de la plataforma y de si se mide **solo el procesador o el equipo completo**.

!!! tip "Qué debe tener en cuenta el técnico"
    - Dimensiona la **fuente** para todo el equipo (CPU, gráfica, discos…), no solo para el TDP de la CPU, y deja un margen.
    - Elige un **disipador** adecuado al TDP y al uso previsto.
    - Si un equipo baja el rendimiento bajo carga, sospecha de *throttling* por temperatura.

---

## 9. Elección, montaje y mantenimiento

### 9.1. Sockets, encapsulados y compatibilidad

La CPU debe ser compatible con la placa. Compruébalo en este orden:

1. **Socket** de la placa y de la CPU.
2. **Chipset** de la placa.
3. **Versión del firmware**, que puede necesitar actualización para reconocer CPUs nuevas.
4. **Tipo de memoria** admitido (DDR4 o DDR5).

Según cómo se hace el contacto, los encapsulados se dividen en:

| Tipo | Dónde están los pines | Ejemplo de uso |
|---|---|---|
| **LGA** | En el socket de la placa | Intel de sobremesa y, actualmente, también AMD AM5 |
| **PGA** | En el propio procesador | AMD AM4 |
| **BGA** | Soldado a la placa (no se sustituye) | Portátiles y equipos compactos |

<figure markdown="1">
  ![Parte inferior de un procesador AMD con una cuadrícula de pines](assets/cpu/cpu_pga_pines.jpg)
  <figcaption>Parte inferior de un procesador de tipo PGA (AMD Phenom X4): los pines están en la CPU. Autor: Liam McSherry, CC BY-SA 3.0.</figcaption>
</figure>

### 9.2. Criterios de elección según uso

| Uso | Prioridades |
|---|---|
| **Ofimática y navegación** | Gráfica integrada, buen rendimiento por núcleo, bajo consumo y ruido |
| **Juegos** | Buen rendimiento por núcleo y frecuencia, y una gráfica dedicada potente |
| **Edición de vídeo y render** | Muchos núcleos e hilos, caché y refrigeración capaz |
| **Virtualización y servidores** | Muchos núcleos, soporte de virtualización, memoria ECC y capacidad de RAM |
| **Equipos compactos y portátiles** | TDP bajo, eficiencia y refrigeración sencilla |

Consulta la [Guía para elegir procesador (Anexo 4)](../../A4/teoria/A4-Guia-para-elegir-procesador.md).

### 9.3. Instalación, pasta térmica y disipador

1. Apaga el equipo y desconéctalo de la corriente; usa **pulsera antiestática**.
2. Alinea la CPU con las marcas del socket (triángulo, muescas) y colócala **sin forzar**.
3. Cierra el mecanismo del socket.
4. Aplica una **capa fina de pasta térmica** y monta el disipador con el apriete indicado.
5. Conecta el ventilador a la cabecera de CPU de la placa.

<figure markdown="1">
  ![Procesador de portátil con pasta térmica sobre el die y, al lado, el disipador de cobre con restos de pasta](assets/cpu/pasta_termica.jpg)
  <figcaption>Procesador y disipador de un portátil con la pasta térmica ya aplicada. Autor: Jyothis, CC BY-SA 3.0.</figcaption>
</figure>

### 9.4. Monitorización y diagnóstico

Para vigilar la CPU se usan herramientas como **HWiNFO**, **CPU-Z**, el **Administrador de tareas** o el propio **Setup** del firmware. Permiten ver el modelo, la frecuencia, la temperatura, el consumo y la carga de cada núcleo.

### 9.5. Problemas comunes y soluciones

| Síntoma | Causa probable | Solución |
|---|---|---|
| Se apaga o se ralentiza bajo carga | Sobrecalentamiento o *throttling* | Revisar disipador, pasta térmica y flujo de aire |
| No arranca con una CPU nueva | Firmware antiguo o socket incompatible | Actualizar el firmware o comprobar la compatibilidad |
| No arranca tras montar la CPU | Pines doblados o CPU mal asentada | Revisar el socket y recolocar |
| Temperaturas muy altas desde el inicio | Disipador mal apretado, sin pasta o con pasta seca | Remontar el disipador y renovar la pasta térmica |
| La CPU no encaja en el socket | Socket incompatible | Comprobar la compatibilidad antes de montar; no forzar nunca |
| Ventilador de CPU parado o ruidoso | Conexión incorrecta o suciedad | Comprobar la cabecera CPU_FAN y limpiar el polvo |

---

## 10. Prácticas de laboratorio

### 10.1. Identificar la CPU con CPU-Z/HWiNFO

Instala CPU-Z o HWiNFO y anota: modelo, socket, número de núcleos e hilos, frecuencia base y de turbo, tamaño de las cachés L1, L2 y L3, y juego de instrucciones.

### 10.2. Interpretar especificaciones

Busca en la web del fabricante la ficha de un procesador y localiza: núcleos e hilos, frecuencias, caché, TDP, socket, memoria admitida y gráfica integrada. Explica con tus palabras qué significa cada dato.

### 10.3. Comparar rendimiento

Ejecuta una herramienta de *benchmark* con un solo hilo y con todos los hilos. Anota las puntuaciones y explica por qué difieren (single-thread frente a multi-thread).

### 10.4. Monitorizar temperatura y consumo

Con HWiNFO u otra herramienta, anota la temperatura, la frecuencia y el consumo de la CPU en reposo y bajo carga. Identifica si aparece *throttling*.

### 10.5. Configurar la BIOS/UEFI

Entra en el Setup y localiza las opciones de la CPU: virtualización, perfiles de memoria, ahorro de energía y control de ventiladores. Comprueba que la virtualización está activada.

---

## Vídeos recomendados

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/Q3F3UGSNiNY" title="Cómo se hace un microprocesador" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Cómo se fabrica un microprocesador</strong> (Cómo Se Hace?).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/9SPMP5XolHA" title="Cómo se hace un microprocesador a partir del silicio" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Del silicio al circuito integrado</strong> (Fabricando).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/-URf73z9tKY" title="La CPU: UC, ALU y las fases de ejecución de una instrucción" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>La CPU: unidad de control, ALU y fases de ejecución</strong> (Aprende conmigo Informática).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/Jm46yR3WyaQ" title="Qué son los núcleos, hilos, GHz y caché de una CPU" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Núcleos, hilos, GHz y caché</strong> explicados fácil (VILDO).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/A621YkxaejY" title="HyperThreading, ¿deberías desactivarlo?" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Hyper-Threading</strong>: qué es y si conviene desactivarlo (Voltre).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/e6kAV8nneNU" title="Qué es el TDP" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Qué es el TDP</strong> (DeepCool Peru).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/keKNvaB4D-w" title="Cómo colocar pasta térmica" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Cómo colocar la pasta térmica</strong> (Edu Camps).</p>
  </div>
</div>

---

## 11. Resumen, glosario y autoevaluación

### 11.1. Ideas clave

- El **microprocesador** ejecuta las instrucciones de los programas. Se compone de unidad de control, ALU, FPU, registros y caché.
- La **GPU** es muy buena en cálculos paralelos y la **NPU** en inteligencia artificial; la CPU coordina el conjunto.
- El **ciclo de instrucción** tiene cinco fases: fetch, decode, read, execute y writeback. El *prefetch* es una técnica de optimización, no una fase.
- El **pipeline**, la ejecución superescalar y fuera de orden y la predicción de saltos hacen más trabajo por ciclo (mayor IPC).
- La **caché** (L1, L2, L3) reduce las esperas a la RAM; cuanto más cerca de la CPU, más rápida y más pequeña.
- Un **núcleo** es físico y un **hilo** es una línea de ejecución. **Hyper-Threading** y **SMT** ofrecen dos hilos lógicos por núcleo sin duplicar la potencia.
- La CPU moderna **integra** la controladora de memoria, las líneas PCIe y, a veces, la GPU y la NPU.
- Los juegos de instrucciones principales son **x86-64**, **ARM** y **RISC-V**.
- La seguridad es cosa de la CPU, el firmware y el sistema operativo: el **microcódigo** y las actualizaciones corrigen vulnerabilidades como Spectre y Meltdown.
- El **TDP** es una referencia térmica, no el consumo máximo. Dimensiona la fuente para todo el equipo.
- Ante un procesador, comprueba **socket, chipset, firmware y memoria** antes de comprar o montar.

### 11.2. Glosario de siglas

| Sigla | Significado |
|---|---|
| **CPU** | *Central Processing Unit*, unidad central de proceso |
| **GPU** | *Graphics Processing Unit*, unidad de procesamiento gráfico |
| **NPU** | *Neural Processing Unit*, unidad de procesamiento neuronal |
| **SoC** | *System on a Chip*, sistema en un chip |
| **ALU** | *Arithmetic Logic Unit*, unidad aritmético-lógica |
| **FPU** | *Floating Point Unit*, unidad de coma flotante |
| **PC / IP** | *Program Counter / Instruction Pointer*, contador de programa |
| **SP** | *Stack Pointer*, puntero de pila |
| **IPC** | *Instructions Per Cycle*, instrucciones por ciclo |
| **ISA** | *Instruction Set Architecture*, juego de instrucciones |
| **CISC / RISC** | *Complex / Reduced Instruction Set Computer* |
| **SMT** | *Simultaneous Multithreading*, multihilo simultáneo |
| **NUMA** | *Non-Uniform Memory Access*, acceso no uniforme a memoria |
| **IMC** | *Integrated Memory Controller*, controladora de memoria integrada |
| **PCH** | *Platform Controller Hub*, chipset de Intel |
| **DMI** | *Direct Media Interface*, enlace CPU-chipset de Intel |
| **UPI** | *Ultra Path Interconnect*, enlace entre CPU de servidores Intel |
| **IHS** | *Integrated Heat Spreader*, tapa metálica del procesador |
| **LGA / PGA / BGA** | *Land / Pin / Ball Grid Array*, tipos de encapsulado |
| **TDP** | *Thermal Design Power*, potencia térmica de diseño |
| **PL1 / PL2** | *Power Limit 1 y 2*, límites de potencia de Intel |
| **PPT** | *Package Power Tracking*, límite de potencia de AMD |
| **Tjmax** | Temperatura máxima de la unión (*junction temperature*) |
| **ACPI** | *Advanced Configuration and Power Interface*, estándar de gestión de energía |
| **NX / DEP** | *No eXecute* / *Data Execution Prevention* |
| **TPM** | *Trusted Platform Module*, módulo de plataforma segura |
| **ECC** | *Error Correcting Code*, memoria con corrección de errores |
| **VT-x / AMD-V** | Extensiones de virtualización de Intel y de AMD |
| **IOMMU / VT-d** | Unidad que gestiona el acceso de los dispositivos a la memoria en virtualización |
| **SR-IOV** | *Single Root I/O Virtualization*, un dispositivo que se presenta como varios virtuales |

### 11.3. Cuestionario

1. ¿Qué diferencia hay entre una CPU, una GPU y una NPU? Pon un ejemplo de tarea para cada una.
2. Enumera las fases del ciclo de instrucción y explica qué ocurre en cada una.
3. ¿Por qué decimos que el *prefetch* no es una fase del ciclo de instrucción?
4. ¿Qué mejora el *pipeline* y qué ocurre cuando falla la predicción de un salto?
5. ¿Qué función cumple la memoria caché y qué diferencia hay entre la L1 y la L3?
6. Explica la diferencia entre un núcleo y un hilo.
7. Una CPU de 6 núcleos con Hyper-Threading, ¿cuántos procesadores lógicos mostrará el sistema? ¿Rinde el doble que sin él?
8. ¿Qué ventajas aporta tener la controladora de memoria integrada en la CPU?
9. ¿Por qué NVMe no es un bus?
10. ¿Qué diferencia hay entre RISC y CISC? Pon un ejemplo de cada uno.
11. ¿Qué son Spectre y Meltdown y cómo se mitigan?
12. ¿Qué es el TDP y por qué no equivale al consumo máximo real?
13. Un equipo funciona bien un rato y después baja mucho su rendimiento y se vuelve ruidoso. ¿Qué ocurre y qué revisarías?
14. ¿Qué cuatro cosas debes comprobar para saber si una CPU es compatible con una placa base?

### 11.4. Actividades propuestas

- Identifica el modelo, los núcleos y los hilos de la CPU de un equipo con el Administrador de tareas o con herramientas como CPU-Z o HWiNFO.
- Monitoriza la temperatura, la frecuencia y el consumo en reposo y bajo carga, y anota las diferencias.
- Localiza en una placa el socket de la CPU, el tipo de contacto (LGA, PGA…) y la cabecera del ventilador de CPU.
- Interpreta las especificaciones de un procesador de la web del fabricante.
- Compara el rendimiento con un solo hilo y con todos los hilos usando una herramienta de *benchmark*.
- Revisa en el Setup la configuración de la CPU: virtualización, perfiles de memoria y ahorro de energía.
- Simula el montaje de una CPU con su disipador: explica paso a paso cómo aplicar la pasta térmica.

---

## Fuentes, créditos y derechos

Los contenidos de terceros (imágenes y vídeos) pertenecen a sus autores y se incluyen con fines educativos. Los esquemas SVG y los diagramas Mermaid son de elaboración propia.

**Imágenes**

| Imagen | Autoría y licencia | Fuente |
|---|---|---|
| Oblea de silicio con procesadores Intel 486 | Bill Smith, CC BY 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:486_Wafer.jpg) |
| Plano del chip del Intel 4004 | Wolfgang Stief, CC0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intel_4004_Chip_Layout_(29983532570).jpg) |
| Die del procesador Intel 286 | rasimick, CC BY 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intel_286_CPU_-_Die_shot_20100311.jpg) |
| Parte inferior de un AMD Phenom X4 (PGA) | Liam McSherry, CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AMD_Phenom_X4_9750_(Underside).JPG) |
| Pasta térmica en un procesador y su disipador | Jyothis, CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Thermal_compound_Applied.JPG) |

**Vídeos de YouTube**

- Cómo Se Hace?: [Cómo se hace un microprocesador (proceso en fábrica)](https://www.youtube.com/watch?v=Q3F3UGSNiNY)
- Fabricando: [Cómo se hace un microprocesador a partir del silicio](https://www.youtube.com/watch?v=9SPMP5XolHA)
- Aprende conmigo Informática: [La CPU: UC, ALU y las fases de ejecución de una instrucción](https://www.youtube.com/watch?v=-URf73z9tKY)
- VILDO: [Qué son los núcleos, hilos, GHz y caché de un CPU](https://www.youtube.com/watch?v=Jm46yR3WyaQ)
- Voltre: [HyperThreading, ¿deberías desactivarlo?](https://www.youtube.com/watch?v=A621YkxaejY)
- DeepCool Peru: [¿Qué es el TDP?](https://www.youtube.com/watch?v=e6kAV8nneNU)
- Edu Camps: [Cómo colocar pasta térmica](https://www.youtube.com/watch?v=keKNvaB4D-w)

**Documentación consultada**

- Documentación pública de Intel y AMD sobre arquitectura, Hyper-Threading y SMT, y gestión de energía.
- Especificación ACPI sobre los estados de energía P y C.
- Wikipedia: historia del microprocesador y del Intel 4004.

**Fecha de actualización:** 18/12/2026
