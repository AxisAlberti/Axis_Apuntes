---
title: "U7 - CMOS BIOS/UEFI"
description: "Memoria CMOS, BIOS y UEFI: pila, configuración, actualización y mantenimiento"
summary: "Memoria CMOS y firmware BIOS/UEFI: qué son, cómo se configuran, se actualizan y se mantienen"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2025-10-01
icon: "material/file-document-outline"
permalink: /mm/u07/7-1-cmos-y-uefi
categories:
    - "MON"
tags:
    - "cmos"
    - "bios"
    - "uefi"
    - "firmware"
---

# U7 - CMOS BIOS/UEFI

Cuando se enciende un ordenador, antes de que aparezca el sistema operativo, hay dos elementos que trabajan juntos: el **firmware** (BIOS o UEFI), que es el programa grabado en la placa base que pone el equipo en marcha, y la **memoria CMOS**, donde la placa guarda su configuración (la fecha, la hora, el orden de arranque, etc.).

Conocerlos es importante en el mantenimiento: una pila agotada, un ajuste incorrecto o una actualización de firmware mal hecha pueden impedir que un equipo arranque. En esta unidad aprenderás qué son, cómo se accede a su configuración, cómo se actualizan y cómo se resuelven los problemas más habituales.

!!! note "Qué no se trata en esta unidad"
    El proceso de encendido en detalle (POST, pitidos y códigos de error de arranque) se estudia en el [Anexo 6: BIOS, UEFI y proceso de encendido](../../A6/teoria/A6-BIOS-UEFI-y-proceso-de-encendido.md).

## Objetivos de aprendizaje

- Explicar qué es la memoria CMOS, dónde se encuentra y por qué necesita una pila.
- Distinguir la memoria CMOS, el reloj de tiempo real (RTC) y el firmware (BIOS/UEFI).
- Diferenciar la BIOS clásica del UEFI y reconocer las ventajas del UEFI.
- Acceder al Setup del firmware y configurar los parámetros básicos (fecha y hora, orden de arranque y seguridad).
- Actualizar el firmware aplicando las precauciones necesarias.
- Diagnosticar los síntomas de una pila agotada y resetear la CMOS por distintos métodos.

---

## Vocabulario

| Término | Definición |
|---|---|
| **CMOS** | Tecnología de bajo consumo; también, la pequeña memoria de la placa que guarda la configuración. |
| **Memoria CMOS** | Memoria volátil que almacena la fecha, la hora y ajustes del firmware, alimentada por una pila. |
| **Pila / batería CMOS** | Pila de botón (normalmente CR2032, de 3 V) que mantiene activas la CMOS y el reloj con el equipo apagado. |
| **RTC** | *Real-Time Clock*: circuito que cuenta la fecha y la hora aunque el equipo esté apagado. |
| **Firmware** | Programa grabado en un chip de la placa que controla el hardware a bajo nivel. |
| **BIOS** | Firmware clásico del PC, con interfaz de texto y arranque desde discos MBR. |
| **UEFI** | Sucesor de la BIOS, con interfaz gráfica, discos GPT y Secure Boot. |
| **Setup** | Programa de configuración del firmware, al que se accede al encender el equipo. |
| **EEPROM** | Memoria que se borra y se escribe eléctricamente, usada en las primeras BIOS reprogramables. |
| **Flash SPI** | Memoria flash de la placa donde se guarda el firmware UEFI actual. |
| **Secure Boot** | Función del UEFI que solo permite arrancar software firmado y de confianza. |
| **TPM** | Módulo de seguridad que guarda claves de cifrado (fTPM en AMD, PTT en Intel). |
| **CSM** | Módulo de compatibilidad que permite arrancar sistemas antiguos al estilo BIOS. |
| **Reseteo de la CMOS** | Borrar la configuración para volver a los valores de fábrica, por menú, pila o jumper. |
| **MBR / GPT** | Esquemas de particiones: MBR (legado, hasta 2 TB) y GPT (moderno). |

---

## 1. La memoria CMOS

### 1.1. ¿Qué es la CMOS?

La **memoria CMOS** (*Complementary Metal-Oxide-Semiconductor*) es una pequeña memoria de **muy bajo consumo** que hay en la placa base. Guarda parte de la **configuración del sistema**: la fecha y la hora, el orden de arranque, las contraseñas del firmware y otros ajustes de hardware.

Su característica principal es que es **volátil**: si se queda sin energía, pierde los datos. Por eso necesita una **pila** que la alimente de forma constante, incluso con el equipo apagado y desenchufado.

!!! warning "Dónde se guarda realmente la configuración"
    Depende de la placa:

    - En equipos **antiguos**, casi toda la configuración vive en la CMOS y desaparece si la pila se agota.
    - En placas **actuales con UEFI**, buena parte de los ajustes se guardan en la memoria **flash SPI** del firmware, que no necesita pila. La pila mantiene sobre todo el **reloj (RTC)** y unos pocos datos de configuración.

    En ambos casos, al **resetear la CMOS** se restauran los valores de fábrica, y con la pila agotada **se pierde siempre la fecha y la hora**. Qué ajustes se pierden exactamente depende de cada placa.

