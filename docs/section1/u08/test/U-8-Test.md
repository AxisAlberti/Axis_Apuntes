---
title: "U8 - Test de autoevaluación"
description: "Test de autoevaluación de la unidad U8"
summary: "Test de autoevaluación de la unidad U8"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-12-18
icon: "material/help-circle-outline"
categories:
    - "MON"
tags:
    - "test"
---

# U8 - Test de autoevaluación

Este test te permite comprobar lo que has aprendido de la unidad **Microprocesadores**. Las respuestas se corrigen al momento y puedes repetirlo las veces que quieras.

<!-- mkdocs-quiz intro -->

<quiz>
¿Qué es un microprocesador?
- [x] Un circuito integrado que interpreta y ejecuta las instrucciones de los programas
- [ ] Un dispositivo que almacena los archivos de forma permanente
- [ ] Un programa que gestiona los recursos del equipo
- [ ] Un conector para la tarjeta gráfica

Es el componente que realiza el procesamiento en el equipo.
</quiz>

<quiz>
¿Sobre qué material se fabrica un microprocesador?
- [ ] Sobre una lámina de cobre sin más
- [x] Sobre una oblea de silicio
- [ ] Sobre una placa de plástico transparente
- [ ] Sobre un disco magnético

Sobre ella se crean los transistores del circuito integrado.
</quiz>

<quiz>
¿Qué función cumplen los transistores de un procesador?
- [ ] Almacenan los documentos del usuario
- [ ] Enfrían el procesador
- [x] Actúan como interruptores que representan los valores binarios 0 y 1
- [ ] Convierten la corriente alterna en continua

Combinándolos se realizan los cálculos y las decisiones.
</quiz>

<quiz>
¿Qué es el IHS de un procesador?
- [ ] El chip de silicio donde están los transistores
- [ ] El zócalo de la placa base
- [ ] El módulo de memoria RAM
- [x] La tapa metálica que protege el die y reparte el calor hacia el disipador

Es la superficie sobre la que se apoya el disipador.
</quiz>

<quiz>
¿Qué es el die de un procesador?
- [x] El chip de silicio donde están los transistores
- [ ] La pasta térmica entre CPU y disipador
- [ ] El ventilador de la CPU
- [ ] La pila de la placa base

Se encapsula sobre un sustrato y se protege con el IHS.
</quiz>

<quiz>
¿Qué diferencia general hay entre una CPU y una GPU?
- [ ] La CPU solo procesa imágenes y la GPU solo texto
- [x] La CPU tiene pocos núcleos potentes y flexibles y la GPU muchos núcleos simples para cálculos en paralelo
- [ ] La GPU es siempre más lenta en todas las tareas
- [ ] No hay ninguna diferencia

Se complementan en el sistema.
</quiz>

<quiz>
¿Para qué se usa principalmente una NPU?
- [ ] Para almacenar archivos
- [ ] Para conectar la red
- [x] Para acelerar tareas de inteligencia artificial con bajo consumo
- [ ] Para regular el voltaje de la placa

Se emplea en el reconocimiento de voz o el desenfoque de fondo.
</quiz>

<quiz>
¿Qué ventaja tiene una GPU integrada en la CPU?
- [ ] Supera siempre a cualquier gráfica dedicada
- [ ] Elimina la necesidad de memoria RAM
- [ ] Permite prescindir del procesador
- [x] Reduce el coste, el consumo y el tamaño del equipo

Es suficiente para ofimática y vídeo.
</quiz>

<quiz>
¿Cuál es el orden correcto de las fases del ciclo de instrucción?
- [x] Fetch, decodificación, lectura de operandos, ejecución y escritura
- [ ] Escritura, ejecución, decodificación y fetch
- [ ] Ejecución, fetch, escritura y decodificación
- [ ] Decodificación, escritura, fetch y ejecución

La CPU repite este ciclo continuamente.
</quiz>

<quiz>
¿Qué ocurre en la fase de fetch?
- [ ] Se guarda el resultado en un registro
- [x] Se obtiene la instrucción de la memoria, normalmente de la caché
- [ ] Se interpreta qué operación hay que hacer
- [ ] Se realiza la operación aritmética

Es la primera fase del ciclo.
</quiz>

