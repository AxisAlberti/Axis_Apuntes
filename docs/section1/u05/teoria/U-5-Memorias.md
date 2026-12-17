---
title: "U5 - Memorias"
description: "Tipos de memorias: caché, RAM, ROM, flash y su evolución hasta NVMe"
summary: "Caché, RAM, ROM y derivadas, flash y NVMe"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-02-10
icon: "material/file-document-outline"
permalink: /mm/u05/memorias
categories:
    - "MON"
tags:
    - "memoria"
    - "RAM"
    - "ROM"
    - "caché"
    - "flash"
    - "NVMe"
---

En este tema se estudian las **memorias** de un equipo informático: las cachés del procesador, la **RAM**, las memorias de solo lectura (**ROM**) y sus derivadas, la memoria **flash** y la evolución que llevó de la ROM a las unidades **NVMe**. La RAM se desarrolla con más detalle porque es el componente que un técnico instala y sustituye con más frecuencia.

## Objetivos de aprendizaje

- Distinguir memorias volátiles y no volátiles, estáticas y dinámicas, síncronas y asíncronas.
- Explicar la jerarquía de memoria y el papel de la caché L1, L2 y L3.
- Describir cómo trabaja la RAM y elegir módulos DDR compatibles con la placa.
- Configurar y comprobar la RAM: canales, SPD, XMP/EXPO y diagnóstico básico.
- Reconocer los tipos de ROM, la memoria flash y las celdas NAND.
- Explicar la evolución de la ROM hasta NVMe y diferenciar M.2, NVMe y PCIe.

---

## 1. Conceptos previos: volatilidad, memoria estática y dinámica, síncrona y asíncrona

Antes de estudiar cada memoria conviene dominar cuatro ideas que se usarán durante todo el tema.

### 1.1. Volatilidad

La **volatilidad** indica si una memoria conserva su contenido cuando se le quita la alimentación eléctrica.

- **Memoria volátil:** pierde los datos al apagar el equipo. Es el caso de la **RAM** y de las **cachés** de la CPU. Se usa como espacio de trabajo temporal.
- **Memoria no volátil:** conserva los datos sin energía. Es el caso de la **ROM**, la memoria **flash**, los **SSD** y los discos duros. Se usa para guardar programas y datos de forma permanente.

### 1.2. Memoria estática y memoria dinámica

Las memorias volátiles se construyen de dos formas distintas:

| | **Estática (SRAM)** | **Dinámica (DRAM)** |
|---|---|---|
| **Cómo guarda un bit** | Con un circuito de varios transistores que mantiene su estado mientras hay corriente. | Con una carga eléctrica en un **condensador**, controlada por un transistor. |
| **Refresco** | No lo necesita. | Sí: el condensador se descarga y hay que **refrescarlo** cada pocos milisegundos. |
| **Velocidad** | Muy alta. | Menor. |
| **Tamaño de la celda y coste** | Celda grande y cara. | Celda pequeña y barata, lo que permite grandes capacidades. |
| **Uso** | Cachés de la CPU. | Memoria principal (RAM). |

El **refresco** consiste en leer periódicamente cada fila de la memoria y volver a escribirla antes de que el condensador pierda su carga. Mientras se refresca una fila, no se puede usar, lo que añade una pequeña pérdida de rendimiento.

### 1.3. Memoria asíncrona y memoria síncrona

Esta clasificación indica **cómo se coordina la memoria con el resto del sistema**.

- **Asíncrona:** no usa el reloj del sistema. La memoria responde a las señales de control cuando llegan y tarda un tiempo propio en entregar el dato. La CPU debe esperar sin saber exactamente en qué momento llegará. Eran asíncronas las primeras DRAM, como **FPM** y **EDO**.
- **Síncrona:** trabaja con la **señal de reloj** del bus. Las órdenes se capturan en los flancos del reloj y se sabe en qué ciclo llegarán los datos, lo que permite encadenar peticiones y enviar datos en ráfagas. La **SDRAM** (*Synchronous DRAM*) y todas las generaciones **DDR** son síncronas.

<figure markdown="1">
  ![Comparación de una memoria asíncrona, que responde a una señal de control con un tiempo de espera propio, y una síncrona, cuyos datos cambian en los instantes marcados por la señal de reloj](assets/memoria/sincrona_asincrona.svg)
  <figcaption>Memoria asíncrona frente a memoria síncrona. Esquema propio.</figcaption>
</figure>

### 1.4. Resumen de la clasificación

<figure markdown="1">
  ![Árbol de clasificación de las memorias en volátiles, con estáticas y dinámicas síncronas y asíncronas, y no volátiles](assets/memoria/clasificacion_memorias.svg)
  <figcaption>Clasificación de las memorias según su volatilidad, su tecnología y su sincronización. Esquema propio.</figcaption>
</figure>

La **RAM** de un equipo actual es una memoria **volátil, dinámica y síncrona** (DDR SDRAM). La **caché** de la CPU es **volátil y estática** (SRAM). Las memorias **ROM y flash** son **no volátiles**.

---

## 2. Jerarquía de memoria

La RAM se sitúa entre la caché de la CPU y el almacenamiento. Es un punto de equilibrio entre **velocidad** y **capacidad**.

<figure markdown="1">
  ![Pirámide de la jerarquía de memoria con nueve niveles, desde los registros hasta el almacenamiento en la nube, con el tipo de memoria, el tiempo de acceso aproximado y si es volátil](assets/memoria/jerarquia_memoria.svg)
  <figcaption>Jerarquía de memoria y almacenamiento, de los registros a la nube. Esquema propio.</figcaption>
</figure>

### 2.1. Niveles de la jerarquía, incluidas las cachés de red y la nube

Cuanto más arriba está un nivel, más **rápido, pequeño y caro por byte** es. Cuanto más abajo, más **lento, grande y barato**. Las cifras de tiempo son órdenes de magnitud y dependen del modelo y de la red.

| Nivel | Memoria | Ejemplos | Tiempo de acceso (orden de magnitud) | Volátil |
|---|---|---|---|---|
| 1 | Registros | Registros de la CPU | Menos de un nanosegundo | Sí |
| 2 | Caché L1, L2 y L3 | SRAM dentro del procesador | Nanosegundos | Sí |
| 3 | Memoria principal | RAM (DDR, LPDDR) | Decenas de nanosegundos | Sí |
| 4 | Almacenamiento local | SSD NVMe, SSD SATA, disco duro | Microsegundos (SSD) a milisegundos (disco duro) | No |
| 5 | Cachés de red y de sincronización | Caché del navegador, copia local de OneDrive o Google Drive, servidores CDN | Milisegundos | No |
| 6 | Almacenamiento en la nube | Servicios de archivos y almacenamiento de objetos | Decenas de milisegundos o más, según la conexión | No |