!!! note "Ubicación en las placas actuales"
    Antiguamente la CMOS era un chip propio junto a la pila. En placas actuales, como las **Z790**, la CMOS y el reloj están **integrados en el chipset (PCH)**. En la foto (Gigabyte Z790 AERO G, con el disipador quitado), la CMOS y el RTC residen en el PCH.

<figure markdown="1">
  ![Placa base Gigabyte Z790 AERO G con el disipador del chipset retirado; abajo a la derecha se ve la pila de botón](assets/cmos/placa.webp)
  <figcaption>Placa base Gigabyte Z790 AERO G, con el disipador del chipset retirado. La pila de botón se ve abajo a la derecha.</figcaption>
</figure>

**Breve historia.** La memoria CMOS se hizo estándar con el **IBM PC AT (1984)**, que incorporó un reloj con batería basado en el chip Motorola MC146818. Ese chip guardaba el reloj y unas decenas de bytes de configuración. Desde entonces, el bajo consumo y la fiabilidad han mantenido esta solución en todos los PC, aunque hoy muchas funciones han pasado al firmware UEFI y a la memoria flash.

**Comparación con otras memorias:**

| Memoria | ¿Volátil? | Qué guarda |
|---|---|---|
| **RAM** | Sí | Programas y datos en uso; se pierde al apagar |
| **CMOS** | Sí, pero alimentada por pila | Fecha, hora y parte de la configuración de la placa |
| **ROM / flash** | No | El firmware (BIOS/UEFI), de forma permanente |

```mermaid
flowchart LR
    P["Pila CR2032"] --> R["RTC<br/>reloj de tiempo real"]
    P --> C["Memoria CMOS<br/>ajustes básicos"]
    F["Flash SPI<br/>firmware BIOS/UEFI"] --> S["Setup<br/>configuración"]
    C --> S
    R --> SO["Sistema operativo<br/>lee la fecha y la hora"]
    S --> A["Arranque del equipo"]
```

### 1.2. La pila (o batería) de la CMOS

La pila más habitual es la **CR2032**: una pila de botón de litio de **3 V**. Está en un portapilas visible de la placa base, normalmente cerca de las ranuras de expansión o en la zona baja de la placa.

- **Función:** alimenta la CMOS y el reloj cuando el equipo está apagado y desenchufado.
- **Duración:** entre **3 y 10 años**, según el uso y la calidad de la pila. No hace falta cambiarla por calendario: se sustituye **cuando aparecen los síntomas** (apartado 5.1).
- **Cambio:** con el equipo apagado y desconectado, se libera el pequeño clip que la sujeta y se coloca una pila del mismo tipo **respetando la polaridad**.

<figure markdown="1">
  ![Pila CR2032 en su portapilas de una placa base, junto a conectores y un botón](assets/cmos/pila_cr2032_placa.jpg)
  <figcaption>Pila CR2032 montada en su portapilas de la placa base.</figcaption>
</figure>

<figure markdown="1">
  ![Pila de botón CR2032 de la placa base](assets/cmos/pila.avif)
  <figcaption>Pila de botón tipo CR2032 en otra placa base: se aprecia la marca «2032 3V».</figcaption>
</figure>

!!! tip "Cómo detectar que está agotada"
    Los síntomas más claros son la pérdida de fecha y hora y los mensajes de error al encender. Se detallan en el apartado 5.1.

### 1.3. Información que guarda la CMOS

La CMOS y el firmware guardan los **valores que el usuario o el fabricante pueden modificar** y que el firmware lee en cada arranque. Según la placa, estos ajustes están en la CMOS o en la flash del UEFI (apartado 1.1); para el usuario, el resultado es el mismo.

| Parámetro | Descripción |
|---|---|
| Fecha y hora | Mantiene la fecha y la hora del sistema |
| Secuencia de arranque | Orden de los dispositivos desde los que se carga el sistema operativo |
| Frecuencia y voltaje de la CPU | Ajustes del reloj y los voltajes del procesador (overclock) |
| Configuración de la memoria | Velocidades, latencias y perfiles XMP/EXPO de la RAM |
| Control de energía | Gestión energética y modos de ahorro |
| Control de ventiladores | Velocidad y perfiles de los ventiladores |
| Opciones de seguridad | Contraseñas del firmware y bloqueo del arranque |
| Periféricos integrados | Audio, red, gráficos y otros dispositivos de la placa |
| Virtualización | Activación o desactivación de la virtualización por hardware |
| Control de dispositivos | Habilitación de puertos USB, SATA, red, etc. |

### 1.4. Reloj de tiempo real (RTC)

El **RTC** (*Real-Time Clock*) es el circuito que **cuenta el tiempo** (año, mes, día, hora, minutos y segundos) aunque el equipo esté apagado. Se alimenta de la misma pila que la CMOS.

- El sistema operativo **lee la fecha y la hora** del RTC al arrancar y luego mantiene su propio reloj.
- Si la pila se agota, el RTC **se desconfigura**: el equipo arranca con una fecha antigua (por ejemplo, la de fabricación de la placa).
- Una fecha incorrecta provoca problemas aparentemente ajenos al hardware: **certificados web no válidos**, errores en las actualizaciones, archivos con fechas incorrectas o fallos de sincronización.