<quiz>
¿Qué hace la unidad de control de la CPU?
- [ ] Guarda los datos de forma permanente
- [ ] Realiza todos los cálculos con decimales
- [x] Interpreta las instrucciones y coordina al resto de bloques
- [ ] Convierte la imagen en señal de vídeo

Indica qué unidades deben actuar en cada momento.
</quiz>

<quiz>
¿Con qué tipo de números trabaja la FPU?
- [ ] Únicamente con texto
- [ ] Con direcciones de memoria exclusivamente
- [ ] Con señales de red
- [x] Con números en coma flotante, es decir, con decimales

Es fundamental en gráficos 3D, ciencia y edición de vídeo.
</quiz>

<quiz>
¿Qué son los registros de una CPU?
- [x] Pequeñas memorias rapidísimas dentro del núcleo que guardan los datos en uso
- [ ] Los módulos de RAM de la placa
- [ ] Los archivos de registro del sistema operativo
- [ ] Los puertos USB del frontal

Son el nivel más rápido de la jerarquía de memoria.
</quiz>

<quiz>
¿Qué indica el contador de programa (PC o IP)?
- [ ] El número de programas instalados
- [x] La dirección de la siguiente instrucción que se va a ejecutar
- [ ] La temperatura de la CPU
- [ ] El tiempo que lleva encendido el equipo

Avanza con cada instrucción salvo que haya un salto.
</quiz>

<quiz>
¿Qué es el prefetch?
- [ ] La primera fase obligatoria del ciclo de instrucción
- [ ] Un tipo de conector de la placa
- [x] Una técnica que carga datos o instrucciones en la caché antes de que se pidan
- [ ] Un programa de limpieza del disco

No es una fase del ciclo de instrucción.
</quiz>

<quiz>
¿Qué permite el pipeline o segmentación de la CPU?
- [ ] Ejecutar una sola instrucción cada vez hasta terminarla
- [ ] Aumentar la capacidad del disco
- [ ] Apagar los núcleos que no se usan
- [x] Solapar las fases de varias instrucciones, como en una cadena de montaje

Así se aprovechan mejor los bloques de la CPU.
</quiz>

<quiz>
¿Para qué sirve la predicción de saltos?
- [x] Para adivinar qué camino tomará una decisión del programa y no detener el pipeline
- [ ] Para predecir cuándo se apagará el equipo
- [ ] Para calcular la temperatura futura
- [ ] Para elegir el mejor sistema operativo

Si falla, se pierde parte del trabajo adelantado.
</quiz>

<quiz>
¿En qué consiste la ejecución fuera de orden?
- [ ] En ejecutar las instrucciones al azar y sin control
- [x] En ejecutar antes las instrucciones que ya tienen sus datos, sin esperar al orden del programa
- [ ] En ejecutar cada instrucción dos veces
- [ ] En omitir las instrucciones difíciles

Los resultados se confirman en el orden correcto.
</quiz>

<quiz>
¿Por qué existe la memoria caché en la CPU?
- [ ] Porque la RAM no existe en los equipos modernos
- [ ] Porque la caché guarda los archivos de forma permanente
- [x] Porque la RAM es mucho más lenta que la CPU y la caché reduce las esperas
- [ ] Porque sustituye al disco duro

Guarda los datos de uso frecuente cerca del núcleo.
</quiz>

<quiz>
¿Cuál es la caché más rápida y pequeña?
- [ ] La L2
- [ ] La L3
- [ ] La RAM
- [x] La L1

Está dentro de cada núcleo.
</quiz>

<quiz>
¿Qué es un acierto de caché (cache hit)?
- [x] Que el dato buscado está en la caché y se obtiene al instante
- [ ] Que el dato no está y hay que buscarlo en la RAM
- [ ] Que la caché se ha borrado
- [ ] Que la CPU se ha apagado

Evita ir a la RAM.
</quiz>

<quiz>
¿En qué se basa el principio de localidad que aprovecha la caché?
- [ ] En que cada dato se usa una sola vez
- [x] En que los programas tienden a reutilizar datos cercanos o recientes
- [ ] En que los programas solo usan datos del disco
- [ ] En que la CPU no necesita memoria

Por eso conviene mantenerlos cerca de la CPU.
</quiz>

