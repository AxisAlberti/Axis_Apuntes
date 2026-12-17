---
title: "U6 - Almacenamiento"
description: "Almacenamiento"
summary: "Almacenamiento"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2025-10-01
icon: "material/file-document-outline"
permalink: /mm/u06/6-1-almacenamiento
categories:
    - "MON"
tags:
    - "almacenamiento"
---

# U6 - Almacenamiento

En esta unidad se estudia cómo guardan los datos los dispositivos de almacenamiento: discos duros (HDD), unidades de estado sólido (SSD), memorias flash y soportes ópticos. Verás también sus interfaces (SATA, NVMe, PCIe), el montaje, el particionado y los sistemas de archivos, RAID y las copias de seguridad, y el mantenimiento y diagnóstico.

## Objetivos de aprendizaje

- Distinguir las tecnologías de almacenamiento (HDD, SSD, flash, óptico y cinta) y elegir la adecuada.
- Explicar qué es una celda NAND y qué diferencias hay entre SLC, MLC, TLC y QLC.
- Diferenciar formato físico, interfaz y protocolo (M.2, SATA, PCIe, NVMe).
- Montar una unidad comprobando la compatibilidad con la placa base.
- Particionar, elegir el sistema de archivos y planificar copias de seguridad.
- Diagnosticar fallos con S.M.A.R.T. y herramientas básicas.

---

# Vocabulario clave — Almacenamiento (SATA, NVMe, M.2…)

| Categoría | Término | Definición breve |
|---|---|---|
| Interfaz/Protocolo | **SATA 3** | Bus para discos/SSD con tope ~600 MB/s; latencia mayor que NVMe. |
| Interfaz/Protocolo | **AHCI** | Protocolo de control para SATA; pensado para HDD, menos eficiente en SSD. |
| Interfaz/Protocolo | **PCI Express (PCIe)** | Bus de alta velocidad por “líneas” (x1/x2/x4/x8/x16). |
| Interfaz/Protocolo | **NVMe** | Protocolo para SSD sobre PCIe con baja latencia y alto paralelismo. |
| Formato físico | **M.2** | Tarjeta delgada (2230/2242/2260/2280/22110); puede ser **SATA** o **NVMe**. |
| Formato físico | **Key M / Key B / B+M** | Muescas de M.2 que indican compatibilidad: M (NVMe x4), B/B+M (SATA o NVMe x2). |
| Formato físico | **2.5"** | Caja fina usada por SSD/HDD SATA (datos + alimentación). |
| Formato físico | **3.5"** | Tamaño típico de HDD de alta capacidad. |
| Formato físico | **U.2** | Formato 2.5" que usa NVMe por cable; común en servidores. |
| Métricas | **Secuencial (MB/s)** | Velocidad al copiar archivos grandes (vídeo/ISO). |
| Métricas | **Aleatorio 4K / IOPS** | Operaciones pequeñas por segundo; clave para SO y apps. |
| Métricas | **Latencia** | Tiempo por operación; cuanto menor, más “ágil” se percibe. |
| Métricas | **4K Q1T1** | Prueba de lectura/escritura aleatoria 4 KiB, cola 1; muy representativa de uso real. |
| Componentes SSD | **Controlador** | “Cerebro” del SSD: gestiona colas, cachés, wear-leveling. |
| Componentes SSD | **DRAM (en SSD)** | Caché rápida para mapear direcciones; mejora estabilidad y rendimiento. |
| Componentes SSD | **DRAMless / HMB** | SSD sin DRAM propia; puede usar RAM del host (HMB) pero rinde menos en carga. |
| NAND | **SLC / MLC / TLC / QLC** | Tipos de celdas: de más rápida/durable (SLC) a más densa/barata (QLC). |
| Resistencia | **TBW / DWPD** | Terabytes escritos / escrituras por día; estiman vida útil de un SSD. |
| Mantenimiento | **TRIM** | El SO marca bloques libres para que el SSD optimice futuras escrituras. |
| Mantenimiento | **Garbage Collection** | Limpieza/compactación interna de bloques en el SSD. |
| Mantenimiento | **S.M.A.R.T.** | Indicadores de salud (temperatura, errores, desgaste). |
| Térmica | **Throttling** | El SSD se frena por temperatura alta para protegerse. |
| Térmica | **Disipador M.2** | Placa/“heatsink” que ayuda a mantener rendimiento sostenido. |
| Placa base | **Líneas PCIe (lanes)** | Canales de datos; un NVMe suele usar **x4**. |
| Placa base | **CPU vs Chipset** | Origen de las líneas: desde **CPU** (mejor) o desde **chipset** (más contención). |
| Placa base | **Bifurcación x16→x8/x8** | Reparto de líneas de la ranura de GPU al poblar otros dispositivos. |
| Placa base | **Deshabilitación SATA** | Al usar ciertos M.2, algunos puertos SATA pueden apagarse (ver manual). |
| Arranque | **UEFI / BIOS (Legacy)** | Firmware moderno (UEFI) vs legado (BIOS); UEFI soporta NVMe nativo. |
| Particionado | **GPT / MBR** | Esquemas de particiones: GPT (moderno, >2 TB), MBR (legado). |
| Seguridad | **Cifrado en reposo** | Protección de datos en disco (BitLocker, LUKS, FileVault). |
| Copias | **Regla 3-2-1** | 3 copias, 2 medios, 1 fuera de ubicación (backup real). |
| Copias | **RAID ≠ Backup** | RAID da disponibilidad; **no** sustituye a las copias de seguridad. |

---


# 1. Introducción a los dispositivos de almacenamiento

Los **dispositivos de almacenamiento** guardan datos de forma **persistente** (no se pierden al apagar). Son la base para instalar el **sistema operativo**, aplicaciones y mantener **archivos** (documentos, fotos, bases de datos…). Se diferencian de la **memoria** (RAM), que es **volátil** y mucho más rápida, pero se borra al apagar.

### Ideas clave
- **Persistencia**: conservan los datos sin energía.
- **Velocidad vs capacidad vs precio**: no existe el “mejor absoluto”; se elige por **equilibrio** (rendimiento/coste/fiabilidad).
- **Interfaz ≠ formato**: “cómo habla” (SATA, NVMe/PCIe, USB…) no es lo mismo que “la forma física” (M.2, 2.5”, 3.5”).
- **Capas de la jerarquía**: CPU/cache → RAM → **almacenamiento** (SSD/HDD/tape). Cuanto más cerca de la CPU, más rápido y caro; cuanto más lejos, más lento y barato.

### Métricas que debes saber
- **Capacidad**: GB/TB (1 TB ≈ 1000 GB).
- **Rendimiento**:
  - **Secuencial (MB/s)**: copiar archivos grandes.
  - **Aleatorio (IOPS/latencia)**: abrir apps, cargar páginas, BBDD (lo que “se siente rápido”).
  - **Latencia**: tiempo por operación (ms/µs). **Menos es mejor**.
- **Resistencia** (SSD): **TBW/DWPD** (cuánto puedes escribir sin agotar el disco).
- **Fiabilidad**: tasas de error, **SMART**, **MTBF**; copias/RAID/redundancia están para **mitigar** fallos, no para evitarlos por completo.

---

## 1.1 Definición y tipos principales

### Definición
Dispositivo capaz de **registrar**, **conservar** y **recuperar** información digital. La mayoría son **no volátiles** (siguen guardando datos sin energía).

### Tipos por **tecnología**

| Tecnología | Cómo funciona | Pros | Contras | Conceptos clave |
|---|---|---|---|---|
| **HDD (magnéticos)** | Platos giratorios + cabezales | **Muchos TB** a bajo coste/GB | Más **lentos** (alta latencia), sensibles a golpes, consumo y ruido | **RPM** (5400/7200/10000), **tiempo de búsqueda**, **SMR vs CMR** (SMR más denso pero peor en escrituras sostenidas) |
| **SSD (estado sólido, NAND)** | Chips NAND + controlador (sin partes móviles) | **Baja latencia**, gran rendimiento aleatorio, silenciosos, menor consumo | Más **caros/GB**, **desgaste** (mitigado con wear-leveling) | **TLC/QLC** (densidad vs rendimiento), **DRAM vs DRAMless (HMB)**, **TRIM** y **garbage collection** |
| **Ópticos (CD/DVD/BD)** | Lectura láser | Muy baratos por disco | Lentos y de poca capacidad | Uso hoy: archivado puntual, distribución antigua de software |
| **Cinta magnética (LTO)** | Cinta magnética en cartucho | Muy alta capacidad y **bajo coste por TB** | Acceso secuencial (lenta para buscar datos) | **Archivos y copias** a largo plazo (empresas) |
| **Flash extraíble** (USB, **SD/microSD**) | Memoria flash en formato portátil | **Portabilidad** | Rendimiento y fiabilidad **muy variables** según gama | Uso para transportar datos y como almacenamiento de cámaras y móviles |

### Tipos por **interfaz/protocolo**
- **SATA + AHCI**: clásico de HDD/SSD 2.5”; límite práctico ~600 MB/s, latencia mayor.  
- **NVMe sobre PCIe (x2/x4)**: protocolo moderno para SSD; **GB/s** y baja latencia. Puede ir en **M.2**, **U.2** o tarjetas PCIe.  
- **USB/Thunderbolt** (externo): discos y SSD portátiles; el rendimiento depende del estándar (USB 3.x, TB3/4).  
- **SAS** (servidor): similar a SATA pero más robusto y con doble puerto para redundancia.