El **almacenamiento en la nube** no es una memoria física del equipo, sino un servicio remoto al que se accede por red. Por eso ocupa la base de la pirámide: tiene capacidad casi ilimitada, pero su acceso depende de la conexión. Para acercar los datos al usuario se usan **cachés intermedias**:

- **Caché del navegador:** guarda en el disco local imágenes y ficheros de las páginas visitadas para no descargarlos de nuevo.
- **CDN** (*Content Delivery Network*): red de servidores que guardan copias de contenido cerca del usuario.
- **Clientes de sincronización:** conservan en el equipo una copia de los archivos usados con frecuencia y descargan el resto cuando se piden.

En todos los niveles se repite la misma idea: guardar cerca lo que se usa más, aprovechando la **localidad** de los accesos: los programas tienden a volver a usar los datos que acaban de usar y a leer datos que están cerca de los anteriores (se detalla en el apartado 3.2).

---

## 3. Memoria caché

La **caché** es una memoria muy rápida y de poca capacidad que guarda copias de los datos y las instrucciones que la CPU usa con más frecuencia. Así se evita esperar a la RAM, que es mucho más lenta que el procesador.

### 3.1. Niveles L1, L2 y L3

```mermaid
flowchart TD
    subgraph N1["Núcleo 1"]
        A1["Caché L1"] --> B1["Caché L2"]
    end
    subgraph N2["Núcleo 2"]
        A2["Caché L1"] --> B2["Caché L2"]
    end
    B1 --> C["Caché L3 compartida"]
    B2 --> C
    C --> D["Memoria RAM"]
    D --> E["Almacenamiento"]
```

- **L1:** la más pequeña y rápida. Está dentro de cada núcleo y se divide en una parte para **instrucciones** y otra para **datos**.
- **L2:** algo mayor y más lenta. Suele ser privada de cada núcleo (o de un grupo de núcleos).
- **L3:** la mayor y más lenta de las tres. Normalmente la comparten varios núcleos. En el apartado 3.3 se explica cómo la organizan Intel y AMD.

### 3.2. Cómo funciona: aciertos, fallos y localidad

- **Acierto** (*hit*): el dato pedido está en la caché y se entrega enseguida.
- **Fallo** (*miss*): el dato no está, se busca en el nivel siguiente (L2, L3 o RAM) y se guarda una copia en la caché.
- La caché funciona porque los programas cumplen el principio de **localidad**: usan datos que acaban de usar (**localidad temporal**) o datos cercanos en memoria (**localidad espacial**).
- Cuando la caché se llena, se **expulsa** algún dato para hacer sitio.
- En un procesador con varios núcleos, el hardware mantiene la **coherencia** entre cachés para que todos los núcleos vean el mismo valor de un dato.

### 3.3. La caché de la CPU en Intel y AMD

Tanto Intel como AMD usan **SRAM** para las cachés L1, L2 y L3 y organizan la jerarquía en esos tres niveles, pero han repartido de forma distinta qué cachés son **privadas** (de un solo núcleo) y cuáles **compartidas** (usadas por varios núcleos).

- **Caché privada:** acceso rápido y sin interferencias entre núcleos, pero puede repetir datos y desaprovechar capacidad.
- **Caché compartida:** aprovecha mejor la capacidad y facilita que los núcleos compartan datos, pero los núcleos compiten por ella y su latencia es algo mayor.

#### Organización histórica

| Época | Intel | AMD |
|---|---|---|
| Primeros procesadores de doble núcleo (2005-2007) | **Core 2 Duo**, con la L2 **compartida** por los dos núcleos (*Smart Cache*). | **Athlon 64 X2**, con L1 y L2 **privadas** por núcleo. |
| 2007-2010 | **Nehalem** (Core i7, 2008): L1 y L2 privadas y **L3 compartida e inclusiva** (contiene también lo que hay en L1 y L2). | **Phenom** (K10): L1 y L2 privadas y **L3 compartida** que actúa como caché **víctima** (recibe lo que se expulsa de las cachés de cada núcleo). |
| 2011-2013 | Esquema de Nehalem: L1 y L2 privadas y L3 compartida por todos los núcleos. | **Bulldozer** (FX): cada **módulo** de dos núcleos comparte la caché de instrucciones L1 y la L2; la L1 de datos es privada por núcleo; la L3 es compartida. |
| Desde 2017 | Se mantiene el esquema de L1 y L2 privadas y L3 compartida. | **Zen**: L1 y L2 privadas por núcleo y L3 compartida por grupos de núcleos (CCX y después CCD). |

!!! note "Aclaración importante"
    Dicho con rigor: AMD **no** ha compartido las tres cachés entre todos los núcleos. En AMD, las L1 y L2 han sido privadas en Athlon 64 X2, Phenom y Zen; la excepción es Bulldozer, donde cada módulo de dos núcleos compartía la L2 y la caché de instrucciones. El caso de la **L2 compartida** es el de **Intel** con Core 2 Duo, y lo que cambió desde Nehalem es que ambos fabricantes pasaron a **L3 compartida**.

#### ¿Qué supone en rendimiento cada técnica?

- **L2 compartida (Intel Core 2):** si un núcleo necesita más caché que el otro, puede usar más cantidad. Además, los dos núcleos intercambian datos sin salir al bus. Como inconveniente, tiene más latencia y los núcleos compiten por ella. En los análisis de la época, Core 2 Duo obtenía mejor rendimiento en la mayoría de las pruebas, mientras que Athlon 64 X2 compensaba con un controlador de memoria integrado de menor latencia.
- **L1 y L2 privadas (AMD Athlon 64 X2, Phenom y Zen):** el acceso es rápido y predecible, aunque la capacidad no se reparte entre núcleos.
- **L3 inclusiva (Intel Nehalem):** simplifica la coherencia entre núcleos, porque basta consultar la L3, a costa de duplicar datos que ya están en L1 y L2.
- **L3 víctima o no inclusiva (AMD Phenom y Zen):** no duplica datos, por lo que la capacidad útil es mayor.
- **L2 y L1 de instrucciones compartidas por módulo (AMD Bulldozer):** reducían tamaño y coste del chip, pero obligaban a los dos núcleos del módulo a competir por ellas, lo que penalizó el rendimiento por núcleo.