<quiz>
¿Qué es un núcleo de un procesador?
- [ ] Un hilo lógico de ejecución
- [ ] Un módulo de memoria RAM
- [x] Una unidad de procesamiento física e independiente dentro de la CPU
- [ ] Un conector de alimentación

Puede ejecutar instrucciones de forma autónoma.
</quiz>

<quiz>
¿Qué ventaja ofrece un procesador multinúcleo?
- [ ] Elimina la necesidad de sistema operativo
- [ ] Duplica la capacidad del disco
- [ ] Hace que la RAM sea no volátil
- [x] Puede ejecutar varias tareas realmente a la vez

Cada núcleo puede ejecutar un proceso o hilo distinto.
</quiz>

<quiz>
¿Qué es un hilo (thread)?
- [x] Una línea de ejecución dentro de un proceso
- [ ] Un cable que une dos componentes
- [ ] Un tipo de memoria caché
- [ ] Un núcleo físico adicional

Un proceso puede dividirse en varios hilos.
</quiz>

<quiz>
¿Quién decide en qué núcleo se ejecuta cada hilo?
- [ ] El usuario mediante la pantalla
- [x] El planificador del sistema operativo
- [ ] La fuente de alimentación
- [ ] El disco duro

La CPU ejecuta lo que se le asigna.
</quiz>

<quiz>
¿Qué es Hyper-Threading?
- [ ] Un tipo de refrigeración líquida
- [ ] Un conector de la placa
- [x] La tecnología de Intel que permite que cada núcleo físico ejecute dos hilos a la vez
- [ ] Un formato de módulo de RAM

El sistema ve dos núcleos lógicos por cada físico.
</quiz>

<quiz>
¿Cómo se llama de forma genérica la técnica de ejecutar varios hilos por núcleo, usada también por AMD?
- [ ] DMI
- [ ] IHS
- [ ] TPM
- [x] SMT (Simultaneous Multithreading)

Hyper-Threading es el nombre que le da Intel.
</quiz>

<quiz>
¿Qué gestiona la controladora de memoria integrada (IMC)?
- [x] El acceso directo de la CPU a los módulos de RAM
- [ ] El acceso a los discos ópticos
- [ ] La imagen que se muestra en el monitor
- [ ] La alimentación de la placa

Reduce la latencia frente a un northbridge externo.
</quiz>

<quiz>
¿Qué debe comprobarse primero para saber si una CPU es compatible con una placa base?
- [ ] Que ambas sean del mismo color
- [x] Que el socket de la CPU coincida con el de la placa
- [ ] Que la caja tenga ventanas
- [ ] Que el monitor sea compatible

Después se comprueban el chipset, el firmware y la memoria.
</quiz>

<quiz>
¿Qué ocurrió con las funciones del antiguo northbridge en las CPU modernas?
- [x] Gran parte, como la controladora de memoria y las líneas PCIe, se integraron en el procesador
- [ ] Desaparecieron sin sustituto
- [ ] Pasaron a la fuente de alimentación
- [ ] Se trasladaron al monitor

Mejora el rendimiento y simplifica la placa.
</quiz>

<quiz>
¿Qué aporta hoy el chipset (PCH) a la placa?
- [ ] El procesamiento principal de los programas
- [x] Más conexiones, como USB, SATA, red y líneas PCIe adicionales
- [ ] El almacenamiento de los archivos
- [ ] La refrigeración de la CPU

Se comunica con la CPU mediante un enlace dedicado.
</quiz>

<quiz>
¿Cómo se llama el enlace entre la CPU y el chipset en las plataformas Intel?
- [ ] HDMI
- [ ] SATA
- [x] DMI
- [ ] UPI

Es el enlace dedicado entre ambos.
</quiz>

<quiz>
¿Qué relación hay entre NVMe y PCIe?
- [ ] NVMe es el conector físico y PCIe el protocolo
- [ ] Son el mismo concepto con distinto nombre
- [ ] NVMe es un tipo de memoria RAM
- [x] NVMe es un protocolo que viaja sobre el bus PCIe

NVMe no es un bus.
</quiz>

<quiz>
¿Qué es Infinity Fabric?
- [x] Una interconexión de AMD que une las partes internas de la CPU
- [ ] Un tipo de memoria caché
- [ ] Un sistema de archivos
- [ ] Un conector de la fuente

No es un bus de entrada y salida genérico.
</quiz>