### Tipos por **formato físico**
- **3.5"**: HDD de gran capacidad (sobremesa/servidor).  
- **2.5"**: SSD/HDD compactos (portátiles/servidores).  
- **M.2** (2230/2242/2260/2280/22110): **formato** de tarjeta; puede ser **SATA o NVMe** (ojo a las **keys**: **M**, **B**, **B+M**).  
- **U.2**: 2.5" con conector para **NVMe** por cable (entornos profesionales).  
- **mSATA** (legado): antecesor del M.2.

> **Regla de oro**: “la **placa manda**”. Revisa en el **manual** de la placa qué acepta cada zócalo: **NVMe**, **SATA** o **ambos**, y qué **puertos SATA** se desactivan cuando pueblas ciertos **M.2**.

---

## 1.2 Importancia en la informática actual

### 1) Rendimiento percibido por el usuario
- El salto **HDD → SSD** reduce drásticamente **latencias**: el sistema **arranca** más rápido, las apps se **abren** antes y la multitarea mejora.  
- Entre **SSD SATA** y **SSD NVMe**, la mejora visible aparece en tareas **aleatorias** o con **mucha concurrencia** (proyectos grandes, BBDD, VMs).

### 2) Productividad del desarrollador y del aula
- Compilaciones, instalación de dependencias, contenedores, VMs y bases de datos **leen/escriben miles de ficheros pequeños**. Aquí NVMe brilla (IOPS/latencia).  
- En aulas y talleres, un buen SSD reduce tiempos muertos y **aumenta el tiempo efectivo de práctica**.

### 3) Datos, copias y recuperación
- El almacenamiento es donde “**vive**” la información: sin copias, **se pierde**.  
- Estrategia mínima: **3–2–1** (3 copias, 2 medios, 1 fuera de ubicación).  
- **RAID ≠ backup**: RAID aporta disponibilidad; el **backup** protege de borrados, ransomware o corrupción.

### 4) Seguridad y cumplimiento
- **Cifrado en reposo**: BitLocker, LUKS, FileVault. Imprescindible en portátiles con datos sensibles.  
- **Borrado seguro**: `secure erase`, destrucción física cuando procede.  
- **SMART/monitorización**: anticipa fallos, planifica reemplazos.

---

## 2. Tecnologías tradicionales de almacenamiento

En este bloque vas a entender **cómo guardan los datos** los soportes “clásicos” que todavía encuentras en PCs, portátiles y laboratorios: **HDD** (discos duros mecánicos), **SSD** (estado sólido), **memorias flash/USB** y **ópticos** (CD/DVD). No es solo “cuánto caben” o “cuántos MB/s dicen”; el **cómo funcionan por dentro** explica **por qué rinden** como rinden, **cuándo elegir** cada uno y **qué precauciones** tomar.

### Qué importa de verdad (mapa mental rápido)
- **Persistencia**: conservan los datos sin energía (a diferencia de la RAM).
- **Patrón de acceso**:  
  - *Secuencial* (copiar vídeos/ISOs) → importa el **ancho** (MB/s).  
  - *Aleatorio* (abrir apps/OS, compilar, BBDD) → manda la **latencia/IOPS**.
- **Tecnología interna**:
  - **HDD (mecánico + magnético)** → cabezal se mueve + disco gira → **latencia alta** en aleatorio.
  - **SSD/Flash (electrónico + NAND)** → sin partes móviles → **latencia muy baja**, gestión interna (FTL, TRIM).
  - **Óptico (láser + pits/lands)** → lectura secuencial, **lento** pero barato para distribución/archivo puntual.
- **Interfaz ≠ Formato**:
  - **SATA/AHCI** vs **NVMe/PCIe** (protocolo/interfaz).  
  - **2.5"**, **M.2**, **3.5"**, **U.2** (forma física).  
  - Un **M.2** puede ser **SATA** *o* **NVMe**: la **placa manda** (compatibilidad).
- **Coste/GB y resistencia**:
  - HDD → **muy barato/GB**, muchos TB.  
  - SSD SATA → equilibrio precio/rendimiento.  
  - SSD NVMe → **máximo rendimiento** (sobre todo en aleatorio).  
  - Flash/USB → portable, calidad muy variable.  
  - Métricas SSD: **TBW/DWPD**, **temperatura** y **throttling**.
- **Fiabilidad y mantenimiento**: **SMART**, **TRIM**, copias **3-2-1**, y recordar que **RAID ≠ backup**.


### Reglas rápidas de elección 
- **SO + apps / desarrollo / VMs** → **SSD NVMe** si la placa lo permite.  
- **Equipo antiguo o presupuesto ajustado** → **SSD SATA** (gran salto respecto a HDD).  
- **Muchos TB baratos** (multimedia, copias) → **HDD**.  
- **Transporte** / cámaras → **USB/SD** (elige bien por normas A1/A2, V30+ si grabas vídeo).  
- **Distribución/archivo puntual** → **óptico** o **cloud** económico.



---
## 2.1 HDD (Discos Duros)

### 1) Visión general
Un **HDD** almacena datos usando **magnetismo** sobre **platos** que **giran** a alta velocidad. Un **brazo actuador** posiciona un **cabezal** a micras de la superficie para **escribir** (magnetizar dominios) y **leer** (medir variaciones de campo). Al ser un sistema **mecánico + magnético**, su **latencia** es mucho mayor que la de un SSD, especialmente en accesos **aleatorios**.

---

<div style="text-align: center;">
  <img src="../assets/almacenamiento/hdd_corte_fisico.jpg" alt="Descripción de la imagen" style="display: block; margin: 0 auto; max-width: 100%; height: auto;">
</div>



---

### 2) Componentes y mecánica
- **Platos (platters)**: discos recubiertos de material magnético; cada **cara** tiene un cabezal propio.  
- **Spindle + RPM**: motor que hace girar los platos (p. ej., **5400/7200/10.000 RPM**).  
- **Brazo actuador (voice-coil)**: mueve todos los cabezales a la vez radialmente.  
- **Cabezales MR/TMR**: sensores magnetorresistivos para lectura y elementos de escritura.  
- **Preamplificador** (en el conjunto de cabezales) y **controlador** (en la PCB).  
- **Filtros** y **carcasa sellada**: el aire interno aporta el “colchón” de vuelo del cabezal.

**Tiempos fundamentales**
- **Seek** (búsqueda): movimiento del brazo hasta la pista deseada.  
- **Latencia rotacional**: lo que tarda en **pasar el sector** bajo el cabezal.  
- **Transferencia**: lectura/escritura una vez alineado el sector.

> **Latencia rotacional media** ≈ ½ vuelta = `0,5 × 60 / RPM` segundos  
> En **7200 RPM** ≈ `0,5 × 60/7200 × 1000` = **~4,17 ms**.

---

### 3) Lectura y escritura magnética (cómo “nacen” los bits)
- **Escritura**: una bobina en el cabezal genera un campo que **orienta dominios** magnéticos (0/1) en la capa del plato.  
- **Lectura**: el paso por un dominio provoca una **pequeña variación** de campo que el elemento **MR/TMR** convierte en señal eléctrica.  
- **Procesado de señal**: técnicas modernas (**PRML/LDPC**, etc.) permiten recuperar datos con densidades muy altas tolerando ruido.  
- **Servo**: la posición fina del cabezal se corrige leyendo **marcas de servo** grabadas a lo largo de los platos (mantiene el “seguimiento de pista”).

---

<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
  <img src="../assets/almacenamiento/magnetizacion-hdd-longitudinal.jpg"
       alt="Magnetización longitudinal HDD"
       style="width:49%; height:auto; display:block;" loading="lazy">
  <img src="../assets/almacenamiento/magnetizacion-hdd-perpendicular.jpg"
       alt="Magnetización perpendicular HDD"
       style="width:49%; height:auto; display:block;" loading="lazy">
</div>

---


**Estructura lógica del HDD**

---
<div style="text-align: center;">
  <img src="../assets/almacenamiento/hdd_pistas_sectores_servo.png" alt="Descripción de la imagen" style="display: block; margin: 0 auto; max-width: 100%; height: auto;">
</div>
---

### 4) Organización física y lógica de los datos
**4.1 De lo físico a lo lógico**
- **Pistas**: circunferencias concéntricas en cada cara.  
- **Sectores**: porciones dentro de la pista (típicamente **512 B** o **4096 B** de **datos útiles**).  
- **Cilindro**: conjunto de pistas a la misma “altura” en **todas las caras** (todos los cabezales).

**4.2 ZBR (Zoned Bit Recording)**
- Las pistas **externas** son más largas (mayor perímetro) ⇒ pueden almacenar **más sectores por vuelta**.  
- El disco se divide en **zonas**; cada zona tiene un número fijo de sectores por pista.  
- Resultado: el **rendimiento secuencial** es **mayor** en las zonas **externas** que en las **internas**.

**4.3 CHS vs LBA**
- **CHS** (Cylinder-Head-Sector): direccionamiento antiguo (geometría “ficticia” hacia el SO).  
- **LBA** (Logical Block Addressing): hoy se **abstrae** todo como bloques lineales numerados (**0..N**). El firmware traduce **LBA → zona/pista/sector** reales.

**4.4 Advanced Format (512e / 4Kn)**
- Físicamente muchos HDD usan **sectores de 4096 B** (**4K**).  
- **512e** (512 emulado): presentan 512 B lógicos para compatibilidad, empaquetados en **4K físicos** → importante **alinear particiones a 4K**.  
- **4Kn**: exponen **4096 B** lógicos y físicos.