#### Diferencias actuales

| Aspecto | Intel (Core Ultra, serie 200S) | AMD (Ryzen 9000, Zen 5) |
|---|---|---|
| **Núcleos** | Híbridos: núcleos **P** (rendimiento) y núcleos **E** (eficiencia). | Núcleos iguales en el escritorio (existen variantes compactas en otros productos). |
| **L2** | Privada en cada núcleo P (3 MB en Lion Cove). En los núcleos E, **compartida** por cada grupo de cuatro (4 MB). | **Privada** en cada núcleo (1 MB). |
| **L3** | **Una sola** L3 compartida por todos los núcleos del chip. | Una L3 compartida por cada **CCD** de ocho núcleos (32 MB); el chip con dos CCD tiene **dos** L3 separadas. |
| **Caché apilada** | No existe un equivalente directo en el escritorio. | **3D V-Cache**: añade 64 MB de L3 extra a un CCD en los modelos X3D. |
| **Consecuencia** | Todos los núcleos comparten la misma L3. | Un núcleo accede con poca latencia a la L3 de su CCD, pero no a la del otro CCD. |

Las cifras corresponden a la generación indicada y cambian en cada modelo; hay que consultar la ficha del procesador concreto.

#### Coincidencias actuales

- Ambos usan **SRAM** en las cachés de la CPU y **DRAM** en la memoria principal.
- Ambos tienen tres niveles, con **L1 y L2 pegadas al núcleo** y **L3 compartida**.
- La **L1** se divide en una caché de **instrucciones** y otra de **datos**.
- Ambos usan **prebúsqueda** (*prefetch*) para traer datos antes de que se pidan.
- Ambos mantienen la **coherencia** entre núcleos con protocolos específicos para que todos vean los mismos datos.
- Ambos tienden a **aumentar la L3**, porque las cargas como los juegos o las bases de datos se benefician de una caché grande.

---

## 4. Concepto y vocabulario esencial

La **memoria RAM** es la **memoria principal** del sistema. Es **rápida** y **volátil**: guarda datos y programas en uso, pero se pierde al apagar el equipo. Su objetivo es dar a la CPU un espacio de trabajo inmediato para evitar depender del almacenamiento (mucho más lento).

### 4.1. Vocabulario fundamental

| Término | Definición |
|---|---|
| **RAM** | Memoria temporal de trabajo del sistema. |
| **DRAM** | Tipo de RAM basada en condensadores que necesita refresco. |
| **DDR** | Tecnología de SDRAM (DRAM síncrona) que transfiere datos en ambos flancos del reloj (*Double Data Rate*). |
| **MT/s** | Mega transferencias por segundo (medida habitual en DDR). |
| **Timings o latencias** | Tiempos de acceso (CL, tRCD, tRP, tRAS) que afectan al rendimiento. |
| **Prefetch** | Cantidad de datos que se preparan internamente por cada acceso. |
| **SPD** | Chip EEPROM con los parámetros del módulo para la configuración automática. |
| **XMP / EXPO** | Perfiles de memoria preconfigurados para ajustar parámetros en BIOS. |
| **Canal de memoria** | Camino de datos entre la CPU y la RAM. |
| **Rank** | Conjunto lógico de chips que se accede como una unidad. |
| **Bank / Bank Group** | Subdivisiones internas que permiten paralelismo de accesos. |
| **ECC** | Memoria con corrección de errores (habitualmente corrige errores de un bit y detecta los de dos; reduce fallos en servidores). |
| **UDIMM / RDIMM** | Módulos sin registro (UDIMM) o con registro/buffer (RDIMM); los RDIMM se usan en servidores por estabilidad y capacidad. |
| **DIMM / SO-DIMM** | Formatos físicos de módulos de memoria. |
| **QVL** | Lista de compatibilidad validada por el fabricante de la placa. |

---

## 5. Módulos de memoria y formatos físicos

Los módulos de RAM se fabrican en distintos formatos. En sobremesa se usan **DIMM** y en portátiles **SO-DIMM**. Cada generación tiene muescas y pines específicos para evitar incompatibilidades.

<figure markdown="1">
  ![](assets/ram/ram_slots_motherboard.jpg)
  <figcaption>Ranuras DIMM en una placa base. Fuente: Wikimedia Commons.</figcaption>
</figure>

<figure markdown="1">
 ![](assets/ram/ddr4_dimm.jpg)
 <figcaption>Módulo DIMM DDR4. Fuente: Wikimedia Commons.</figcaption>
</figure>

<figure markdown="1">
 ![](assets/ram/ddr5_module.jpg)
 <figcaption>Módulo DDR5 UDIMM. Fuente: Wikimedia Commons.</figcaption>
</figure>

<figure markdown="1">
  ![Dos caras de un módulo DDR5 UDIMM de 16 GB junto a una regla: una cara con los chips de memoria y el circuito de alimentación, y la otra sin chips](assets/ram/ddr5_udimm_escala.jpg)
  <figcaption>Módulo DDR5 UDIMM por sus dos caras, con una regla de 10 cm como escala. Se aprecia el circuito de alimentación (PMIC) en el centro. Fuente: Wikimedia Commons.</figcaption>
</figure>

<figure markdown="1">
  ![Módulo de memoria DDR5 de formato SO-DIMM para portátil, con etiqueta negra y la muesca desplazada en los contactos](assets/ram/ddr5_sodimm_kingston.jpg)
  <figcaption>Módulo DDR5 en formato SO-DIMM, el tamaño reducido que se usa en portátiles. Fuente: Wikimedia Commons.</figcaption>
</figure>

<figure markdown="1">
 ![](assets/ram/sodimm_modules.jpg)
 <figcaption>Ejemplos de módulos SO-DIMM. Fuente: Wikimedia Commons.</figcaption>
</figure>

### 5.1. Partes de un módulo de memoria

El siguiente esquema representa un módulo **DDR5 con registro y buffers de datos** (tipo **LRDIMM**), propio de servidores. Un módulo doméstico (UDIMM) es más sencillo: no tiene RCD ni buffers de datos. Los rótulos de la imagen están en inglés.

<figure markdown="1">
  ![Esquema de un módulo DDR5 para servidor con chips DRAM, RCD, PMIC, buffers de datos, dos canales y controlador de memoria](assets/ram/partes_modulo_ddr5.webp)
  <figcaption>Partes de un módulo de memoria DDR5 para servidor.</figcaption>
</figure>