<quiz>
¿Qué caracteriza a una arquitectura RISC?
- [ ] Un conjunto muy amplio de instrucciones complejas
- [x] Un conjunto de instrucciones simples y de tamaño regular
- [ ] Un único tipo de instrucción
- [ ] Ausencia de instrucciones

ARM y RISC-V son ejemplos.
</quiz>

<quiz>
¿Qué fabricantes usan la arquitectura x86-64 en PC?
- [ ] Solo Apple
- [ ] Solo fabricantes de móviles
- [x] Intel y AMD
- [ ] Ninguno

Es la arquitectura más extendida en ordenadores de sobremesa y portátiles.
</quiz>

<quiz>
¿Qué destaca de las CPU con arquitectura ARM?
- [ ] Su incompatibilidad total con cualquier sistema
- [ ] Que solo existen en servidores
- [ ] Que no usan transistores
- [x] Su gran eficiencia energética, por lo que dominan en móviles

También se usan en portátiles y servidores.
</quiz>

<quiz>
¿Qué es RISC-V?
- [x] Un juego de instrucciones abierto y libre
- [ ] Una marca de placa base
- [ ] Un tipo de memoria
- [ ] Un sistema operativo

Cualquiera puede diseñar procesadores con él.
</quiz>

<quiz>
¿Para qué sirven las extensiones SSE y AVX?
- [ ] Para conectar periféricos USB
- [x] Para el cálculo vectorial, aplicando la misma operación a muchos datos a la vez
- [ ] Para enfriar el procesador
- [ ] Para cambiar el idioma del sistema

Aceleran cálculos multimedia, científicos y de IA.
</quiz>

<quiz>
¿Qué acelera la extensión AES-NI?
- [ ] La lectura de discos ópticos
- [ ] La velocidad de la RAM
- [x] El cifrado y descifrado con el algoritmo AES
- [ ] La carga de la pila

Mejora el rendimiento de las tareas de cifrado.
</quiz>

<quiz>
¿Qué permiten las extensiones Intel VT-x y AMD-V?
- [ ] Aumentar el número de núcleos físicos
- [ ] Convertir la CPU en una GPU
- [ ] Sustituir a la memoria RAM
- [x] Ejecutar máquinas virtuales con menos sobrecarga

Conviene tenerlas activadas en el Setup.
</quiz>

<quiz>
¿Qué conviene comprobar si una máquina virtual va muy lenta?
- [x] Que la virtualización esté activada en el Setup del firmware
- [ ] El color de la caja
- [ ] El tipo de teclado
- [ ] La longitud del cable de red

Puede venir desactivada de fábrica.
</quiz>

<quiz>
¿Para qué sirve el bit NX o DEP?
- [ ] Para aumentar la frecuencia de la CPU
- [x] Para impedir que se ejecute código desde zonas de memoria reservadas a datos
- [ ] Para borrar la caché
- [ ] Para cambiar el socket

Dificulta ciertos ataques.
</quiz>

<quiz>
¿Qué es el microcódigo de una CPU?
- [ ] Un tipo de refrigerante
- [ ] Un conector de la placa
- [x] Un conjunto de instrucciones internas que puede actualizarse para corregir errores o vulnerabilidades
- [ ] Un formato de disco

Llega con el firmware o el sistema operativo.
</quiz>

<quiz>
¿Qué fueron Spectre y Meltdown?
- [ ] Dos modelos de procesador
- [ ] Dos tipos de memoria caché
- [ ] Dos marcas de disipador
- [x] Vulnerabilidades de CPU que aprovechaban técnicas de optimización como la ejecución especulativa

Se mitigan con actualizaciones de microcódigo, firmware y sistema operativo.
</quiz>

<quiz>
¿Qué ventaja ofrece la memoria ECC en servidores?
- [x] Detecta y corrige errores de memoria
- [ ] Duplica la frecuencia de la CPU
- [ ] Elimina la necesidad de caché
- [ ] Hace la RAM no volátil

Mejora la fiabilidad en entornos profesionales.
</quiz>

<quiz>
¿Qué indica la frecuencia de un procesador, medida en GHz?
- [ ] La capacidad de almacenamiento
- [x] Los ciclos de reloj que realiza por segundo
- [ ] El número de núcleos
- [ ] El tamaño del disipador

No es lo único que determina el rendimiento.
</quiz>