!!! tip "Equipos con Windows y Linux (arranque dual)"
    Windows guarda en el RTC la **hora local**, mientras que Linux suele guardar la hora **UTC**. Si en un equipo con ambos sistemas la hora aparece desfasada unas horas al cambiar de uno a otro, **no es un fallo de la pila**: es esta diferencia de criterio entre sistemas.

---

## 2. El firmware del equipo: BIOS y UEFI

### 2.1. ¿Qué es el firmware?

El **firmware** es un programa **grabado en un chip de la propia placa base**. Está a medio camino entre el hardware y el software:

- **Hardware:** los componentes físicos.
- **Firmware:** el programa permanente que vive en un chip y controla esos componentes a bajo nivel.
- **Software:** los programas que se instalan y se ejecutan sobre el sistema operativo.

En un PC, el firmware **inicializa el hardware y da paso al sistema operativo**. Tiene dos formas: la **BIOS** clásica y el **UEFI**, su sucesor. Aquí solo se estudia su papel a nivel conceptual: el proceso de encendido en detalle queda fuera de esta unidad.

### 2.2. La BIOS clásica

La **BIOS** (*Basic Input/Output System*, sistema básico de entrada/salida) apareció con el IBM PC original (1981) y se mantuvo con pocos cambios durante décadas.

**Características:**

- Funciona en **modo de 16 bits**.
- Tiene una interfaz de **texto**, que se maneja sobre todo con el teclado.
- Arranca desde discos con tabla de particiones **MBR**.

**Limitaciones:**

- No admite discos de **más de 2 TB** como disco de arranque.
- Interfaz poco intuitiva y pocas opciones de seguridad.
- Es lenta y difícil de ampliar con nuevos controladores.

<figure markdown="1">
  ![Pantalla azul de una BIOS Award con el menú CMOS Setup Utility](assets/cmos/bios_award_setup.png)
  <figcaption>Setup de una BIOS Award clásica: interfaz de texto con menús como «Standard CMOS Features» y «Advanced BIOS Features».</figcaption>
</figure>

### 2.3. UEFI: la evolución de la BIOS

El **UEFI** (*Unified Extensible Firmware Interface*) sustituye a la BIOS. Nació de la interfaz EFI que Intel desarrolló a finales de los años 90 y hoy lo mantiene el UEFI Forum.

**Ventajas frente a la BIOS:**

- **Interfaz gráfica**, con soporte de ratón y, a menudo, en varios idiomas.
- Arranque desde discos **GPT**, con soporte para **discos de más de 2 TB**.
- **Arranque más rápido** (*Fast Boot*).
- **Seguridad:** admite **Secure Boot**, que solo deja arrancar software firmado.
- Diseño **modular**, que facilita añadir controladores y funciones.

| Característica | BIOS clásica | UEFI |
|---|---|---|
| Interfaz | Texto | Gráfica, con ratón |
| Tabla de particiones | MBR | GPT (y MBR por compatibilidad) |
| Discos de arranque | Hasta 2 TB | Más de 2 TB |
| Seguridad | Contraseñas | Contraseñas y Secure Boot |
| Velocidad de arranque | Más lenta | Más rápida |

!!! note "Modo de compatibilidad (CSM)"
    Muchas placas incluyen un **CSM** (*Compatibility Support Module*) que permite arrancar sistemas antiguos al estilo BIOS. Algunas placas recientes ya no lo incluyen, por lo que conviene comprobarlo antes de instalar un sistema operativo antiguo.

### 2.4. El chip de la BIOS/UEFI

El firmware se guarda en un chip de memoria **no volátil** de la placa base, que **conserva el programa sin energía**:

- Las primeras BIOS usaban memorias **ROM** y **EPROM**, que no se podían (o era difícil) reprogramar.
- Después se pasó a **EEPROM** y, sobre todo, a memoria **flash**, que se borra y se escribe **eléctricamente**.
- Hoy el firmware UEFI se guarda en un pequeño chip de **flash SPI** soldado a la placa.

Por ser flash, el firmware **se puede actualizar** sin cambiar el chip (apartado 4). La diferencia con la pila es importante: el chip del firmware **no necesita pila** para conservar el programa, mientras que la CMOS y el RTC **sí**.

<figure markdown="1">
  ![Placa antigua con el chip de BIOS en un zócalo y restos verdes de corrosión de la pila](assets/cmos/placas_antiguas_bios_corrosion.jpg)
  <figcaption>Placa antigua: a la izquierda, el chip de la BIOS (etiquetado «AMI 386 BIOS») en su zócalo, junto al portapilas con restos verdes de corrosión.</figcaption>
</figure>

---

## 3. Acceso y configuración del firmware (Setup)

El **Setup** es el programa de configuración del firmware, donde se modifican los parámetros de la placa base.

### 3.1. Cómo entrar en el Setup

Hay que pulsar una tecla **repetidamente nada más encender el equipo**, antes de que arranque el sistema operativo. La tecla depende del fabricante, igual que la del **menú de arranque** (apartado 3.4):