| Parte (en la imagen) | Qué es y para qué sirve |
|---|---|
| **DRAM** | Chips que guardan los datos mientras el equipo está encendido. Necesitan refrescarse continuamente. |
| **Rank** (rango) | Grupo de chips que trabajan a la vez, como una sola unidad. Un módulo puede tener uno o varios; la llave del esquema es una simplificación. |
| **Bank Groups** (grupos de bancos) | Divisiones **internas de cada chip** DRAM. Permiten preparar varios accesos casi a la vez. |
| **RCD** (*Registering Clock Driver*) | Chip que recibe las órdenes, las direcciones y el reloj, y los reparte a los chips DRAM. Alivia la carga eléctrica del controlador. |
| **PMIC** (*Power Management Integrated Circuit*) | Chip que regula los voltajes que necesita el módulo. En DDR5 va en el propio módulo y no en la placa base. |
| **DB** (*Data Buffers*, buffers de datos) | Chips intermedios por los que pasan los datos. Permiten montar módulos de mucha capacidad manteniendo la estabilidad. |
| **Channel 1 y Channel 2** (canal 1 y 2) | En DDR5 cada módulo se divide en **dos subcanales** independientes, que pueden atender peticiones distintas. No equivale a tener dos módulos en *dual channel*. |
| **Command Signal** (señal de órdenes) | Indica la operación que se debe realizar: leer, escribir, refrescar, etc. |
| **Control Signal** (señal de control) | Selecciona y activa los chips que deben atender cada orden. |
| **CLK** (reloj) | Señal que sincroniza todas las operaciones. |
| **Memory Controller** (controlador de memoria) | Circuito que gestiona las lecturas y escrituras. No está en el módulo: normalmente va integrado en la CPU. |
| **Contactos** (franja amarilla) | Pines que conectan el módulo con la ranura de la placa base. |

<figure markdown="1">
  ![Vista ampliada del circuito de gestión de alimentación de un módulo DDR5, con el chip central rodeado de condensadores y bobinas](assets/ram/ddr5_pmic.jpg)
  <figcaption>Circuito de alimentación (PMIC) de un módulo DDR5: el chip central, con las bobinas y los condensadores que regulan el voltaje. Fuente: Wikimedia Commons.</figcaption>
</figure>

---

## 6. Cómo trabaja la RAM: bancos, filas y ráfagas

La DRAM se organiza internamente en una matriz de **bancos**, **filas** y **columnas**. Cada banco es como un “bloque” independiente de memoria, y dentro de cada banco hay miles de filas y columnas. Para acceder a un dato, la RAM realiza un proceso en dos pasos:

1. **Activar una fila (row activation):** se carga el contenido de una fila completa en un pequeño buffer interno.
2. **Acceder a la columna:** una vez la fila está activa, se lee o escribe la columna concreta que se necesita.

Este proceso explica por qué **repetir accesos dentro de la misma fila** es más rápido que saltar entre filas distintas: abrir y cerrar filas tiene coste de tiempo (latencias como tRCD o tRP).

Para mejorar la eficiencia, la RAM usa:

- **Prefetch:** trae más datos de los que se piden en un solo acceso. Por ejemplo, DDR4 y DDR5 trabajan con bloques de datos que facilitan lecturas continuas.
- **Ráfagas (burst):** una vez abierta la fila, se envían varios datos consecutivos sin necesidad de reabrir la fila, aprovechando el acceso ya activado.
- **Paralelismo entre bancos:** mientras un banco se prepara, otro puede estar leyendo, lo que reduce tiempos de espera.

En resumen, la RAM es rápida cuando **se accede a datos cercanos** (misma fila/banco) y más lenta cuando hay muchos saltos entre filas. Por eso el rendimiento real depende tanto de cómo el sistema operativo y los programas organizan los datos en memoria.

#### Esquema: cómo se lee un dato

Podemos imaginar un banco como una **estantería**: cada **fila** es un cajón, cada **columna** es una carpeta dentro del cajón y el **buffer de fila** es la mesa donde se deja el cajón abierto.

```mermaid
flowchart TD
    A["1. La CPU pide un dato"] --> B["2. El controlador de memoria<br/>localiza banco, fila y columna"]
    B --> C{"3. ¿Está ya abierta<br/>esa fila en el banco?"}
    C -- "Sí (rápido)" --> F["5. Leer la columna<br/>en el buffer de fila"]
    C -- "No, el banco está libre" --> E["4. Activar la fila:<br/>se copia al buffer (tRCD)"]
    C -- "No, hay otra fila abierta (lento)" --> D["Cerrar la fila anterior<br/>(precarga, tRP)"]
    D --> E
    E --> F
    F --> G["6. Enviar una ráfaga de datos<br/>consecutivos (tras la latencia CL)"]
    G --> H["7. La CPU recibe los datos"]
```

| En la estantería | En la memoria RAM |
|---|---|
| Elegir una estantería | Seleccionar el **banco** |
| Sacar un cajón y ponerlo en la mesa | **Activar la fila** |
| Coger una carpeta del cajón abierto | **Leer la columna** |
| Coger varias carpetas seguidas | **Ráfaga** (*burst*) |
| Guardar el cajón para sacar otro | **Precarga** (cerrar la fila) |

---

### 6.1. Tabla comparativa de generaciones DDR

La siguiente tabla resume datos clave de **todas las generaciones DDR**. Los valores son **estándares o rangos habituales** (pueden variar por fabricante o plataforma).

| Generación | Pines DIMM | Voltaje estándar | Tasa de transferencia JEDEC (MT/s) | Capacidad habitual por módulo (ejemplos) |
|---|---:|---:|---:|---|
| DDR (DDR1) | 184 | 2,5 V | 200–400 | hasta 1 GB |
| DDR2 | 240 | 1,8 V | 400–1066 | 512 MB–4 GB |
| DDR3 | 240 | 1,5 V / 1,35 V | 800–2133 | hasta 16 GB |
| DDR4 | 288 | 1,2 V | 1600–3200 | 2–32 GB (UDIMM) |
| DDR5 | 288 | 1,1 V | 4800–6400 | 8–48 GB (UDIMM) |

---

## 7. Generaciones DDR y compatibilidad

Cada generación de DDR mejora rendimiento y eficiencia, pero **no es compatible físicamente** con la anterior. Por eso es importante elegir el tipo correcto según la placa base.

| Generación | Rasgo clave | Compatibilidad |
|---|---|---|
| DDR3 | Menor consumo que DDR2 | No compatible con DDR4/DDR5 |
| DDR4 | Mejor eficiencia y densidad | No compatible con DDR5 |
| DDR5 | Nuevas mejoras internas y subcanales | No compatible con DDR4 |