**4.5 Estructura de un sector (simplificada)**
- **Datos de usuario** (512 B o 4096 B) + **metadatos** (cabeceras, sincronización) + **ECC**.  
- El **ECC** corrige errores de lectura **sin** intervención del usuario.

---

### 5) Rendimiento: por qué un HDD “se siente” lento en aleatorio
- **Accesos secuenciales**: el cabezal **no salta** de pista → solo cuenta latencia rotacional + transferencia ⇒ **MB/s decentes**.  
- **Accesos aleatorios**: múltiples **seeks** + rotaciones ⇒ **tiempos de espera** constantes en cada operación ⇒ **IOPS muy bajos**.

**Métricas típicas**
- **Tiempo de acceso** (seek + rotacional) en **ms**.  
- **Velocidad secuencial** (MB/s), mayor en **zonas externas**.  
- **NCQ (Native Command Queuing)** en SATA: reordena peticiones para **reducir movimientos** del cabezal (mejora multiusuario).

> Regla práctica: si tu carga son **muchos ficheros pequeños** (SO, apps, compilaciones), un HDD sufrirá; un SSD **vuela**.

---

### 6) Modos de grabación y densidad
- **PMR/CMR (Conventional Magnetic Recording)**: pistas “normales”. Buen rendimiento **general**.  
- **SMR (Shingled Magnetic Recording)**: pistas **solapadas** como tejas; **más densidad**, pero **reescrituras** implican mover datos de una “banda” ⇒ **mal** para cargas de **escritura aleatoria** sostenida (salvo con caché y gestión cuidadosa).  
- **HAMR/MAMR** (nuevas técnicas): calentar/ayudar la grabación para **aumentar densidad** (usado en modelos de gran capacidad).  
- **Helio**: discos llenos de **helio** reducen fricción y permiten **más platos** con menor consumo/vibración.

---

### 7) Fiabilidad, corrección y gestión de defectos
- En fábrica se crea una **P-list** (defectos de fabricación) y durante la vida del disco una **G-list** (defectos “crecidos”).  
- Cuando un sector se degrada, el firmware lo **remapea** a un **repuesto** (spare) transparente para el sistema.  
- **S.M.A.R.T.**: monitoriza salud (atributos importantes:  
  **5** Reallocated Sectors, **197** Current Pending Sector, **198** Uncorrectable, **194** Temperatura, **9** Power-On Hours, **193** Load/Unload Cycle).  
- En entornos RAID, funciones tipo **TLER/ERC** limitan el tiempo de recuperación para no “expulsar” discos por tardar demasiado en reparar un sector.

---

### 8) Sistema de ficheros y fragmentación
- Un **cluster** del sistema de archivos agrupa sectores (p. ej., 4 KiB).  
- En HDD, la **fragmentación** dispersa clusters de un mismo fichero ⇒ **más seeks** ⇒ **peor** rendimiento.  
- **Desfragmentar** puede **mejorar** (solo HDD). **No** desfragmentes SSD.  
- Importa la **alineación a 4K** en discos **512e/4Kn** para evitar lecturas-modificaciones-reescrituras innecesarias.

---

### 9) Buenas prácticas de uso y montaje
- **Evita golpes** y vibraciones; no muevas el equipo con el disco en acceso.  
- **Fija** el HDD con tornillos y, si hay varios, usa bahías anti-vibración.  
- **Ventilación**: mantener temperatura moderada.  
- **Backups**: los fallos pueden ser bruscos (mecánica).  
- Elige **CMR** para cargas de **escritura** exigentes; **SMR** solo para archivo/lectura.  
- Para **rendimiento**: usa **NCQ**, evita fragmentación y coloca datos secuenciales en la **zona externa** si el software lo permite (algunas herramientas de clonación/particionado).

---

### 10) Resumen comparativo (HDD vs SSD, enfoque rendimiento)
- **HDD**: mecánico; **seek + rotación** = cuello de botella; **barato/GB** y **muchos TB**; ideal para **almacenamiento masivo**.  
- **SSD**: electrónico; **latencia muy baja** y alto **IOPS**; mejor para **SO, apps, BBDD, VMs**.

---

# Cronología de la evolución de las memorias ROM a vNAND (NVMe)

## Años 1950-1960: Inicios de la Memoria ROM
- **Años 50-60:** Primeras memorias ROM (Read Only Memory)
  - Usadas para almacenar instrucciones básicas de arranque.
  - Solo lectura, programadas de fábrica, no modificables.
- **1956:** **PROM** (Programmable ROM), concebida por Wen Tsing Chow
  - Programable una única vez por el usuario.

## Años 1970: Aparición de EPROM y EEPROM
- **1971:** **EPROM** (Erasable Programmable ROM), inventada por Dov Frohman en Intel
  - Puede borrarse con luz ultravioleta y reprogramarse varias veces.
- **Años 70:** **EEPROM** (Electrically Erasable Programmable ROM)
  - Permite borrado y reprogramación eléctricamente, más flexible.
  - Hubo prototipos en 1972 y la patente de la EEPROM de puerta flotante es de 1977. Los primeros productos comerciales se sitúan entre 1978 y 1980, según la fuente.

## Años 1980-1990: Primeras memorias Flash
- **1984:** Invento de la memoria **Flash** (Toshiba)
  - Permite borrado/escritura de bloques grandes más rápido.
- **Finales de los 80:** Desarrollo de memorias **NOR** y **NAND Flash**
  - **Flash NOR** para código de ejecución rápido.
  - **Flash NAND** para almacenamiento de datos masivo (base para USB y SSD).
- **1991:** Primeras unidades de estado sólido con memoria flash (SanDisk), aún muy caras y de poca capacidad.

## Años 2000: Expansión de SSD y NAND
- **Mediados de los 2000:** Las SSD basadas en **NAND Flash** llegan al mercado de consumo
  - Rápidas, sin partes móviles, resistentes a golpes y vibraciones.
  - Empiezan a popularizarse en servidores y PCs.

## Años 2010: Llega la 3D NAND y la vNAND
- **2013:** Samsung lanza la primera **3D V-NAND**
  - Apilamiento vertical de celdas, mayor densidad y velocidad.
  - Mejor rendimiento y durabilidad frente a NAND tradicional.
- **2014-2017:** SSDs con 3D NAND/vNAND accesibles en mercado masivo.

## Presente: NVMe y almacenamiento ultra-rápido
- **2011:** Se publica la versión 1.0 de la especificación **NVMe** (1 de marzo).
- **Mediados de la década de 2010 en adelante:** Explosión de las unidades NVMe
  - Memorias **vNAND** y **3D NAND** aprovechando el protocolo NVMe (Non-Volatile Memory Express).
  - Conexión directa a PCIe, superando SATA en velocidad y latencia.
  - Implantación en estaciones de trabajo, portátiles y servidores modernos.

---

> **Resumen:**  
> La memoria ROM ha evolucionado desde ser solo lectura rígida hasta convertirse en la memoria vNAND/NVMe ultra flexible, apilada, de enorme velocidad y durabilidad, clave en el  > almacenamiento sólido contemporáneo.

## 2.2 SSD (Unidades de Estado Sólido)

Las **Unidades de Estado Sólido** (SSD, por sus siglas en inglés) representan una de las mayores revoluciones en almacenamiento de datos moderno. Surgieron para superar varias limitaciones de los discos duros mecánicos (HDD), como la lentitud de acceso, el desgaste mecánico, el ruido y la fragilidad ante impactos físicos.

### Motivación para el desarrollo de los SSD

El almacenamiento magnético tradicional (HDD) utiliza platos giratorios y cabezales móviles para ubicar físicamente los datos, lo que limita la velocidad y fiabilidad. A medida que la demanda de sistemas más rápidos y resistentes creció, especialmente en portátiles y centros de datos, se impulsó la investigación en tecnologías basadas en memoria flash: chips sin partes móviles, más eficientes y duraderos.

### Tecnología de las celdas de memoria

La memoria **flash NAND** empleada en las SSD almacena datos en matrices de celdas de memoria, construidas con transistores de puerta flotante. Cada celda es capaz de retener una carga eléctrica, representando así distintos valores binarios según la cantidad de carga.


---

<div style="text-align: center;">
  <img src="../assets/almacenamiento/slc.jpg" alt="Descripción de la imagen" style="display: block; margin: 0 auto; max-width: 100%; height: auto;">
</div>

---

Existen varios tipos de celdas según la cantidad de bits almacenados:
- **SLC (Single Level Cell):** almacena 1 bit por celda (más rápida, duradera y cara).
- **MLC (Multi Level Cell):** almacena 2 bits por celda (compromiso entre coste, capacidad y durabilidad).
- **TLC (Triple Level Cell):** almacena 3 bits por celda (más capacidad y menor coste, pero menor durabilidad).
- **QLC (Quad Level Cell):** almacena 4 bits por celda (máxima densidad y bajo coste, menos ciclos de escritura).