| Fabricante | Tecla del Setup | Tecla del menú de arranque |
|---|---|---|
| ASUS | **Supr** (*Del*) o F2 | F8 (en portátiles, Esc) |
| MSI | **Supr** | F11 |
| Gigabyte | **Supr** | F12 |
| ASRock | F2 o **Supr** | F11 |
| Acer | F2 o Supr | F12 |
| Dell | F2 | F12 |
| HP | Esc y luego F10 | Esc y luego F9 |
| Lenovo | F1 o F2 | F12 |

!!! warning "Las teclas pueden variar"
    La tecla depende también del modelo y de la versión del firmware. Normalmente aparece en pantalla durante unos segundos al encender el equipo; si no, hay que consultar el manual.

!!! tip "Desde Windows"
    Si el arranque rápido no deja tiempo para pulsar la tecla, se puede entrar desde Windows. En **Windows 11**: *Sistema → Recuperación → Inicio avanzado → Reiniciar ahora*. En **Windows 10**: *Actualización y seguridad → Recuperación → Inicio avanzado → Reiniciar ahora*. Después: *Solucionar problemas → Opciones avanzadas → Configuración de firmware UEFI*.

### 3.2. Pantallas y menús típicos

La interfaz varía según el fabricante, pero suele tener estas secciones:

- **Main / Inicio:** información básica (modelo, versión del firmware, fecha y hora).
- **Advanced / Avanzado:** CPU, memoria, almacenamiento, puertos y periféricos integrados.
- **Boot / Arranque:** orden de los dispositivos de arranque.
- **Security / Seguridad:** contraseñas y Secure Boot.
- **Exit / Salir:** guardar, descartar y restaurar valores.

Muchas placas UEFI ofrecen un **modo sencillo** (en ASUS, *EZ Mode*), con lo más importante en una sola pantalla, y un **modo avanzado** con todas las opciones.

<figure markdown="1">
  ![Pantalla principal del Setup de un ThinkPad con la versión del firmware UEFI y datos del equipo](assets/cmos/setup_thinkpad_main.webp)
  <figcaption>Pantalla principal del Setup de un portátil ThinkPad T430: versión del firmware, fecha del firmware, procesador y memoria instalada. Arriba, las pestañas Main, Config, Advanced, Security, Startup y Restart.</figcaption>
</figure>

### 3.3. Parámetros habituales de configuración

- **Fecha y hora** del sistema.
- **Detección de discos y unidades:** comprobar que el firmware reconoce los discos SATA y NVMe conectados.
- **Modo de los controladores SATA:** AHCI (habitual) o RAID.
- **Memoria:** activar el perfil **XMP/EXPO** para que la RAM funcione a su velocidad anunciada.
- **Virtualización:** activar la virtualización por hardware si se van a usar máquinas virtuales.
- **Periféricos integrados:** activar o desactivar audio, red, puertos USB, etc.
- **Ventiladores:** perfiles de velocidad según la temperatura.

### 3.4. Orden de búsqueda de dispositivos de arranque

El firmware **busca el sistema operativo en los dispositivos** según un orden de prioridad que se configura en la sección *Boot* (o *Startup*).

- Se puede poner primero el **disco del sistema** y dejar el USB para instalaciones.
- Casi todas las placas ofrecen un **menú de arranque** que se abre con una tecla (tabla del apartado 3.1) para elegir un dispositivo **solo esa vez**, sin cambiar el orden.
- En UEFI cada sistema instalado aparece como una **entrada de arranque** (por ejemplo, «Windows Boot Manager»), y los dispositivos USB pueden aparecer dos veces: en modo UEFI y en modo Legacy.

<figure markdown="1">
  ![Menú Startup del Setup de un ThinkPad con las opciones de arranque UEFI y Legacy y la opción CSM](assets/cmos/setup_thinkpad_boot.webp)
  <figcaption>Menú de arranque (Startup) del Setup: modo UEFI/Legacy, soporte CSM y opción de mostrar el menú de dispositivos con F12.</figcaption>
</figure>

!!! tip "Instalar un sistema desde USB"
    Para instalar un sistema operativo, lo más cómodo es usar el menú de arranque de un solo uso y no cambiar el orden definitivo.

### 3.5. Opciones de seguridad del firmware

- **Contraseña de administrador (*Supervisor*):** protege el acceso al Setup para que nadie cambie los ajustes.
- **Contraseña de usuario o de arranque:** se pide al encender el equipo.
- **Secure Boot:** comprueba que el cargador del sistema está firmado por una entidad de confianza y bloquea el software no autorizado. Algunas distribuciones de Linux o sistemas antiguos pueden requerir desactivarlo.
- **TPM** (*fTPM* en AMD, *PTT* en Intel): módulo de seguridad que guarda claves de cifrado. **Windows 11** exige TPM 2.0 y Secure Boot.
- **Bloqueo de puertos USB** o de dispositivos de arranque externos.

<figure markdown="1">
  ![Menú de Secure Boot del Setup de un ThinkPad con la opción desactivada y su ayuda a la derecha](assets/cmos/setup_thinkpad_secureboot.webp)
  <figcaption>Menú Secure Boot del Setup, con la opción desactivada. La ayuda de la derecha explica que, al activarlo, se impide que se ejecuten sistemas operativos no autorizados.</figcaption>
</figure>