<figure markdown="1">
  ![Comparación de la posición de las muescas en módulos RIMM, SDRAM, DDR, DDR2, DDR3 y DDR4](assets/ram/ddr_generaciones.jpg)
  <figcaption>Posición de las muescas según el tipo de módulo: A) RAMBUS, B) SDRAM, C) DDR, D) DDR2, E) DDR3 y F) DDR4. Fuente: Wikimedia Commons.</figcaption>
</figure>

---

## 8. Rendimiento práctico: capacidad, canales y perfiles

> **MT/s no es lo mismo que MHz.** En DDR se transfieren dos datos por ciclo de reloj, por lo que la frecuencia de reloj del bus es la mitad de la tasa de transferencia. Por ejemplo, DDR4-3200 trabaja a 1600 MHz y alcanza 3200 MT/s.

El rendimiento real no depende solo de la velocidad, sino de tres factores principales:

- **Capacidad:** cuanto mayor es, menos depende el sistema del disco.
- **Canales:** usar dos módulos compatibles en **dual channel** mejora el ancho de banda.
- **Perfiles (XMP/EXPO):** permiten aplicar ajustes validados desde BIOS. En la práctica son **perfiles preconfigurados** que guardan frecuencias, latencias y voltajes probados por el fabricante del módulo. Activarlos en BIOS/UEFI evita tener que introducir manualmente cada parámetro y reduce errores de configuración. En equipos de sobremesa es común ver varios perfiles (por ejemplo, uno “básico” y otro de mayor rendimiento), y conviene elegir el que sea compatible con la placa y el procesador. Si el sistema no es estable, se recomienda volver al perfil estándar (JEDEC) o bajar a un perfil intermedio.

**Ejemplo práctico (pasos generales en BIOS/UEFI):**

1. Entrar en BIOS/UEFI (tecla típica: Supr, F2 o F10 al arrancar).
2. Ir a la sección **AI Tweaker / OC / Memory** (el nombre varía según el fabricante).
3. Localizar la opción **XMP** (Intel) o **EXPO** (AMD).
4. Seleccionar **Perfil 1** (o el recomendado por el fabricante del módulo).
5. Guardar cambios y reiniciar.

Si al reiniciar aparecen inestabilidades o reinicios, volver a BIOS y seleccionar **perfil estándar JEDEC** o reducir el perfil a uno inferior.

<figure markdown="1">
  ![](assets/ram/dual_channel_slots.jpg)
  <figcaption>Ejemplo de ranuras para doble canal. Fuente: Wikimedia Commons.</figcaption>
</figure>

### 8.1. Dual, triple y quad channel (explicación práctica)

El **modo multicanal** aumenta el ancho de banda de la memoria al permitir que la CPU acceda a **varios canales en paralelo**. Esto es especialmente útil en cargas intensivas (juegos, edición de vídeo, virtualización o análisis de datos).

- **Single channel:** la memoria trabaja en un solo canal. Es la situación típica con un único módulo. El rendimiento es correcto, pero el ancho de banda es el mínimo disponible.
- **Dual channel:** al instalar dos módulos iguales en ranuras específicas, la controladora accede a **dos canales simultáneos**. En muchos casos se observa una mejora real en tareas que usan mucha RAM.
- **Triple channel:** usado en algunas plataformas antiguas de alto rendimiento (por ejemplo, Intel X58 con zócalo LGA 1366). Requiere tres módulos iguales y un chipset/controladora compatible. Su ventaja es aumentar el ancho de banda frente a dual.
- **Quad channel:** habitual en estaciones de trabajo y servidores. Requiere cuatro módulos compatibles y ofrece el mayor ancho de banda del grupo, ideal para tareas profesionales o científicas.

**Recomendaciones prácticas:**

- Instala módulos **idénticos** en capacidad y velocidad (por ejemplo, 2x16 GB) para asegurar el modo multicanal.
- Respeta el **orden de ranuras** indicado por la placa (suelen venir marcadas con colores o manual).
- Si mezclas módulos distintos, la placa puede bajar la velocidad a la del módulo más lento o desactivar el multicanal.
- En portátiles, el modo dual puede activarse con **dos módulos** o con módulos “soldados + ampliación” si la plataforma lo soporta.

---

## 9. SPD y configuración automática

Cada módulo incluye un chip **SPD** (EEPROM) con los parámetros estándar JEDEC y, opcionalmente, perfiles **XMP/EXPO**. La BIOS/UEFI lee estos datos y ajusta la memoria de forma automática.

---

## 10. ECC y fiabilidad

La memoria **ECC** habitualmente detecta y corrige errores de un bit, y detecta errores de dos bits. Se usa sobre todo en servidores y equipos críticos. Para que funcione es necesario que **CPU, placa y módulos** sean compatibles. Muchas placas de consumo no ofrecen soporte ECC, por lo que conviene consultar el manual.

<figure markdown="1">
  ![Cuatro módulos de memoria DDR4 ECC registrada para servidor](assets/ram/rdimm_ecc.jpg)
  <figcaption>Módulos DDR4 ECC registrados (RDIMM) para servidor. Fuente: Wikimedia Commons.</figcaption>
</figure>

---

## 11. Memorias ROM y derivadas

La **ROM** (*Read Only Memory*) es una memoria **no volátil**: conserva su contenido sin alimentación. Se diseñó para guardar programas que no cambian, como el **firmware** (BIOS/UEFI) de un dispositivo. Con el tiempo aparecieron variantes que se pueden programar y borrar.

### 11.1. Tipos de ROM

| Tipo | Cómo se programa | ¿Se puede borrar? | Uso típico |
|---|---|---|---|
| **ROM de máscara** | En la fábrica, al fabricar el chip. | No. | Series grandes de dispositivos con programa fijo. |
| **PROM** | Una sola vez, por el usuario, con un programador. | No. | Pequeñas series y prototipos. |
| **EPROM** | Con un programador. | Sí, con luz **ultravioleta** a través de una ventana de cuarzo. | BIOS antiguas y microcontroladores. |
| **EEPROM** | Eléctricamente, en el propio equipo. | Sí, eléctricamente y por posiciones. | Pequeños ajustes y configuraciones. |
| **Flash** | Eléctricamente. | Sí, eléctricamente y **por bloques**. | BIOS/UEFI, memorias USB, tarjetas y SSD. |