> [Diferencia entre SLC, MLC, TLC y NAND 3D en unidades flash USB, SSD y tarjetas de memoria](https://www.kingston.com/es/blog/pc-performance/difference-between-slc-mlc-tlc-3d-nand "Documentación oficial")


### Comparativa de los tipos de celda

Cada celda guarda varios bits distinguiendo distintos **niveles de carga**. Cuantos más bits por celda, más niveles hay que diferenciar dentro del mismo rango de tensión, así que cada nivel queda más cerca del siguiente.

<figure markdown="1">
  ![Gráfico con los niveles de carga de una celda SLC (2 niveles), MLC (4), TLC (8) y QLC (16), cada uno con el valor binario que representa](assets/almacenamiento/tipos_celda_nand.svg)
  <figcaption>Niveles de carga de una celda NAND según su tipo. Esquema propio.</figcaption>
</figure>

| | **SLC** | **MLC** | **TLC** | **QLC** |
|---|---|---|---|---|
| **Bits por celda** | 1 | 2 | 3 | 4 |
| **Niveles de carga** | 2 | 4 | 8 | 16 |
| **Ciclos de escritura (orden de magnitud)** | 50.000 – 100.000 | 3.000 – 10.000 | 1.000 – 3.000 | Unos 1.000 o menos |
| **Velocidad de escritura** | Muy alta | Alta | Media | Baja |
| **Coste por GB** | Muy alto | Alto | Medio | Bajo |
| **Capacidad por chip** | Menor | Media | Alta | La mayor |
| **Uso típico** | Servidores y entornos industriales | Equipos profesionales (en desuso) | La mayoría de SSD de consumo | SSD de gran capacidad y poca escritura |

> Los ciclos de escritura son aproximados y dependen del fabricante y de la generación de la memoria. Está en desarrollo la celda **PLC** (5 bits por celda, 32 niveles), que lleva esta idea todavía más lejos.

### Funcionamiento: Escritura y lectura en las celdas

- **Lectura:**  
Para leer datos, el controlador del SSD aplica distintos niveles de voltaje a las celdas. Según la resistencia encontrada (o el nivel de carga), se determina el valor almacenado en la celda (0 o 1, o más bits según el tipo).
- **Escritura:**  
La escritura implica aplicar voltajes precisos para establecer la carga eléctrica en la puerta flotante de cada celda. Es importante destacar que las celdas deben borrarse previamente antes de ser reescritas, bloque por bloque, lo que influye en la gestión interna y la durabilidad del SSD.


---

<div style="text-align: center;">
  <img src="../assets/almacenamiento/NAND-celda-acciones.svg.png" alt="Descripción de la imagen" style="display: block; margin: 0 auto; max-width: 100%; height: auto;">
</div>

---

### Partes internas de un SSD

Un SSD no es solo un conjunto de chips de memoria. El **controlador** es el componente que reparte las escrituras, corrige errores y traduce las direcciones que pide el sistema operativo a las posiciones reales de la memoria. Los chips NAND se conectan al controlador por varios **canales** que trabajan en paralelo, y por eso un SSD con más chips suele ser más rápido.

<figure markdown="1">
  ![Diagrama de un SSD con la interfaz, el controlador con sus funciones, la memoria DRAM opcional y cuatro canales de chips NAND](assets/almacenamiento/ssd_interior.svg)
  <figcaption>Partes internas de un SSD. Esquema propio.</figcaption>
</figure>

### Tabla comparativa: SSD vs HDD

|                 | **SSD**                                | **HDD**                               |
|-----------------|----------------------------------------|---------------------------------------|
| **Tecnología**  | Memoria flash NAND (sin partes móviles)| Platos magnéticos + cabezales móviles |
| **Velocidad de lectura secuencial** | 400 - 7,000 MB/s                    | 80 - 200 MB/s                        |
| **Velocidad de escritura secuencial** | 300 - 6,500 MB/s                    | 80 - 200 MB/s                        |
| **Acceso aleatorio (latencia)** | 0.02 ms - 0.2 ms                      | 5 - 15 ms                            |
| **Ruido**        | Nulo (sin partes móviles)              | Notable (por movimiento mecánico)     |
| **Resistencia a golpes** | Muy alta                              | Baja                                 |
| **Consumo energético** | Bajo                                   | Superior a SSD                       |
| **Durabilidad (escrituras por celda)** | 1,000 - 100,000 ciclos (según tipo) | Sin desgaste por escritura, pero partes móviles sujetas a fallo |
| **Precio/GB**    | Más alto (bajando rápidamente)         | Más bajo (aunque en declive)          |

### Resumen:

> - Los SSD ofrecen velocidades de acceso y transferencia de datos muy superiores, muy baja latencia, silencio, máxima resistencia a vibraciones y menor consumo.
> - Su funcionamiento se basa en celdas de memoria NAND que retienen carga eléctrica para almacenar datos binarios, sin recurrir a partes móviles.
> - Gracias a estas ventajas, las SSD han reemplazado a los HDD en multitud de dispositivos y escenarios críticos de rendimiento.

---

## 2.3 Memorias Flash y USB

Las **memorias Flash** y las **unidades USB** han revolucionado el acceso, la portabilidad y almacenamiento de datos, permitiendo dispositivos compactos, resistentes y de alta capacidad a precios cada vez más competitivos.

### Tecnología de las memorias Flash

Las memorias flash son dispositivos de almacenamiento no volátil basados en tecnología NAND, similares a los SSD, pero optimizados para portabilidad y consumo reducido. Almacenan información en matrices de celdas que retienen carga eléctrica, permitiendo acceso rápido y seguro sin necesidad de alimentación continua.

- Se utilizan transistores de **puerta flotante**, donde cada celda conserva o descarga electrones para guardar bits de información.
- Existen memorias flash **SLC, MLC, TLC y QLC**, igual que en los SSD, cada una con distinta capacidad, durabilidad y velocidad.

### Funcionamiento

- **Lectura:** El controlador inserta voltajes en las celdas para identificar el nivel de carga y decodificar el valor binario almacenado.
- **Escritura y borrado:** Para escribir nuevos datos, cada celda se carga eléctricamente. El borrado solo puede hacerse por bloques enteros, lo que afecta la gestión y la vida útil del dispositivo.
- Las memorias flash USB suelen usar la arquitectura NAND TLC o QLC, equilibrando capacidad y coste. **¿Por qué?**

### Historia y evolución

- **1984:** Invento de la memoria flash (Toshiba), primero utilizada en tarjetas y pequeños módulos.
- **Año 2000:** Aparecen en el mercado los **pendrives USB** (llamados también unidades flash USB o "memorias USB"), que combinan memoria flash NAND con un controlador y conectividad USB.
- **Siglo XXI:** Incremento exponencial de capacidad y velocidad; aparición de USB 3.0, 3.1 y 3.2, permitiendo transferencias comparables a unidades SSD externas.

### Tabla comparativa: Memoria flash/USB vs. otras tecnologías

|                 | **Memoria Flash/USB**            | **HDD**                  | **SD Card**             |
|-----------------|----------------------------------|--------------------------|-------------------------|
| **Tecnología**  | Flash NAND, sin partes móviles   | Platos magnéticos        | Flash NAND, formato SD  |
| **Velocidad lectura/escritura** | 20-500 MB/s (USB 3.x)           | 80-200 MB/s              | 10-300 MB/s             |
| **Portabilidad**| Muy alta                         | Baja                     | Muy alta                |
| **Durabilidad** | Alta, resistente a golpes        | Baja, sensible a impactos| Alta                    |
| **Capacidad típica** | 8 GB – 2 TB                     | 500 GB – 20 TB            | 8 GB – 1 TB             |
| **Consumo energético** | Muy bajo                        | Superior                  | Muy bajo                |
| **Costo/GB**    | Medio                             | Bajo                      | Medio                   |

---

### Resumen

> Las memorias Flash y las unidades USB destacan por su versatilidad y comodidad. Ofrecen almacenamiento robusto, resistente y rápido para aplicaciones diarias, portabilidad y
> transferencia rápida de datos entre sistemas. Su tecnología basada en NAND flash permite ciclos amplios de escritura y borrado, aunque con ciertas limitaciones frente a los
> discos duros tradicionales en cuanto a durabilidad total y velocidad máxima.

---

## 2.4 Tecnología óptica: CD, DVD, HD DVD y Blu-ray

Las tecnologías ópticas como **CD**, **DVD**, **HD DVD** y **Blu-ray** marcaron sucesivas etapas en el almacenamiento y distribución de datos, música y vídeo, ofreciendo capacidades crecientes y mejor calidad frente a los formatos magnéticos y analógicos previos.

### Principios de funcionamiento

Todos estos soportes emplean un **láser** para leer (y en algunos casos escribir) información en la superficie del disco, interpretando las marcas microscópicas (pits y lands) en la capa reflectante del disco.

- **Lectura:**  
El haz láser incide sobre la superficie; las diferencias de reflexión identifican los datos binarios.
- **Escritura:**  
En discos grabables (CD-R, DVD±R, HD DVD-R, BD-R), el láser modifica la capa para representar datos, mientras que los discos regrabables (CD-RW, DVD±RW, BD-RE) permiten múltiples ciclos de escritura y borrado con una vida útil limitada.

---

<div style="text-align: center;">
  <img src="../assets/almacenamiento/cd.jpg" alt="Descripción de la imagen" style="display: block; margin: 0 auto; max-width: 100%; height: auto;">
</div>

---

### Historia y evolución

- **1982:** Lanzamiento comercial del **CD Audio**.
- **1995:** Aparición del **DVD**, que multiplica por más de 6 la capacidad del CD, adoptado en cine y distribución de datos.
- **2006:** Salen al mercado **HD DVD** y **Blu-ray**. Ambos compiten por el estándar de alta definición:  
  - **HD DVD** (Toshiba) ofrecía hasta 30 GB de capacidad, con láser azul; perdió la batalla comercial frente al Blu-ray.  
  - **Blu-ray** (Sony/Philips) se impone como estándar, con capacidades iniciales de 25 GB (simple capa) hasta 100 GB (triple capa). Su láser azul-violeta de menor longitud de onda permite almacenar más información por área.

### Características principales

|                | **CD**        | **DVD**        | **HD DVD**       | **Blu-ray**           |
|----------------|--------------|----------------|------------------|-----------------------|
| **Capacidad**  | 700 MB       | 4.7 GB (1 capa)| 15-30 GB         | 25 GB (1 capa), 50 GB (2), 100 GB (triple) |
| **Diámetro**   | 12 cm        | 12 cm          | 12 cm            | 12 cm                 |
| **Longitud de onda láser** | 780 nm (infrarrojo) | 650 nm (rojo)     | 405 nm (azul)         | 405 nm (azul-violeta)|
| **Velocidad de lectura/escritura** | 150 KB/s - 7.2 MB/s | 1.3 MB/s - 16 MB/s    | ~4,5 MB/s (1x)        | 4,5 MB/s (1x), hasta unos 18 MB/s (4x) |
| **Tipos**      | CD-ROM, CD-R, CD-RW | DVD-ROM, DVD±R, DVD±RW, DVD-RAM | HD DVD-ROM, HD DVD-R, HD DVD-RW | BD-ROM, BD-R, BD-RE           |
| **Durabilidad**| Alta (si tratan bien)| Alta, sensible a rayaduras | Alta, sensible      | Alta, sensible a rayaduras     |
| **Portabilidad**| Muy alta     | Muy alta       | Muy alta          | Muy alta                |
| **Uso típico** | Música, datos, backups | Video, datos, backups   | Video HD, datos HD     | Video HD/4K, datos, backups    |
| **Costo/GB**   | Muy bajo     | Bajo           | Medio (cada vez menos presente)   | Bajo (reciente bajada de precio)|

### Ventajas y limitaciones

**Ventajas:**
- Gran capacidad relativa según generación
- Bajo coste por unidad
- Portabilidad y compatibilidad general
- Soporte para contenidos multimedia de alta calidad (HD DVD y Blu-ray)

**Limitaciones:**
- Vulnerables a polvo, ralladuras y calor
- Velocidad de acceso limitada frente a memorias flash y SSD
- Requieren lector/grabador óptico compatible con formato
- HD DVD tuvo escasa adopción y fue abandonado

---

### Resumen

> La tecnología óptica evolucionó desde el CD para audio y datos, pasando por el DVD (video digital) y las ofertas de alta definición como HD DVD y Blu-ray. Estos últimos
> permitieron distribución de vídeo en HD y 4K y almacenamiento de grandes volúmenes de datos. Hoy, Blu-ray se mantiene vigente en nichos de vídeo y backup profesional, mientras
> que CD, DVD y HD DVD han dado paso a tecnologías más rápidas y compactas, aunque siguen siendo útiles en determinadas tareas de archivo y multimedia.

## 3. Últimas tecnologías en almacenamiento de 2025

### 3.1. Almacenamiento basado en memoria persistente (PMem)

La **memoria persistente** (PMem) es una tecnología que une la velocidad de la RAM con la capacidad de guardar datos tras apagado, como ocurre en discos duros. Se logró con módulos especiales como **Intel Optane**, que accedían a la información casi tan rápido como la RAM tradicional pero la mantenían incluso sin energía.  

> **Tecnología descatalogada:** Intel abandonó el negocio de Optane en 2022, por lo que ya no se desarrolla ni se recomienda para equipos nuevos. Hoy se estudia como ejemplo de memoria persistente y como antecedente de otras propuestas, como la **memoria CXL**, que amplía la capacidad de memoria de los servidores mediante el bus CXL.

**Ventajas que ofrecía**:
- Lectura/escritura ultrarrápidas.
- Menor latencia respecto a SSD tradicionales.
- Persistencia ante interrupción de energía.

**Aplicaciones**:
- Servidores con alta carga de trabajo.
- Bases de datos transaccionales.
- Virtualización, permitiendo migración rápida de máquinas sin perder datos.

*Ejemplo práctico*: Un servidor con PMem podía restaurar el estado de una base de datos tras un reinicio en segundos, evitando largos procesos de recuperación.

### 3.2. Unidades NVMe, NVMe over Fabrics y tecnologías asociadas

#### a) Introducción a NVMe

- **NVMe (Non-Volatile Memory Express)** es un protocolo de comunicación optimizado específicamente para unidades de estado sólido (SSD) modernas. Aprovecha la alta velocidad del bus PCI Express (PCIe) para transferir datos mucho más rápido que los antiguos protocolos para discos duros como SATA o SAS.
- NVMe soporta múltiples colas de comandos (hasta 64,000 por cola) y operaciones simultáneas, lo que mejora la eficiencia en entornos multitarea, virtualización y uso intensivo de datos.

<figure markdown="1">
  ![Diagrama comparando el camino de los datos de un SSD SATA, que pasa por el chipset y el cable SATA, con el de un SSD NVMe, que usa líneas PCIe directas](assets/almacenamiento/ruta_sata_vs_nvme.svg)
  <figcaption>Camino de los datos de un SSD SATA y de un SSD NVMe. Esquema propio.</figcaption>
</figure>

#### b) Protocolo PCIe (Peripheral Component Interconnect Express)

- **PCIe** es la interfaz de alto rendimiento que conecta los SSD NVMe directamente a la placa base y al procesador, evitando los cuellos de botella de las interfaces tradicionales.
- Cada generación de PCIe duplica el ancho de banda del anterior (por ejemplo, PCIe 4.0 puede alcanzar 16 GT/s por lane; PCIe 5.0 y 6.0 continúan aumentando la velocidad).
- Los SSD NVMe pueden usar varios "lanes" en paralelo (x1, x2, x4, x8, x16) para lograr velocidades de transferencia que hoy superan los 7 GB/s por unidad.

#### c) Arquitectura de celdas de almacenamiento: V-NAND y 3D NAND

- Las memorias flash tradicionales (NAND plano) tenían limitaciones físicas al miniaturizar, ya que todas las celdas se disponían sobre una sola superficie.
- **V-NAND** o **Vertical NAND** (también llamada **3D NAND**) soluciona este problema apilando las celdas de memoria en múltiples capas verticales, formando una especie de rascacielos de celdas.
    - En 2025 se comercializan chips con más de 200 capas y algunos fabricantes ya alcanzan las 300, lo que permite aumentar drásticamente la capacidad y la durabilidad sin aumentar el tamaño físico del chip.
    - Esto reduce el coste por GB y mejora la eficiencia energética y la longevidad del dispositivo (menos desgaste por escritura).
- La disposición en 3D también permite mejorar el paralelismo interno de los discos, ya que varios canales pueden operar de manera independiente entre capas.

<figure markdown="1">
  ![Comparación entre NAND plana, con una sola capa de celdas, y 3D NAND, con celdas apiladas en capas atravesadas por canales verticales](assets/almacenamiento/nand_2d_vs_3d.svg)
  <figcaption>NAND plana frente a 3D NAND. Esquema propio.</figcaption>
</figure>

- En la 3D NAND las celdas son más grandes que las de las últimas NAND planas, por lo que cada una soporta más ciclos de escritura. Gracias a esto, los fabricantes pudieron ofrecer unidades **TLC** y **QLC** fiables.
- Muchos fabricantes sustituyen la puerta flotante por una capa de **trampa de carga** (*charge trap*) que también retiene los electrones, pero resulta más fácil de apilar.

#### d) Concepto de bancos de almacenamiento 3D

- Los avances en 3D NAND permiten crear **bancos** o "pools" de almacenamiento compactos y de alta densidad en servidores, centros de datos y hasta en dispositivos personales.
- Los fabricantes combinan varios chips de 3D NAND/ V-NAND en un solo módulo para ofrecer terabytes de capacidad ocupando muy poco espacio físico.
- Los controladores modernos reparten las operaciones de lectura/escritura de manera óptima entre bancos/dispositivos, equilibrando carga y maximizando la vida útil (tecnología *wear leveling*).


---

<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
  <img src="../assets/almacenamiento/3DNAND1.png"
       alt="VNand 3D"
       style="width:49%; height:auto; display:block;" loading="lazy">
  <img src="../assets/almacenamiento/3DNAND2.webp"
       alt="VNand 3D"
       style="width:49%; height:auto; display:block;" loading="lazy">
</div>

---

#### e) Ventajas sobre tecnologías anteriores (SATA/SAS):

- **SATA** fue diseñado para discos duros mecánicos (HDD), con un ancho de banda máximo teórico de 600 MB/s (SATA III). Incluso los SSD más básicos superan este límite.
- **NVMe/PCIe** elimina las limitaciones de los buses antiguos y el cuello de botella del controlador AHCI:
    - Mayor número de operaciones de entrada/salida por segundo (IOPS).
    - Menor latencia de acceso.
    - Mejor soporte para cargas de trabajo concurrentes y virtualización.
- **SAS** (Serial Attached SCSI) sigue siendo útil en entornos empresariales, pero NVMe ofrece mejor rendimiento y menor consumo en la mayoría de escenarios.

#### Tipos de celda en las unidades NVMe

- La mayoría de los SSD NVMe de consumo usan **TLC**, que equilibra precio, capacidad y duración. Los modelos de gran capacidad y bajo precio usan **QLC**, y la **SLC** queda para entornos profesionales.
- Para compensar la lentitud de escritura de TLC y QLC, muchos SSD dedican una parte de sus celdas a funcionar **como si fueran SLC**, guardando solo 1 bit por celda. Esa **caché SLC** absorbe las escrituras rápidas.
- Cuando la caché SLC se llena, por ejemplo al copiar un archivo muy grande, la velocidad de escritura **cae de golpe** hasta la velocidad real de la celda TLC o QLC. Por eso la velocidad anunciada no siempre se mantiene en escrituras largas.

#### Formatos físicos de las unidades NVMe

Las unidades NVMe se fabrican en varios formatos:

- **M.2:** el más habitual en portátiles y sobremesas. La longitud va en el nombre: **2230**, **2242**, **2260**, **2280** o **22110** (22 mm de ancho y esa longitud en milímetros).
- **Tarjeta PCIe:** se inserta en una ranura PCIe de la placa base. Es común en servidores y estaciones de trabajo.
- **U.2:** formato de 2,5 pulgadas que se conecta con cable. Se usa en servidores.

<figure markdown="1">
  ![Dos SSD sostenidos en una mano: uno en formato mSATA, a la izquierda, y otro en formato M.2, a la derecha, más estrecho y con el conector en uno de sus extremos](assets/almacenamiento/m2_vs_msata.jpg)
  <figcaption>Un SSD mSATA (izquierda) y uno M.2 (derecha). Fuente: Wikimedia Commons.</figcaption>
</figure>

<figure markdown="1">
  ![SSD NVMe en formato M.2 2230 con una tarjeta microSD encima para comparar el tamaño](assets/almacenamiento/m2_2230_microsd.jpg)
  <figcaption>SSD NVMe M.2 2230 con una tarjeta microSD encima como referencia de tamaño. Fuente: Wikimedia Commons.</figcaption>
</figure>

<figure markdown="1">
  ![SSD NVMe en formato de tarjeta PCIe con un gran disipador negro y un soporte metálico](assets/almacenamiento/nvme_tarjeta_pcie.jpg)
  <figcaption>SSD NVMe en formato de tarjeta PCIe con disipador. Fuente: Wikimedia Commons.</figcaption>
</figure>

#### f) NVMe over Fabrics (NVMe-oF)

- Permite extender la velocidad de NVMe a través de redes de alta velocidad (Ethernet, Fibre Channel, InfiniBand), logrando almacenamiento compartido ultra rápido en centros de datos modernos.
- NVMe-oF puede conectarse a decenas o cientos de servidores a la vez, obteniendo almacenamiento escalable, tolerante a fallos y con acceso remoto casi tan rápido como el acceso local.

#### g) Aplicaciones y escenarios actuales

- Centros de datos, servicios en la nube, virtualización de escritorios (VDI), procesamiento intensivo de datos (IA, ML, Big Data).
- Equipos de alto rendimiento (workstations, servidores HPC).
- Dispositivos de consumo profesional (laptops, estaciones de trabajo portátiles).

#### h) Futuro de NVMe y memoria flash 3D

- Nuevas tecnologías como **QLC NAND** (cuatro bits por celda) permiten aún más capacidad a menor costo por GB, aunque con menor durabilidad que TLC.
- Tendencias en refrigeración avanzada, firmware especializado y optimización por software para explotar al máximo el potencial de 3D NAND y NVMe.
- Integración de inteligencia artificial para gestionar la distribución de datos, mantenimiento predictivo y aprendizaje de patrones de acceso.

---

**Resumen visual**:

| Característica            | NVMe (Non-Volatile Memory Express)   | SATA (Serial ATA)                    |
|---------------------------|--------------------------------------|--------------------------------------|
| Protocolo                 | NVMe (diseñado para SSD)             | AHCI/SATA (diseñado para HDD)        |
| Interfaz física           | PCI Express (PCIe)                   | SATA (cable y puerto específico)     |
| Velocidad de transferencia| 3.500 MB/s – 7.000 MB/s (o más)      | Máx. 600 MB/s (SATA III)             |
| Latencia                  | Muy baja (decenas de microsegundos)  | Superior (cientos de microsegundos)  |
| Número de colas           | Hasta 64.000 colas                   | 1 cola                               |
| Comandos por cola         | 64.000                               | 32                                   |
| Paralelismo               | Alto (aprovecha CPUs multinúcleo)    | Limitado                             |
| Instalación               | Directo en placa base o ranura M.2   | SATA tradicional, cableado           |
| Uso principal             | SSD de alto rendimiento, servidores  | SSD básicos y discos duros mecánicos |
| Consumo energético        | Mejor eficiencia por operación       | Más consumo relativo                 |
| Actualidad/Futuro         | Estándar en equipos modernos         | En desuso para almacenamiento rápido |

---

### Whitepapers y documentación técnica recomendada

- [SSD NVMe: conoce las ventajas y los casos de uso - SanDisk/Western Digital](https://shop.sandisk.com/es-es/blog/ssd-nvme-conoce-las-ventajas-y-los-casos-de-uso)
- [Descubrimos la tecnología SSD: NVMe, SATA, M.2 - Kingston](https://www.kingston.com/es/blog/pc-performance/ssd-difference-nvme-vs-sata-vs-m2)
- [¿Qué es NVMe? Ventajas y casos de uso - NetApp](https://www.netapp.com/es/data-storage/nvme/)
- [Avances en tecnología V-NAND de Samsung (2025)](https://gocarelectronic.com/actualidad/avances-tecnologia-v-nand-samsung)
- [Las diferencias entre NAND y V-NAND de las que todo el mundo habla - Zoostock](https://zoostock.com/blogs/news/las-diferencias-entre-nand-y-v-nand-de-las-que-todo-el-mundo-habla)
- [¿Qué son PCIe 4.0 y 5.0? - Intel Latinoamérica](https://www.intel.la/content/www/xl/es/products/docs/memory-storage/solid-state-drives/consumer/what-are-pcie-4-0-and-5-0.html)
- [¿Qué es la 3D NAND y cómo funciona? - Pure Storage](https://www.purestorage.com/es/knowledge/what-is-3d-nand.html)
- [PCI express, qué es y por qué es lo mejor para los SSD - PCComponentes](https://www.pccomponentes.com/ssd-pci-express-que-es-y-por-que-es-lo-mejor-para-los-ssd) 
- [SSD NVMe M.2 PCIe - Transferencias rápidas - Crucial](https://www.crucial.es/ssd-nvme-m2-pcie)

---

## 4. Interfaces y conexión física

Hasta ahora has visto **cómo guarda los datos** cada tecnología. Ahora toca ver **cómo se conecta** el dispositivo al equipo. Aquí aparece el error más habitual del alumnado: confundir el **formato físico** (M.2), la **interfaz** (SATA, PCIe) y el **protocolo** (AHCI, NVMe).

!!! warning "Error típico: M.2 no significa NVMe"
    **M.2** es solo la **forma** de la tarjeta y su conector. Un SSD M.2 puede ser **SATA** (protocolo AHCI) o **NVMe** (sobre PCIe). Dos SSD M.2 idénticos por fuera pueden rendir de forma muy distinta.

### 4.1. SATA

- **Conectores**: un cable de **datos** (7 pines) y un conector de **alimentación** (15 pines) desde la fuente de alimentación.
- **SATA III**: 6 Gb/s, unos **600 MB/s** teóricos y unos **550 MB/s** reales.
- **Protocolo AHCI**: pensado para HDD, con **una sola cola** de 32 comandos.
- Es **compatible hacia atrás**: un disco SATA III funciona en un puerto SATA II, pero a menos velocidad.

### 4.2. SAS

- **SAS** (*Serial Attached SCSI*) es el equivalente profesional de SATA, usado en **servidores** y cabinas de discos.
- Ofrece **doble puerto** (redundancia), mayor **robustez** y velocidades de 12 Gb/s o más.
- Una controladora SAS **acepta discos SATA**, pero un puerto SATA **no acepta discos SAS**.

### 4.3. PCIe y NVMe

- **NVMe** es el protocolo; **PCIe** es el bus por el que viaja. Un SSD NVMe usa normalmente **4 líneas** (x4).
- Cada generación de PCIe **duplica** el ancho de banda de la anterior:

| Generación | Transferencias por línea | Por línea (un sentido) | Enlace x4 (un sentido) |
|---|---|---|---|
| PCIe 3.0 | 8 GT/s | Unos 0,98 GB/s | Unos 3,9 GB/s |
| PCIe 4.0 | 16 GT/s | Unos 1,97 GB/s | Unos 7,9 GB/s |
| PCIe 5.0 | 32 GT/s | Unos 3,94 GB/s | Unos 15,8 GB/s |

Los valores son **por sentido** y descuentan la codificación 128b/130b. Algunas fuentes suman los dos sentidos y publican el doble.

- Un SSD NVMe puede presentarse en **M.2**, **U.2** o **tarjeta PCIe** (ver apartado 3.2).
- Una unidad PCIe 4.0 en una ranura PCIe 3.0 **funciona**, pero se limita a la velocidad de la ranura.

### 4.4. Almacenamiento externo: USB, Thunderbolt y USB4

| Estándar | Velocidad del enlace | Velocidad real aproximada de un SSD externo |
|---|---|---|
| USB 3.2 Gen 1 (USB 3.0) | 5 Gb/s | Unos 400-500 MB/s |
| USB 3.2 Gen 2 | 10 Gb/s | Unos 900-1.000 MB/s |
| USB 3.2 Gen 2x2 | 20 Gb/s | Unos 1.800 MB/s |
| USB4 / Thunderbolt 3 y 4 | 40 Gb/s | Hasta unos 2.800 MB/s |
| USB4 v2 / Thunderbolt 5 | 80 Gb/s | Unos 5.000-6.000 MB/s |

!!! note "Velocidad real"
    La velocidad de la tabla depende del **puerto**, del **cable** y de la **caja** del disco. Si uno de ellos es más lento, ese es el que manda. Las cifras reales son **orientativas**: salen de pruebas de distintos modelos y varían entre ellos.

    Fuentes: [PCIe (Tom's Hardware)](https://www.tomshardware.com/reviews/pcie-definition,5754.html), [USB 3.2 Gen 1, Gen 2 y Gen 2x2 (Tom's Hardware)](https://www.tomshardware.com/news/usb-3-2-explained), [USB4 v2 y Thunderbolt 5 (Tom's Hardware)](https://www.tomshardware.com/peripherals/usb/usbs-next-decade), [SSD Thunderbolt 3 (Tom's Hardware)](https://www.tomshardware.com/reviews/plugable-thunderbolt-3-nvme-external-ssd), [SSD USB 3.2 Gen 2x2 (TechRadar)](https://www.techradar.com/pro/teamgroup-pd20-external-ssd-review) y [SSD Thunderbolt 5 (Tom's Hardware)](https://www.tomshardware.com/pc-components/external-ssds/lacie-rugged-ssd-pro5-review).

### 4.5. mSATA

**mSATA** es un formato **legado**: una tarjeta pequeña con protocolo SATA que se usó en portátiles antes del M.2. Su conector se parece al de una tarjeta Mini PCIe, pero **no son compatibles**.

### 4.6. Tabla comparativa: interfaz, formato físico y protocolo

| Dispositivo | Formato físico | Interfaz | Protocolo | Velocidad aprox. |
|---|---|---|---|---|
| HDD de sobremesa | 3.5" | SATA | AHCI | 100-250 MB/s |
| SSD SATA | 2.5" | SATA | AHCI | Hasta 550 MB/s |
| SSD M.2 SATA | M.2 (key B+M o B) | SATA | AHCI | Hasta 550 MB/s |
| SSD M.2 NVMe | M.2 (key M) | PCIe x4 | NVMe | 3.500-14.000 MB/s |
| SSD de servidor | U.2 | PCIe x4 | NVMe | Según la generación PCIe |
| SSD en tarjeta | Tarjeta PCIe | PCIe x4 o más | NVMe | Según la generación PCIe |
| SSD portátil | Caja externa | USB / Thunderbolt | UASP o NVMe | Según el puerto |
| Disco de servidor | 2.5" o 3.5" | SAS | SCSI | 12 Gb/s o más |

---

## 5. Montaje físico y compatibilidad

Instalar una unidad de almacenamiento es una tarea habitual en el taller. Antes de empezar, hay que **comprobar la compatibilidad** y tomar precauciones.

!!! danger "Precauciones antes de tocar nada"
    - Desconecta el equipo de la corriente.
    - Descarga la electricidad estática (**ESD**) con una **pulsera antiestática** o tocando la carcasa metálica.
    - Sujeta las unidades por los bordes, sin tocar los chips ni los contactos.
    - **No fuerces** los conectores: si no entran, revisa la orientación y la muesca.

### 5.1. Cómo se monta cada formato

=== "HDD 3.5\""

    - Se coloca en una **bahía de 3.5"** de la caja y se sujeta con **cuatro tornillos** laterales o con raíles.
    - Se conecta el cable **SATA de datos** a la placa base y el de **alimentación** a la fuente.
    - Si hay varios discos, hay que dejar espacio para que circule el aire.

=== "SSD 2.5\""

    - Se instala en una **bahía de 2.5"** o en una bahía de 3.5" con un **adaptador** (*bracket*).
    - Usa los mismos **dos cables** que el HDD: datos y alimentación.
    - Al no tener partes móviles, no le afectan las vibraciones.

=== "SSD M.2"

    - Se inserta en el zócalo **M.2** de la placa base en ángulo y se **fija con un tornillo** en la muesca de su longitud (2230, 2242, 2260, 2280 o 22110).
    - La mayoría de las placas traen un **separador** (*standoff*) móvil que hay que colocar en la posición correcta.
    - No necesita cables: datos y alimentación van por el propio conector.
    - Si la placa trae **disipador** M.2, se coloca encima con su **thermal pad**.

### 5.2. Keys del M.2

| Key | Compatibilidad típica |
|---|---|
| **M** | SSD NVMe (PCIe x4), también SATA |
| **B** | SATA o NVMe PCIe x2 |
| **B+M** | SATA o NVMe PCIe x2; encaja en ambos zócalos |

!!! tip "Longitudes"
    Los dos primeros dígitos son el **ancho** en mm y el resto, la **longitud**: 2280 son 22 mm de ancho por 80 mm de largo. El más habitual en sobremesa es el **2280**.

### 5.3. Temperatura: disipadores y *throttling*

- Un SSD NVMe rápido **se calienta** con cargas largas.
- Si la temperatura sube demasiado, el controlador **reduce la velocidad** para protegerse: es el **throttling**.
- Un **disipador M.2** con **thermal pad** ayuda a mantener el rendimiento sostenido.

### 5.4. Líneas PCIe: CPU frente a chipset

- Las líneas PCIe pueden venir **directamente de la CPU** (menos latencia) o del **chipset** (comparte el enlace con USB, red y otros dispositivos).
- En algunas placas, la ranura de la tarjeta gráfica **reparte** sus líneas: es la **bifurcación**. Un enlace x16 puede pasar a **x8/x8** si se ocupa otra ranura, o a **x4/x4/x4/x4** con una tarjeta adaptadora para varios SSD.

### 5.5. Puertos SATA que se desactivan

En muchas placas, al instalar un SSD en ciertos zócalos **M.2**, se **desactivan** uno o varios puertos **SATA** porque comparten líneas. El **manual de la placa** indica qué combinaciones son posibles.

!!! tip "Regla de oro"
    Antes de comprar o instalar, **lee siempre el manual de la placa base**: indica qué acepta cada zócalo (SATA, NVMe o ambos), la longitud máxima y los puertos que se desactivan.

---

## 6. Sistemas de archivos, particionado y arranque

Un disco nuevo **no se puede usar** hasta que se **particiona** y se **formatea**. Aquí se decide cómo se organiza el espacio y con qué sistema de archivos.

### 6.1. MBR frente a GPT

| Característica | **MBR** (legado) | **GPT** (moderno) |
|---|---|---|
| Tamaño máximo de disco | 2 TB | Prácticamente ilimitado para el uso actual |
| Particiones | 4 primarias (o 3 primarias + 1 extendida) | Hasta 128 en Windows |
| Firmware | BIOS (*Legacy*) | UEFI (también BIOS con ciertas limitaciones) |
| Protección | Una sola copia de la tabla | Copia de seguridad de la tabla al final del disco |

!!! note "Arranque"
    Para instalar **Windows en modo UEFI**, el disco de arranque debe ser **GPT**. Con **BIOS Legacy** se usa **MBR**.

### 6.2. Tipos de partición

- **Primaria**: partición de arranque o de datos. En MBR solo puede haber cuatro.
- **Extendida**: contenedor que permite crear **particiones lógicas** dentro de ella (solo MBR).
- **EFI (ESP)**: pequeña partición con los archivos de arranque en sistemas UEFI.
- **Recuperación**: contiene herramientas para restaurar el sistema.

### 6.3. Sistemas de archivos

| Sistema | Uso principal | Observaciones |
|---|---|---|
| **FAT32** | Memorias USB, tarjetas SD, partición EFI | Compatible con casi todo; **archivos de hasta 4 GB** |
| **exFAT** | Memorias USB y discos externos | Sin límite práctico de 4 GB; compatible con Windows, macOS y Linux moderno |
| **NTFS** | Windows | Permisos, cifrado, compresión; macOS solo lo **lee** por defecto |
| **ext4** | Linux | Sistema estándar en muchas distribuciones |
| **APFS** | macOS e iOS | Optimizado para SSD; solo para entornos Apple |
| **ReFS** | Windows (servidores y almacenamiento avanzado) | Orientado a resiliencia frente a corrupción de datos |

!!! tip "¿Cuál elijo?"
    - **Disco del sistema en Windows** → NTFS.
    - **Pendrive para llevar entre Windows, macOS y Linux** → exFAT.
    - **Dispositivo muy antiguo o que solo reconoce FAT** → FAT32.
    - **Sistema en Linux** → ext4.

---

## 7. RAID, copias de seguridad y almacenamiento en red

### 7.1. RAID

**RAID** combina varios discos para mejorar el **rendimiento**, la **disponibilidad** o ambos.

| Nivel | Discos mínimos | Qué hace | Tolera fallos | Capacidad útil |
|---|---|---|---|---|
| **RAID 0** | 2 | Reparte los datos entre discos (*striping*) | 0 | Suma de todos |
| **RAID 1** | 2 | Copia idéntica en cada disco (*mirror*) | Todos menos uno | Un solo disco |
| **RAID 5** | 3 | Reparto con **una** paridad | 1 | N − 1 discos |
| **RAID 6** | 4 | Reparto con **dos** paridades | 2 | N − 2 discos |
| **RAID 10** | 4 | Espejo de pares repartidos (1 + 0) | 1 por par | La mitad |
| **JBOD** | 1 | Discos independientes o unidos sin redundancia | 0 | Suma de todos |

```mermaid
flowchart LR
    D[Datos A B C D] --> R0[RAID 0: A,C en disco 1 y B,D en disco 2]
    D --> R1[RAID 1: A B C D en disco 1 y copia en disco 2]
    D --> R5[RAID 5: datos y paridad repartidos en 3 discos]
```

- **RAID por hardware**: lo gestiona una controladora dedicada.
- **RAID por software**: lo gestiona el sistema operativo (por ejemplo, espacios de almacenamiento de Windows o `mdadm` en Linux).

!!! danger "RAID no es una copia de seguridad"
    RAID mantiene el servicio si **falla un disco**, pero **no protege** de borrados accidentales, virus, ransomware ni fallos de la controladora. Si se borra un archivo en un RAID 1, se borra en **todos** los discos.

### 7.2. Tipos de copia de seguridad

| Tipo | Qué copia | Ventaja | Inconveniente |
|---|---|---|---|
| **Completa** | Todo | Restauración sencilla | Tarda más y ocupa más |
| **Incremental** | Los cambios desde la **última copia** (de cualquier tipo) | Muy rápida y ligera | La restauración necesita toda la cadena |
| **Diferencial** | Los cambios desde la **última completa** | Restauración más sencilla que la incremental | Crece cada día hasta la próxima completa |

- **Snapshot**: «foto» de un sistema de archivos en un instante concreto. Es útil para volver atrás rápido, pero **no sustituye** a la copia, porque está en el mismo almacenamiento.
- **Sincronización frente a copia**: sincronizar mantiene dos ubicaciones **iguales**, de modo que un borrado también se **propaga**. Una copia de seguridad conserva **versiones**.

### 7.3. Regla 3-2-1

```mermaid
flowchart TD
    A[3 copias de los datos] --> B[2 en medios distintos]
    B --> C[1 fuera de la ubicación]
```

### 7.4. NAS, SAN, DAS y nube

| Sistema | Qué es | Acceso | Uso típico |
|---|---|---|---|
| **DAS** | Almacenamiento conectado directamente a un equipo | Bloques, por USB, SATA o SAS | Disco externo, discos internos |
| **NAS** | Dispositivo en la red que comparte **carpetas** | Archivos (SMB, NFS) | Casa y pequeñas empresas |
| **SAN** | Red dedicada que ofrece **bloques** a servidores | Bloques (iSCSI, Fibre Channel) | Centros de datos |
| **Nube** | Almacenamiento ofrecido por Internet | Archivos u objetos | Copias externas, colaboración |

---

## 8. Mantenimiento y diagnóstico

### 8.1. Mantenimiento interno del SSD

- **TRIM**: el sistema operativo indica qué bloques ya no se usan.
- **Garbage collection**: el SSD reorganiza internamente sus bloques.
- **Wear leveling**: reparte las escrituras para que todas las celdas se desgasten por igual.

### 8.2. S.M.A.R.T.: atributos importantes

S.M.A.R.T. es el sistema de **autodiagnóstico** de los discos. Algunos atributos que conviene vigilar:

| Atributo | Qué indica | Señal de alarma |
|---|---|---|
| **Reallocated Sector Count** | Sectores defectuosos reasignados | Valor que sube |
| **Current Pending Sector** | Sectores inestables pendientes de reasignar | Cualquier valor mayor que 0 |
| **Temperature** | Temperatura del disco | Valores altos y sostenidos |
| **Power-On Hours** | Horas de funcionamiento | Referencia de edad |
| **UDMA CRC Error Count** | Errores de transmisión del cable | Suele indicar un cable o conector defectuoso |
| **Percentage Used / Wear Leveling Count** (SSD) | Desgaste de las celdas | Valor próximo al 100 % |

### 8.3. Herramientas habituales

| Herramienta | Sistema | Para qué se usa |
|---|---|---|
| **CrystalDiskInfo** | Windows | Ver el estado S.M.A.R.T. y la temperatura |
| **smartctl** (smartmontools) | Linux, Windows, macOS | Consultar S.M.A.R.T. desde la terminal |
| **GParted** | Linux | Gestionar particiones de forma gráfica |
| **diskpart** | Windows | Gestionar discos y particiones desde la terminal |
| **chkdsk** | Windows | Comprobar y reparar el sistema de archivos |
| **fsck** | Linux | Comprobar y reparar el sistema de archivos |

### 8.4. Desfragmentación, borrado seguro y firmware

!!! warning "Desfragmentar solo los HDD"
    La **desfragmentación** tiene sentido en un **HDD**. En un **SSD** no mejora el rendimiento y añade **escrituras innecesarias**. Windows ya se ocupa de optimizarlo con TRIM.

- **Borrado seguro** (*Secure Erase*): elimina todos los datos antes de reutilizar o desechar un disco. En SSD se usa el comando propio del fabricante o *Secure Erase* / *Sanitize*; formatear **no basta**.
- **Actualización de firmware**: puede corregir errores y mejorar la estabilidad. Hay que hacer **copia previa** y no interrumpir la alimentación durante el proceso.

### 8.5. Diagnóstico de fallos

| Síntoma | Causas probables | Qué comprobar |
|---|---|---|
| **El disco no aparece** | Cable o conector flojo, puerto desactivado, zócalo M.2 incompatible | Reconectar, probar otro cable o puerto, revisar la BIOS/UEFI y el manual de la placa |
| **Ruidos (clics, chirridos)** | Fallo mecánico en un HDD | **Apagar** y hacer copia cuanto antes |
| **Sectores defectuosos** | Desgaste o daño de la superficie | Revisar S.M.A.R.T. y ejecutar `chkdsk` o `fsck` |
| **Sobrecalentamiento** | Poca ventilación o sin disipador | Mejorar la refrigeración y colocar disipador en M.2 |
| **Errores S.M.A.R.T.** | Fallo inminente | Copia de seguridad inmediata y sustitución |
| **Velocidad baja** | *Throttling*, SSD casi lleno, puerto o cable limitante | Comprobar temperatura, espacio libre y estándar del puerto |

### 8.6. Temperatura y refrigeración

- Mantén un **flujo de aire** adecuado en la caja, especialmente con varios HDD.
- En SSD NVMe rápidos, usa **disipador** y no los coloques justo bajo una tarjeta gráfica caliente.
- Un SSD **casi lleno** rinde menos: conviene dejar espacio libre.

---

## 9. Contenidos de ampliación

### 9.1. Almacenamiento en móviles y equipos económicos

- **eMMC**: memoria flash **soldada** a la placa con su controlador. Es barata y habitual en tabletas y portátiles básicos, pero más lenta.
- **UFS** (*Universal Flash Storage*): estándar más rápido, usado en **móviles** actuales.

### 9.2. Tarjetas SD y microSD

| Marca | Significado |
|---|---|
| **UHS-I, UHS-II** | Bus de la tarjeta; UHS-II es más rápido y tiene una segunda fila de contactos |
| **U1, U3** | Velocidad mínima sostenida de escritura (10 y 30 MB/s) |
| **V30, V60, V90** | Clase de vídeo: 30, 60 y 90 MB/s mínimos sostenidos |
| **A1, A2** | Rendimiento al ejecutar **aplicaciones** (útil en móviles y consolas) |

### 9.3. Cifrado en reposo

| Sistema | Herramienta |
|---|---|
| Windows | **BitLocker** |
| Linux | **LUKS** |
| macOS | **FileVault** |

Cifrar el disco protege los datos si el equipo se **pierde o se roba**. Hay que guardar la **clave de recuperación** en un lugar seguro.

### 9.4. Tendencias

- **PCIe 5.0 y 6.0**: duplican el ancho de banda en cada generación.
- **NVMe 2.0** y **CXL**: nuevos modos de conectar almacenamiento y memoria en servidores.
- **USB4 v2** y **Thunderbolt 5**: hasta 80 Gb/s en almacenamiento externo.
- **QLC y PLC**: más bits por celda y mayor capacidad.
- **HAMR y MAMR**: grabación asistida por calor o por microondas para aumentar la capacidad de los HDD.

### 9.5. Sostenibilidad

- Un disco consume energía durante toda su vida útil: los SSD gastan menos que los HDD.
- Los discos averiados o retirados son **residuos electrónicos** (RAEE): deben llevarse a un punto de **reciclaje** autorizado.
- Antes de reciclar o regalar un disco, haz un **borrado seguro** de los datos.

---

## Fuentes de las imágenes

- Un SSD mSATA y uno M.2: <https://commons.wikimedia.org/wiki/File:M.2_and_mSATA_SSDs_comparison.jpg> – Autor: Anand Lal Shimpi (anandtech.com). Licencia: CC BY-SA 4.0.
- SSD NVMe M.2 2230 con una tarjeta microSD: <https://commons.wikimedia.org/wiki/File:M.2_2230_M-key_SSD_in_comparison_with_Micro-SD_card.jpg> – Autor: Phiarc. Licencia: CC BY-SA 4.0.
- SSD NVMe en tarjeta PCIe: <https://commons.wikimedia.org/wiki/File:HGST_SN150_NVMe_flash_SSD,_PCI-E_add-in_card.jpg> – Autor: Dmitry Nosachev. Licencia: CC BY-SA 4.0.
- Niveles de carga de una celda NAND, NAND plana frente a 3D NAND, camino de los datos SATA y NVMe, y partes internas de un SSD: esquemas propios.
- Corte físico de un HDD, magnetización longitudinal y perpendicular, pistas y sectores de un HDD, celda SLC, acciones de una celda NAND, disco óptico y arquitectura 3D NAND: imágenes ya incluidas en el repositorio; no constan la fuente original, el autor ni la licencia.

---

**Fecha de actualización:** 17/12/2026