!!! warning "Cuidado con las contraseñas"
    Si se olvida una contraseña del firmware, normalmente hay que **resetear la CMOS** (apartado 5.2). En algunos portátiles de marca la contraseña **no se borra** de esa forma y hay que acudir al servicio técnico.

!!! warning "BitLocker y el firmware"
    En un equipo con **BitLocker** (cifrado de disco de Windows), cambiar ajustes de arranque, Secure Boot o TPM, actualizar el firmware o resetear la CMOS puede hacer que Windows **pida la clave de recuperación** al arrancar. Antes de tocar nada, **localiza la clave** (normalmente asociada a la cuenta de Microsoft del usuario o de la organización).

### 3.6. Guardar, salir y restaurar valores por defecto

- **Save Changes and Exit** (normalmente la tecla **F10**): guarda los cambios y reinicia.
- **Discard Changes and Exit:** sale sin guardar.
- **Load Optimized Defaults / Load Setup Defaults:** restaura los valores de fábrica.

Conviene **cargar los valores por defecto** cuando el equipo se comporta de forma extraña tras tocar ajustes o después de actualizar el firmware. Después hay que volver a configurar la fecha, el orden de arranque, el XMP/EXPO y lo demás.

---

## 4. Actualización del firmware

### 4.1. ¿Por qué y cuándo actualizar?

- **Compatibilidad con hardware nuevo**, por ejemplo, un procesador más reciente en la misma placa.
- **Corrección de errores** de funcionamiento y estabilidad.
- **Mejoras de seguridad**, ante vulnerabilidades del firmware.
- **Mejoras de compatibilidad** con memorias y dispositivos.

!!! tip "Regla práctica"
    Si el equipo funciona bien y la actualización no corrige nada que necesites, **no hay que actualizar**. Se actualiza cuando hay un motivo concreto.

### 4.2. Métodos de actualización

- **Desde el propio firmware**, con una utilidad integrada (por ejemplo, *EZ Flash* en ASUS, *M-Flash* en MSI, *Q-Flash* en Gigabyte o *Instant Flash* en ASRock): se copia el archivo del firmware en un USB y se selecciona desde el Setup. Es el método más seguro.
- **Desde el sistema operativo**, con la utilidad del fabricante (habitual en portátiles de marca). Es cómodo, pero menos recomendable en placas de sobremesa.
- **Con un botón especial** (*BIOS Flashback* en ASUS y similares en otras marcas): permite actualizar **sin CPU ni memoria**, solo con un USB y la placa conectada a la corriente.
- Algunas placas llevan **doble chip de firmware** (*Dual BIOS*), que sirve de copia de seguridad.

!!! note "El USB para el Flashback"
    Este método suele exigir un USB formateado en **FAT32** y que el archivo del firmware se **renombre** como indica el manual de la placa. Hay que seguir las instrucciones del fabricante al pie de la letra.

<figure markdown="1">
  ![Menú UEFI BIOS Update Option del Setup de un ThinkPad con la opción Flash BIOS Updating by End-Users](assets/cmos/setup_thinkpad_actualizacion.webp)
  <figcaption>Opciones de actualización del firmware en el Setup: permitir que el usuario actualice el firmware y proteger contra versiones anteriores (Secure RollBack Prevention).</figcaption>
</figure>

### 4.3. Riesgos y precauciones

Si la actualización se **interrumpe** (un corte de luz, un apagado manual), el firmware queda corrupto y la placa puede **no arrancar**.

1. **Identifica el modelo exacto** de la placa y la versión actual del firmware.
2. Descarga el archivo **solo de la web oficial del fabricante**, para tu modelo y revisión.
3. Lee las **notas de la versión**: algunas actualizaciones exigen pasos intermedios.
4. **Anota** los ajustes importantes del Setup, porque se pueden perder.
5. Si el equipo usa **BitLocker**, localiza la **clave de recuperación** y **suspende la protección** antes de actualizar (y reactívala después).
6. Conecta el portátil a la **corriente** y, si es posible, usa un **SAI** en sobremesa.
7. **No apagues ni reinicies** el equipo durante el proceso, ni retires el USB.
8. Al terminar, carga los valores por defecto y reconfigura.

```mermaid
flowchart TD
    A["¿Hay un motivo concreto<br/>para actualizar?"] -->|No| B["No actualizar"]
    A -->|Sí| C["Identificar modelo y versión<br/>de la placa"]
    C --> D["Descargar el firmware<br/>de la web oficial"]
    D --> E["Guardar la clave de BitLocker<br/>y anotar los ajustes"]
    E --> F["Conectar a la corriente<br/>o usar un SAI"]
    F --> G["Actualizar con la utilidad<br/>del firmware o con Flashback"]
    G --> H["No apagar durante el proceso"]
    H --> I["Cargar valores por defecto<br/>y reconfigurar"]
```

---

## 5. Mantenimiento y resolución de problemas

### 5.1. Síntomas de pila CMOS agotada

- La **fecha y la hora** se pierden cada vez que se apaga el equipo.
- Mensajes al arrancar como «CMOS Checksum Error», «CMOS Battery Failure» o «CMOS Settings Wrong».
- La **configuración no se conserva**: orden de arranque o perfiles XMP que vuelven a los valores por defecto.
- Imposibilidad de **guardar cambios** en el Setup.
- Problemas con certificados web o actualizaciones por una fecha incorrecta.