<figure markdown="1">
  ![Microcontrolador Intel C8751H visto sin tapa, con el circuito integrado y los hilos de conexión a las patillas](assets/memoria/microcontrolador_eprom.jpg)
  <figcaption>Circuito integrado de un microcontrolador Intel C8751H, que incorpora memoria EPROM. Fuente: Wikimedia Commons.</figcaption>
</figure>

### 11.2. La memoria flash

La **flash** es una evolución de la EEPROM: se borra por **bloques**, lo que la hace más rápida y barata. Cada celda guarda la información como carga eléctrica atrapada en una **puerta flotante**.

<figure markdown="1">
  ![Esquema de una celda de memoria flash con puerta de control, puerta flotante, fuente, drenador y sustrato](assets/memoria/celda_puerta_flotante.svg)
  <figcaption>Celda de puerta flotante de una memoria flash. Esquema propio.</figcaption>
</figure>

Existen dos tipos principales:

| | NOR | NAND |
|---|---|---|
| **Acceso** | Aleatorio, por posiciones; permite ejecutar código directamente. | Por páginas y bloques. |
| **Densidad y coste** | Menor densidad y más cara por bit. | Mayor densidad y más barata por bit. |
| **Uso típico** | Firmware y BIOS/UEFI. | Memorias USB, tarjetas y SSD. |

<figure markdown="1">
  ![Chip de memoria flash SPI de ocho patillas soldado en una placa base de portátil, junto a la serigrafía SPI](assets/memoria/chip_flash_spi_bios.jpg)
  <figcaption>Chip de memoria flash SPI que guarda el firmware de una placa base. Fuente: Wikimedia Commons.</figcaption>
</figure>

#### Celdas SLC, MLC, TLC y QLC

Una celda NAND puede guardar uno o varios bits según los niveles de carga que distinga:

| Tipo | Bits por celda | Capacidad y precio | Resistencia al desgaste y velocidad |
|---|---|---|---|
| **SLC** | 1 | Menor capacidad y más caro. | La mayor. |
| **MLC** | 2 | Intermedio. | Alta. |
| **TLC** | 3 | Más capacidad y más barato. | Media. |
| **QLC** | 4 | La mayor capacidad y el menor precio. | La menor. |

Cuantos más bits por celda, más barato es almacenar un dato, pero la memoria se desgasta antes y se escribe más despacio. La flash admite un **número limitado de ciclos de escritura**, por lo que los SSD incorporan un controlador que reparte las escrituras (*wear leveling*) y la orden **TRIM**.

#### 3D NAND

Para aumentar la capacidad sin aumentar el tamaño del chip, los fabricantes **apilan las celdas en capas**. Esta técnica se llama **3D NAND** y es la que usan los SSD actuales.

<figure markdown="1">
  ![Esquema de la arquitectura 3D NAND con las capas de celdas apiladas, las líneas de bit y de palabra y los canales verticales](assets/memoria/3DNAND2.webp)
  <figcaption>Arquitectura 3D NAND: las celdas se apilan en capas verticales. Los rótulos están en inglés.</figcaption>
</figure>

---

## 12. Evolución de la ROM hasta las unidades NVMe

```mermaid
flowchart LR
    A["ROM de máscara"] --> B["PROM<br/>1956"]
    B --> C["EPROM<br/>1971"]
    C --> D["EEPROM<br/>años 70"]
    D --> E["Flash<br/>1984-1988"]
    E --> F["SSD SATA"]
    F --> G["NVMe<br/>2011"]
```

1. **ROM de máscara y PROM:** la ROM de máscara se programa en la fábrica y no se puede cambiar. La **PROM**, que el usuario programa una sola vez, se remonta a **1956**, cuando Wen Tsing Chow la concibió para el ordenador de a bordo de un misil.
2. **EPROM (1971):** **Dov Frohman**, de Intel, inventó la primera memoria reprogramable, y Intel lanzó la **1702** en 1971. Había que exponer el chip a luz ultravioleta para borrarlo.
3. **EEPROM (años 70):** se borra y se escribe eléctricamente sin sacar el chip, aunque despacio y con poca capacidad. Hubo prototipos en Japón en 1972, y la patente de **Eli Harari** sobre la EEPROM de puerta flotante se solicitó en 1977. Las fuentes no coinciden en el año exacto del primer producto comercial de Intel (entre 1978 y 1980).
4. **Flash (1984-1988):** **Fujio Masuoka**, de Toshiba, la presentó en 1984 (tipo NOR) y presentó la NAND en 1987 o 1988, según la fuente. Intel lanzó el primer chip NOR comercial en **1988**. Borra por bloques, es rápida y de gran capacidad. Sustituyó a las EPROM en las BIOS y dio lugar a las memorias USB y las tarjetas.
5. **SSD SATA:** se agrupan chips flash NAND con un controlador y se conectan por la interfaz SATA, pensada para discos mecánicos. La interfaz limita su velocidad.
6. **SSD NVMe (2011):** se conectan directamente por **PCIe**, sin pasar por SATA, y usan un protocolo creado para la flash. La versión 1.0 de la especificación NVM Express se publicó el **1 de marzo de 2011**.

Las fechas de la invención de la EEPROM y de la NAND varían según la fuente porque se distingue entre la idea, la presentación en un congreso y el producto comercial.

<figure markdown="1">
  ![SSD de 2,5 pulgadas de formato SATA abierto, con su placa de circuito pequeña junto a la carcasa metálica](assets/memoria/ssd_sata_interior.jpg)
  <figcaption>Interior de un SSD SATA de 2,5 pulgadas: la carcasa es casi todo espacio vacío. Fuente: Wikimedia Commons.</figcaption>
</figure>

---

## 13. NVMe

### 13.1. ¿Qué es NVMe?

**NVMe** (*Non-Volatile Memory Express*) es un **protocolo** de comunicación para SSD que viaja sobre el bus **PCIe**. La versión 1.0 de su especificación se publicó el 1 de marzo de 2011. No es un tipo de memoria ni un conector: la memoria sigue siendo flash NAND.

Conviene distinguir tres conceptos:

| Concepto | Qué es |
|---|---|
| **M.2** | El **formato y el conector** de la unidad. |
| **NVMe** | El **protocolo** con el que el SSD recibe las órdenes. |
| **PCIe** | El **bus** por el que viajan los datos. |

Un SSD M.2 puede ser SATA o NVMe, así que hay que comprobar el protocolo y no solo el formato.

### 13.2. Ventajas frente a SATA y AHCI