<quiz>
¿Qué significa IPC en un procesador?
- [ ] Intel Processor Cooler
- [ ] Interfaz de Puertos de la CPU
- [x] Las instrucciones que ejecuta en cada ciclo de reloj
- [ ] Integrated Power Cable

Junto con la frecuencia determina el rendimiento.
</quiz>

<quiz>
¿Qué es el TDP de un procesador?
- [ ] El consumo exacto máximo del procesador
- [ ] La temperatura mínima de funcionamiento
- [ ] La velocidad de la RAM compatible
- [x] Una referencia térmica del calor que la refrigeración debe poder disipar

No equivale al consumo máximo real.
</quiz>

<quiz>
¿Qué hace el modo turbo de un procesador?
- [x] Sube temporalmente la frecuencia por encima de la base si hay margen térmico y de potencia
- [ ] Reduce siempre la frecuencia
- [ ] Apaga el equipo cada hora
- [ ] Aumenta la capacidad de la RAM

Lo gestiona el propio procesador.
</quiz>

<quiz>
¿Qué es el thermal throttling?
- [ ] Un aumento de la frecuencia por el calor
- [x] La bajada automática de frecuencia para proteger la CPU de un exceso de temperatura
- [ ] Un tipo de pasta térmica
- [ ] Un fallo del disco duro

Reduce el rendimiento pero evita daños.
</quiz>

<quiz>
¿Qué son los C-states?
- [ ] Estados de máximo rendimiento
- [ ] Tipos de memoria caché
- [x] Estados de reposo de la CPU cuando no ejecuta instrucciones, cada vez más profundos
- [ ] Versiones del sistema operativo

C0 es el estado activo.
</quiz>

<quiz>
¿Cómo se debe dimensionar la fuente de alimentación de un equipo?
- [ ] Solo según el TDP de la CPU
- [ ] Según el color de la caja
- [ ] Sin considerar la gráfica
- [x] Para el consumo de todo el equipo, no solo para el TDP de la CPU, y con un margen

La gráfica y los demás componentes también consumen.
</quiz>

<quiz>
¿Dónde están los pines en un procesador de tipo LGA?
- [x] En el socket de la placa base, no en el procesador
- [ ] En el procesador
- [ ] En el disipador
- [ ] En la fuente

La CPU tiene contactos planos.
</quiz>

<quiz>
¿Qué debe hacerse al colocar una CPU en el socket?
- [ ] Presionarla con fuerza hasta que encaje
- [x] Alinearla con las marcas del socket y colocarla sin forzar
- [ ] Colocarla al revés para probar
- [ ] Mojar los contactos

Forzarla puede doblar pines o dañar el socket.
</quiz>

<quiz>
¿Qué cantidad de pasta térmica se recomienda aplicar entre la CPU y el disipador?
- [ ] Una capa muy gruesa que rebose el procesador
- [ ] Ninguna, porque no es necesaria
- [x] Una capa fina, suficiente para cubrir las imperfecciones
- [ ] Un adhesivo que pegue la CPU a la placa

Un exceso no mejora la refrigeración.
</quiz>

<quiz>
¿Qué causa es probable si un equipo se apaga o se ralentiza bajo carga?
- [ ] Un exceso de espacio libre en disco
- [ ] Un teclado inalámbrico
- [ ] Un fondo de escritorio pesado
- [x] Un sobrecalentamiento por disipador mal montado, pasta seca o polvo

Conviene revisar la refrigeración.
</quiz>

<quiz>
¿Qué herramienta permite identificar el modelo y las características de una CPU?
- [x] CPU-Z o HWiNFO
- [ ] Un editor de texto
- [ ] Un reproductor de música
- [ ] Una hoja de cálculo

Muestran núcleos, frecuencias, cachés y más.
</quiz>

<quiz>
¿Por qué un hilo lógico no equivale a un núcleo físico?
- [ ] Porque un hilo lógico es más rápido que un núcleo
- [x] Porque los hilos de un mismo núcleo comparten sus unidades de ejecución y no se duplica la potencia
- [ ] Porque los hilos lógicos no existen
- [ ] Porque cada hilo tiene su propia caché L3

La mejora depende de la aplicación.
</quiz>

<!-- mkdocs-quiz results -->

**Fecha de actualización:** 18/12/2026