!!! tip "Comprobación rápida"
    Si la fecha y la hora se desajustan **cada vez que se apaga el equipo**, lo más probable es que la pila esté agotada. Con un multímetro, una pila CR2032 nueva marca en torno a 3 V. Como valor **orientativo**, por debajo de unos 2,8 V ya conviene sustituirla. Hay que medirla **fuera de la placa** y no sustituye a los síntomas.

!!! warning "Pilas con fugas"
    Una pila vieja puede **derramar** y corroer la placa (se ve en la foto del apartado 2.4). Si al abrir el equipo ves restos verdosos o blanquecinos alrededor de la pila, hay que limpiarlos con cuidado y revisar el estado de la placa.

```mermaid
flowchart TD
    A["El equipo muestra una fecha incorrecta<br/>al encender"] --> B{"¿Se repite cada vez<br/>que se apaga?"}
    B -->|Sí| C["Medir o cambiar la pila CR2032"]
    B -->|No| D{"¿Arranque dual<br/>Windows y Linux?"}
    D -->|Sí| E["Diferencia de hora local y UTC<br/>no es fallo de la pila"]
    D -->|No| F["Revisar zona horaria<br/>y sincronización de hora"]
    C --> G["Entrar en el Setup<br/>y reconfigurar fecha y ajustes"]
```

### 5.2. Borrado o reinicio de la CMOS

Resetear la CMOS **devuelve los ajustes a los valores de fábrica**. Es útil cuando:

- Se olvida la contraseña del firmware.
- Una configuración incorrecta impide arrancar.
- Hay incompatibilidades tras cambiar un componente.
- Se hace mantenimiento preventivo.

!!! warning "Antes de resetear"
    Apaga el equipo y **desconéctalo de la corriente**. Si el equipo usa **BitLocker**, ten a mano la clave de recuperación: el reseteo puede hacer que Windows la pida.

=== "Desde el menú del firmware"

    Entra en el Setup, busca `Load Setup Defaults`, `Load Optimized Defaults` o `Restore Defaults`, guarda con F10 y reinicia. Es el método más sencillo y el primero que hay que probar.

    <figure markdown="1">
      ![Menú Exit de un UEFI de ASUS con la opción Load Optimized Defaults](assets/cmos/reset_cmos_uefi.jpg)
      <figcaption>Opción «Load Optimized Defaults» en el menú Exit de un UEFI de ASUS.</figcaption>
    </figure>

=== "Retirando la pila"

    1. Apaga el equipo y desconéctalo de la corriente.
    2. Abre la caja y localiza la pila CR2032.
    3. Extráela durante **al menos 5 minutos** (es un tiempo orientativo: algunas placas necesitan más).
    4. Con la pila fuera, mantén pulsado el botón de encendido unos segundos para **descargar la energía residual** de la placa.
    5. Vuelve a colocarla respetando la polaridad y enciende el equipo.

=== "Con el jumper"

    Los pines suelen llamarse `CLR_CMOS`, `CLEAR_CMOS`, `JBAT1` o similar (consulta el manual).

    - **Jumper de 2 pines:** une los dos pines con un jumper unos segundos y retíralo. Algunas placas lo indican en la serigrafía: *SHORT = Clear CMOS*, *OPEN = Normal*.
    - **Jumper de 3 pines:** el jumper está normalmente en las posiciones 1-2. Muévelo a las posiciones 2-3 unos segundos y devuélvelo a su sitio.

    En ambos casos, el reseteo se hace con el equipo apagado y desenchufado, y después se arranca el sistema.

    <figure markdown="1">
      ![Jumper de reseteo de la CMOS en una placa base con la serigrafía CLR CMOS](assets/cmos/reset_cmos_jumper.jpg)
      <figcaption>Pines «CLR CMOS» de una placa base: con el jumper unidos (SHORT) se borra la CMOS; abiertos (OPEN), funcionamiento normal.</figcaption>
    </figure>

=== "Con el botón Clear CMOS"

    Algunas placas llevan un **botón** *Clear CMOS* (a veces en el panel trasero). Se pulsa con el equipo **apagado y desenchufado**, según indique el manual.

!!! warning "Precauciones"
    - Hacerlo con un destornillador, en lugar de con un jumper, **entraña riesgos** para la placa.
    - Tras el reseteo hay que volver a configurar fecha y hora, orden de arranque, XMP/EXPO y contraseñas.
    - Un reseteo incorrecto puede dejar sin la configuración necesaria para arrancar el sistema.
    - Consulta el manual de la placa para localizar la pila, el jumper o el botón.

### 5.3. Configuraciones incorrectas del firmware

| Error frecuente | Consecuencia | Cómo revertirlo |
|---|---|---|
| Cambiar el orden de arranque y dejar el disco el último | El equipo no encuentra el sistema | Entrar en el Setup y corregir el orden de arranque |
| Activar un perfil de memoria o un overclock inestable | Reinicios o pantallas azules | Volver al perfil estándar o cargar los valores por defecto |
| Cambiar el modo de los controladores SATA (AHCI/RAID) tras instalar el sistema | Windows no arranca | Volver al modo anterior |
| Activar Secure Boot con un sistema no compatible | El sistema no arranca | Desactivar Secure Boot |
| Poner contraseña y olvidarla | Acceso bloqueado | Resetear la CMOS (según el equipo) |
| Desactivar puertos o controladores necesarios | Dispositivos que no funcionan | Volver a activarlos en el Setup |