- **PCIe en lugar de SATA:** una unidad NVMe suele usar cuatro líneas PCIe, por lo que supera con mucho el máximo de SATA III (unos 600 MB/s). Con PCIe 4.0 x4 el máximo teórico ronda los 7,9 GB/s.
- **Más órdenes en paralelo:** AHCI se diseñó para discos mecánicos, con una sola cola de órdenes. NVMe admite muchas colas, lo que aprovecha mejor el paralelismo de la flash.
- **Menor latencia.**

<figure markdown="1">
  ![SSD NVMe de formato M.2 2280 con la muesca de la clave M junto a los contactos](assets/memoria/ssd_nvme_m2.jpg)
  <figcaption>SSD NVMe de formato M.2 2280 con clave M. Fuente: Wikimedia Commons.</figcaption>
</figure>

### 13.3. Claves del conector M.2

La posición de las muescas indica qué interfaces lleva el conector y evita conectar una unidad incompatible.

<figure markdown="1">
  ![Claves del conector M.2 con la posición de las muescas y las interfaces de cada una](assets/memoria/m2_claves.svg)
  <figcaption>Claves del conector M.2 y las interfaces que lleva cada una. Esquema propio.</figcaption>
</figure>

### 13.4. Consideraciones de instalación

- Comprobar que la ranura M.2 admite **NVMe** y no solo SATA, y qué **versión de PCIe** y cuántas líneas ofrece.
- Algunas ranuras M.2 **comparten líneas** con puertos SATA u otras ranuras: consulta el manual de la placa.
- Las unidades rápidas pueden calentarse y **reducir su velocidad**; conviene usar el disipador de la placa.
- Fijar la unidad con su tornillo para que no quede suelta.

---

## 14. Comparativa de tecnologías de memoria

| Tecnología | ¿Volátil? | Velocidad | Capacidad típica | Uso |
|---|---|---|---|---|
| **SRAM** | Sí | Muy alta | Pequeña | Cachés de la CPU |
| **DRAM** | Sí | Alta | Media | Memoria principal |
| **ROM, PROM y EPROM** | No | Media | Muy pequeña | Programas fijos antiguos |
| **EEPROM** | No | Baja | Muy pequeña | Pequeños ajustes |
| **Flash NOR** | No | Media (lectura rápida) | Pequeña | Firmware y BIOS/UEFI |
| **Flash NAND (SSD SATA)** | No | Media-alta | Alta | Almacenamiento |
| **Flash NAND (SSD NVMe)** | No | Muy alta | Alta | Almacenamiento rápido |

---

## 15. Compatibilidad e instalación de la RAM (checklist)

- Verifica el **tipo DDR** compatible con la placa.
- Comprueba el **formato físico** (DIMM o SO-DIMM).
- Instala módulos en ranuras recomendadas para **dual channel**.
- Activa **XMP/EXPO** si el sistema lo soporta.
- Revisa la **QVL** del fabricante para evitar incompatibilidades.

---

## 16. Diagnóstico básico de problemas de RAM

Síntomas frecuentes:
- El equipo no arranca.
- Se reconoce menos memoria de la instalada.
- Aparecen reinicios o errores aleatorios.