Si no se sabe qué ajuste se ha cambiado, la solución más segura es **cargar los valores por defecto** y volver a configurar lo imprescindible.

### 5.4. Buenas prácticas de mantenimiento

- **Sustituir la pila** cuando aparezcan los síntomas del apartado 5.1; en equipos muy antiguos, conviene tenerla en cuenta como mantenimiento preventivo.
- **Comprobar la fecha y la hora** de forma periódica: un desajuste indica fallo en la pila.
- **Revisar los parámetros** del Setup después de cambiar hardware o de actualizar el firmware.
- **Anotar o fotografiar** la configuración óptima para poder restaurarla.
- **Mantener limpia** la zona de la placa base para evitar problemas de contacto eléctrico.
- **Actualizar el firmware** solo cuando hay un motivo, siguiendo las instrucciones del fabricante.
- **Valorar un reseteo de la CMOS** tras cambiar la CPU o la memoria, o si el equipo no arranca. No es obligatorio tras cualquier manipulación, porque se pierden los ajustes (por ejemplo, el XMP) y puede pedirse la clave de BitLocker.
- Consultar siempre el **manual técnico** de la placa base ante cualquier duda.

---

## Vídeos recomendados

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/P56lWEma6UA" title="BIOS y UEFI: cómo funcionan y cuál es mejor" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>BIOS y UEFI</strong>: qué son y en qué se diferencian (LVLTECH).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/dPD0Ac5fU8I" title="Qué son el Chipset, el CMOS y la BIOS/UEFI" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Chipset, CMOS y BIOS/UEFI</strong> en el PC (Tortilla Squad).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/JXdqmzT7uec" title="Mi ordenador pierde la fecha y hora cada vez que se apaga" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>El equipo pierde la fecha y la hora</strong>: la pila agotada (GOROWARE).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/Rf9__CIf234" title="Cómo hacer un reset a la BIOS del PC físicamente" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Resetear la BIOS físicamente</strong>: jumper y pila (HardwarEsfera).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/537OcTSQHEs" title="Cómo hacer reset a la BIOS Clear CMOS" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Clear CMOS</strong>, resumen en menos de 2 minutos (TecnoRed).</p>
  </div>
  <div>
    <div style="position:relative;padding-bottom:56.25%;height:0"><iframe style="position:absolute;top:0;left:0;width:100%;height:100%" src="https://www.youtube-nocookie.com/embed/9_qzYPK-pho" title="Guía paso a paso de cómo actualizar la BIOS" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
    <p><strong>Actualizar la BIOS</strong> paso a paso (Mazthertutoriales).</p>
  </div>
</div>

---

## Resumen

- La **memoria CMOS** guarda la fecha, la hora y parte de la configuración de la placa base. Es **volátil** y la mantiene una **pila CR2032**.
- El **RTC** cuenta el tiempo con el equipo apagado: si la pila falla, la fecha se desajusta y aparecen errores de certificados y actualizaciones.
- El **firmware** (BIOS o UEFI) vive en un chip **no volátil** de la placa. El **UEFI** mejora a la BIOS con interfaz gráfica, discos GPT de más de 2 TB y Secure Boot.
- En el **Setup** se configura la fecha y la hora, el orden de arranque, la memoria (XMP/EXPO), la virtualización y la seguridad.
- El firmware se **actualiza** con precaución: modelo exacto, archivo oficial, alimentación estable y sin interrupciones. Con BitLocker, hay que guardar antes la clave de recuperación.
- Para resolver problemas, se **sustituye la pila** y se **resetea la CMOS** por menú, retirando la pila, con el jumper o con el botón.

---

## Autoevaluación

1. ¿Por qué la memoria CMOS necesita una pila y el chip del firmware no?
2. ¿Qué síntomas indican que la pila de la placa base está agotada?
3. ¿Qué diferencia hay entre la CMOS, el RTC y la BIOS/UEFI?
4. Cita tres ventajas del UEFI frente a la BIOS clásica.
5. ¿Qué tecla se usa en tu equipo para entrar en el Setup y cuál para abrir el menú de arranque?
6. ¿Qué ventaja tiene usar el menú de arranque de un solo uso para instalar un sistema operativo desde USB?
7. ¿Para qué sirve Secure Boot y qué problema puede dar con algunos sistemas?
8. Enumera las precauciones que hay que tomar antes de actualizar el firmware.
9. Describe los métodos para resetear la CMOS y cuándo es útil hacerlo.
10. Un equipo muestra una fecha incorrecta cada vez que se enciende y algunas páginas web dan error de certificado. ¿Cuál es la causa más probable y cómo la solucionarías?

**Actividades prácticas:**

- Localiza la pila CMOS en una placa base real y anota su modelo.
- Entra en el Setup de un equipo y localiza la fecha, el orden de arranque y las opciones de seguridad.
- Averigua la versión actual del firmware y busca en la web del fabricante si hay una más reciente.

---

## Fuentes, créditos y derechos

Los contenidos de terceros (imágenes y vídeos) pertenecen a sus autores y se incluyen con fines educativos. Se indican aquí su procedencia y, cuando se conoce, su licencia.

**Imágenes**

| Imagen | Autoría y licencia | Fuente |
|---|---|---|
| Pila CR2032 en su portapilas | Kent Madsen, CC BY-SA 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CMOS_Battery,_Motherboard.jpg) |
| Placa antigua con chip de BIOS y corrosión | Oligopolism, CC0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Motherboard_Battery_Corrosion.jpg) |
| BIOS Award, CMOS Setup Utility | Award Software International Inc., recreada por Kephir, dominio público | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Award_BIOS_setup_utility.png) |
| Setup de un ThinkPad T430: pantalla principal | Vitaly Zdanevich, CC BY 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ThinkPad_T430_1vyrain_BIOS_-_Main_-_System_Information_-_UEFI_BIOS_Version_G1ETC2WW_2.82_i7-3940XM_16GB_(cpu_memory_ram_network_lan_security_boot).webp) |
| Setup de un ThinkPad T430: menú Startup | Vitaly Zdanevich, CC BY 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ThinkPad_T430_1vyrain_BIOS_-_Startup_Menu_-_Boot_(boot_startup_network_lan_pxe_display_power).webp) |
| Setup de un ThinkPad T430: Secure Boot | Vitaly Zdanevich, CC BY 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ThinkPad_T430_1vyrain_BIOS_-_Security_-_Secure_Boot_(security_boot_startup).webp) |
| Setup de un ThinkPad T430: actualización del firmware | Vitaly Zdanevich, CC BY 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ThinkPad_T430_1vyrain_BIOS_-_Security_-_UEFI_BIOS_Update_Option_-_Flash_BIOS_Updating_by_End-Users_(security_boot).webp) |
| Placa Gigabyte Z790 AERO G | Procedencia no documentada | Sin fuente verificada |
| Pila de botón CR2032 («2032 3V») | Procedencia no documentada | Sin fuente verificada |
| Menú Exit de un UEFI de ASUS | Captura con marca de informatiweb.net; autoría y licencia no verificadas | [informatiweb.net](https://www.informatiweb.net/) |
| Pines CLR CMOS | Fotograma de un vídeo; autoría y licencia no verificadas | Sin fuente verificada |

**Vídeos de YouTube**

- LVLTECH: [BIOS y UEFI. ¿Cómo funcionan y cuál es mejor?](https://www.youtube.com/watch?v=P56lWEma6UA)
- Tortilla Squad: [¿Qué son el Chipset, el CMOS y el BIOS/UEFI en la PC?](https://www.youtube.com/watch?v=dPD0Ac5fU8I)
- GOROWARE: [Mi ordenador pierde la fecha y hora cada vez que se apaga](https://www.youtube.com/watch?v=JXdqmzT7uec)
- HardwarEsfera: [Cómo hacer un reset a la BIOS del PC físicamente](https://www.youtube.com/watch?v=Rf9__CIf234)
- TecnoRed: [Cómo hacer reset a la BIOS (Clear CMOS)](https://www.youtube.com/watch?v=537OcTSQHEs)
- Mazthertutoriales: [Guía de cómo actualizar la BIOS sin errores](https://www.youtube.com/watch?v=9_qzYPK-pho)

**Documentación consultada**

- [IBM Personal Computer AT (Wikipedia)](https://en.wikipedia.org/wiki/IBM_Personal_Computer/AT) y [Motorola MC146818, ficha técnica](https://www.scs.stanford.edu/22wi-cs212/pintos/specs/mc146818a.pdf): origen de la CMOS y del RTC.
- [BIOS y UEFI: diferencias (Xataka)](https://www.xataka.com/basics/uefi-y-bios-cuales-son-las-diferencias) y [CMOS, BIOS y UEFI (Corsair)](https://www.corsair.com/es/es/explorer/diy-builder/memory/what-are-cmos-bios-and-uefi/).
- [How to Enter the BIOS on Any PC (Tom's Hardware)](https://www.tomshardware.com/reviews/bios-keys-to-access-your-firmware,5732.html): teclas de acceso al Setup y al menú de arranque.
- [Cómo resetear la BIOS (Corsair)](https://www.corsair.com/us/es/explorer/diy-builder/how-tos/how-to-reset-the-bios-of-your-motherboard/), [How to clear CMOS (NZXT)](https://nzxt.com/es-intl/blogs/news/how-to-clear-cmos) y [¿Cómo borro la memoria CMOS? (ASUS)](https://rog.asus.com/es/support/faq/1040820/): métodos de reseteo.
- [BIOS Reset (IONOS)](https://www.ionos.com/es-us/digitalguide/servidores/configuracion/bios-reset/): descarga de energía residual al retirar la pila.
- [Updating the BIOS on Dell Computers With BitLocker Enabled (Dell)](https://www.dell.com/support/article/sln153694) y [BitLocker y actualizaciones de UEFI y TPM (Microsoft)](https://support.microsoft.com/en-us/help/4057282): BitLocker y cambios de firmware.

---

**Fecha de actualización:** 17/12/2026