Pasos típicos:
1. Probar módulos por separado.
2. Cambiar de ranura.
3. Revisar compatibilidad y ajustes en BIOS.
4. Comprobar la memoria con [MemTest86](https://www.memtest86.com/).
5. Con el equipo apagado y desenchufado, limpiar los contactos con alcohol isopropílico y dejar que se sequen.

---

## 17. Resumen final

- La RAM es la memoria principal y es **volátil**.
- El formato del módulo y el tipo DDR deben ser compatibles con la placa.
- El **dual channel** mejora el rendimiento.
- **SPD, XMP y EXPO** simplifican la configuración.
- La **caché** (SRAM) está dentro de la CPU y reduce la espera a la RAM; las memorias de **solo lectura** evolucionaron de ROM a flash.
- **NVMe** es el protocolo de los SSD sobre PCIe: la memoria sigue siendo flash NAND y **M.2** es solo el formato.

---

## 18. Referencias

- Crucial – What is RAM and what does RAM do?: https://www.crucial.com/articles/about-memory/support-what-does-computer-memory-do
- JEDEC – SPD (Serial Presence Detect) announcement: https://www.businesswire.com/news/home/20200302005918/en/JEDEC-Announces-Publication-of-a-New-Serial-Presence-Detect-Device
- Intel – XMP (Extreme Memory Profile): https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html
- AMD – EXPO (Extended Profiles for Overclocking): https://www.amd.com/en/products/processors/technologies/expo.html
- Wikipedia – DDR‑SDRAM (tabla comparativa de generaciones DDR): https://de.wikipedia.org/wiki/DDR-SDRAM
- Wikipedia – DDR SDRAM (pines y capacidad máxima por módulo): https://es.wikipedia.org/wiki/DDR_SDRAM
- Wikipedia – DDR3 SDRAM (DIMM 240 pines y módulos hasta 16 GiB): https://es.wikipedia.org/wiki/DDR3_SDRAM
- Intelligent Memory – DDR2 módulos (capacidades típicas): https://www.intelligentmemory.com/products/dram-modules/ddr2
- Intelligent Memory – DDR4 módulos (capacidades típicas UDIMM): https://www.intelligentmemory.com/products/dram-modules/ddr4
- Wikipedia – Memoria caché: https://es.wikipedia.org/wiki/Memoria_caché
- Wikipedia – Memoria de solo lectura: https://es.wikipedia.org/wiki/Memoria_de_sólo_lectura
- Wikipedia – Memoria flash: https://es.wikipedia.org/wiki/Memoria_flash
- NVM Express – Especificaciones: https://nvmexpress.org/specifications/
- Computer History Museum – 1971, ROM programable reutilizable (EPROM): https://www.computerhistory.org/siliconengine/reusable-programmable-rom-introduces-iterative-design-flexibility/
- Intel – Historia de la EPROM: https://www.intel.com/content/www/us/en/history/virtual-vault/articles/eprom.html
- IEEE Milestones – EEPROM de puerta flotante (1976-1978): https://ethw.org/Milestones:The_Floating_Gate_EEPROM,_1976_-_1978
- IEEE Spectrum – Memoria flash NAND de Toshiba: https://spectrum.ieee.org/chip-hall-of-fame-toshiba-nand-flash-memory
- Wikipedia – NVM Express (versión 1.0, 1 de marzo de 2011): https://en.wikipedia.org/wiki/NVM_Express
- Wikipedia – Programmable ROM (PROM, 1956): https://en.wikipedia.org/wiki/Programmable_ROM
- Tom's Hardware – Análisis del Core 2 Duo (L2 compartida) frente al Athlon 64 X2 (cachés privadas): https://www.tomshardware.com/reviews/can-amds-65-nm-core-fight-back,1455-2.html
- AnandTech – Nehalem, L3 inclusiva: https://www.anandtech.com/show/2594/9
- Tom's Hardware – Importancia de la L3 en AMD (Athlon II y Phenom II): https://www.tomshardware.com/reviews/athlon-l3-cache,2416.html
- AMD – Presentación de Bulldozer en Hot Chips 23: https://old.hotchips.org/wp-content/uploads/hc_archives/hc23/HC23.19.9-Desktop-CPUs/HC23.19.940-Bulldozer-White-AMD.pdf
- TechPowerUp – Análisis técnico de Zen 5: https://techpowerup.com/review/amd-zen-5-technical-deep-dive/2.html
- TechPowerUp – Intel Core Ultra 9 285K (Arrow Lake): https://techpowerup.com/review/intel-core-ultra-9-285k/single-page.html
- Silicon Power – DDR5 UDIMM (capacidades típicas): https://www.silicon-power.com/web/us/product-DDR5_UDIMM

---

## 19. Recursos

Búsquedas de vídeos en YouTube sobre las diferencias entre M.2, SSD, NVMe y SATA. Antes de usar un vídeo, comprueba que explique que **M.2 es el formato y el conector**, **NVMe es el protocolo sobre PCIe**, **SATA es otra interfaz (con el protocolo AHCI)** y que **un SSD M.2 puede ser SATA o NVMe**.

- Búsqueda general: <https://www.youtube.com/results?search_query=SSD+M.2+SATA+vs+NVMe+diferencias+explicado>
- Hardware 360: <https://www.youtube.com/results?search_query=SSD+SATA+vs+NVMe+vs+M.2+%C2%BFcu%C3%A1l+es+la+diferencia+Hardware+360>
- Dekraken: <https://www.youtube.com/results?search_query=SSD+M.2+NVMe+vs+SATA+%C2%BFcu%C3%A1l+es+la+diferencia+Dekraken>
- Tecnología Fácil: <https://www.youtube.com/results?search_query=SSD+M.2+NVMe+vs+SATA+Tecnolog%C3%ADa+F%C3%A1cil>
- Nate Gentile: <https://www.youtube.com/results?search_query=M.2+SATA+NVMe+diferencias+Nate+Gentile>

---

## Fuentes de las imágenes

- Ranuras DIMM en una placa base: <https://commons.wikimedia.org/wiki/File:Four_SDRAM_DIMM_slots_on_a_computer_motherboard.jpg> – Autor: Project Kei. Licencia: CC BY-SA 4.0.
- Módulo DIMM DDR4: <https://commons.wikimedia.org/wiki/File:RAM_Module_(SDRAM-DDR4).jpg> – Autor: ElooKoN. Licencia: CC BY-SA 4.0.
- Módulo DDR5 UDIMM: <https://commons.wikimedia.org/wiki/File:DDR5_SDRAM_IMGP6295_smial_wp.jpg> – Autor: Smial. Licencia: Licencia Arte Libre (FAL).
- Módulos SO-DIMM: <https://commons.wikimedia.org/wiki/File:Assorted_SO-DIMM_Modules.jpg> – Autor: Urban Versis 32. Licencia: CC BY-SA 4.0.
- Módulo DDR5 UDIMM por sus dos caras: <https://commons.wikimedia.org/wiki/File:DDR5_SDRAM_(with_scale)_IMGP6298_smial_wp.jpg> – Autor: Smial. Licencia: Licencia Arte Libre (FAL).
- Módulo DDR5 SO-DIMM: <https://commons.wikimedia.org/wiki/File:Kingston_FURY_Impact_DDR5_SO-DIMM_Laptop_Memory_32GB_Module_-_front_view.jpg> – Autor: ITEagle Europe - Sebastiaan Broekhoven. Licencia: CC BY-SA 4.0.
- Circuito de alimentación (PMIC) de un módulo DDR5: <https://commons.wikimedia.org/wiki/File:PMIC_chip_from_Hynix_DDR5.jpg> – Autor: Bubba73. Licencia: CC BY-SA 4.0.
- Muescas por tipo de módulo: <https://commons.wikimedia.org/wiki/File:DIMM_IMGP5807_ABCDEF_smial_wp.jpg> – Autor: smial. Licencia: Licencia Arte Libre (FAL).
- Ranuras de doble canal: <https://commons.wikimedia.org/wiki/File:Dual_channel_slots.jpg> – Autor: Matrix87. Licencia: Dominio público.
- Módulos RDIMM ECC: <https://commons.wikimedia.org/wiki/File:Samsung_8GB_DDR4-2400_ECC_Registered_RDIMM_M393A1G40EB1-CRC0Q_-_front_view.jpg> – Autor: ITEagle Europe - Sebastiaan Broekhoven. Licencia: CC BY-SA 4.0.
- Microcontrolador con EPROM: <https://commons.wikimedia.org/wiki/File:Intel_C8751H.jpg> – Autor: Mister rf. Licencia: CC BY-SA 4.0.
- Chip flash SPI de una placa base: <https://commons.wikimedia.org/wiki/File:BIOS_chip_MXIC_25L6406E_on_a_ThinkPad_X220_motherboard_(FRU_04W3286).jpg> – Autor: Siarhei Besarab. Licencia: CC BY-SA 4.0.
- SSD SATA de 2,5 pulgadas abierto: <https://commons.wikimedia.org/wiki/File:SSD-Samsung-EVO-860-250Gb.jpg> – Autor: Grumbler eburg. Licencia: CC BY-SA 4.0.
- SSD NVMe M.2: <https://commons.wikimedia.org/wiki/File:Western_Digital_SN850X_NVME_solid_state_drive_8TB_front_side.jpg> – Autor: 4300streetcar. Licencia: CC BY 4.0.
- Arquitectura 3D NAND: imagen de una presentación de un fabricante publicada por Geeknetic; sus derechos pertenecen a sus titulares y no consta autor ni licencia de uso.
- Clasificación de las memorias, memoria síncrona y asíncrona, jerarquía de memoria, celda de puerta flotante y claves del conector M.2: esquemas propios.
- Partes de un módulo DDR5: imagen aportada por el profesorado; no constan la fuente original, el autor ni la licencia.

**Fecha de actualización:** 17/12/2026
