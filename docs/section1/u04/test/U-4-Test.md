---
title: "U4 - Test de autoevaluación"
description: "Test de autoevaluación de la unidad U4"
summary: "Test de autoevaluación de la unidad U4"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-12-17
icon: "material/help-circle-outline"
categories:
    - "MON"
tags:
    - "test"
---

# U4 - Test de autoevaluación

Este test te permite comprobar lo que has aprendido de la unidad **Buses de entrada/salida (E/S)**. Las respuestas se corrigen al momento y puedes repetirlo las veces que quieras.

<!-- mkdocs-quiz intro -->

<quiz>
¿Qué es un bus en un sistema informático?
- [x] Un conjunto de líneas que transporta datos, direcciones y señales entre los componentes
- [ ] Un programa que gestiona los archivos
- [ ] Un tipo de memoria permanente
- [ ] Un periférico de salida

Es el canal de comunicación interno del equipo.
</quiz>

<quiz>
¿Qué característica tiene el bus de direcciones?
- [ ] Es bidireccional y transporta los datos leídos
- [x] Es unidireccional, pues normalmente lo genera la CPU para indicar dónde leer o escribir
- [ ] Transporta únicamente señales de reloj
- [ ] Solo se usa en los discos duros

Señala la posición de memoria o del dispositivo de E/S.
</quiz>

<quiz>
¿Qué caracteriza al bus de datos?
- [ ] Es unidireccional y solo lo usa la memoria
- [ ] Solo transporta las órdenes de lectura
- [x] Es bidireccional y su ancho limita la cantidad de información que se mueve por ciclo
- [ ] Indica la posición de memoria a la que se accede

Puede transportar datos tanto hacia la CPU como desde ella.
</quiz>

<quiz>
¿Qué señales gestiona el bus de control?
- [ ] El contenido de los archivos del usuario
- [ ] Solo las direcciones de memoria
- [ ] La imagen que se muestra en pantalla
- [x] Lectura y escritura, reloj, interrupciones, reinicio y arbitraje del bus

Coordina el funcionamiento de los dispositivos conectados.
</quiz>

<quiz>
¿Qué indica el ancho de un bus?
- [x] El número de bits o líneas que viajan a la vez
- [ ] La longitud física del cable
- [ ] El color del conector
- [ ] La marca del fabricante

Un bus más ancho puede mover más información por ciclo.
</quiz>

<quiz>
¿Qué es el ancho de banda de un bus?
- [ ] El tiempo que tarda en llegar el primer dato
- [x] La cantidad de datos útiles que puede transferir por segundo
- [ ] El número de dispositivos que puede conectar
- [ ] El tamaño del conector

Depende del ancho, la velocidad de señalización y la codificación.
</quiz>

<quiz>
¿Qué mide la latencia de un bus o interfaz?
- [ ] La capacidad total de almacenamiento
- [ ] El número de líneas del enlace
- [x] El tiempo que pasa hasta que llega el primer dato
- [ ] La cantidad de energía que consume

Es muy inferior en NVMe que en SATA con AHCI.
</quiz>

<quiz>
¿Qué efecto tiene la codificación de línea en un bus serie?
- [ ] Aumenta siempre la velocidad sin ninguna pérdida
- [ ] Elimina la necesidad de cables
- [ ] Cambia el color de las señales
- [x] Añade bits de control y reduce el ancho de banda útil respecto al teórico

Por ejemplo, 8b/10b aprovecha menos que 128b/130b.
</quiz>

<quiz>
¿Qué significa que un enlace sea full-duplex?
- [x] Que puede transmitir y recibir al mismo tiempo
- [ ] Que solo puede transmitir en un sentido
- [ ] Que solo funciona de forma alterna, primero envía y luego recibe
- [ ] Que necesita el doble de memoria

PCIe y SATA son ejemplos de enlaces full-duplex.
</quiz>

<quiz>
¿Qué diferencia hay entre la transmisión serie y la paralela?
- [ ] La serie envía solo audio y la paralela solo vídeo
- [x] En la serie los bits se envían uno tras otro por una línea y en la paralela varios bits a la vez por varias líneas
- [ ] La paralela no necesita cables
- [ ] La serie siempre es más lenta en cualquier caso

Hoy predominan los buses serie de alta velocidad como PCIe y SATA.
</quiz>

<quiz>
¿Qué problema plantea un bus compartido por varios dispositivos?
- [ ] Que solo se puede conectar un cable
- [ ] Que no puede transportar datos
- [x] Que necesita un mecanismo de arbitraje para decidir quién lo usa y limita el caudal
- [ ] Que solo sirve para los monitores

Ejemplos clásicos son PCI y el FSB.
</quiz>

<quiz>
¿Qué ventaja ofrece un enlace punto a punto como PCIe o SATA?
- [ ] Permite conectar muchos dispositivos en las mismas líneas
- [ ] Elimina cualquier límite de velocidad
- [ ] Solo se utiliza en impresoras
- [x] Cada enlace conecta dos extremos y no se comparte con otros dispositivos

Evita las esperas de arbitraje del bus compartido.
</quiz>

<quiz>
¿Qué topología usa el bus USB?
- [x] Árbol, con un host y varios niveles de concentradores o hubs
- [ ] Anillo cerrado entre todos los dispositivos
- [ ] Un único cable compartido sin hubs
- [ ] Conexión inalámbrica obligatoria

El host planifica el uso del bus.
</quiz>

<quiz>
¿Qué ocurrió con el FSB en las plataformas modernas?
- [ ] Se mantiene como único bus de todo el PC
- [x] Fue sustituido por enlaces punto a punto como DMI, QPI o HyperTransport
- [ ] Se convirtió en un puerto USB
- [ ] Se convirtió en un tipo de RAM

El controlador de memoria pasó a la CPU y el enlace con el chipset se dedicó.
</quiz>

<quiz>
¿Qué es un lane en PCI Express?
- [ ] Un tipo de conector de alimentación
- [ ] Una versión del protocolo NVMe
- [x] Un carril formado por dos pares diferenciales, uno para transmitir y otro para recibir
- [ ] Un módulo de memoria

Los enlaces se forman con 1, 2, 4, 8 o 16 lanes.
</quiz>

<quiz>
¿Puede una ranura PCIe mecánicamente x16 funcionar eléctricamente con menos líneas?
- [ ] No, siempre funciona a x16
- [ ] No, porque las ranuras no admiten tarjetas más pequeñas
- [ ] Sí, pero solo si se cambia el sistema operativo
- [x] Sí, una ranura x16 puede funcionar eléctricamente a x4 u otro ancho menor

El tamaño de la ranura no siempre coincide con las líneas conectadas.
</quiz>

<quiz>
¿Qué sucede cuando se conectan dispositivos PCIe de distinta versión?
- [x] El enlace negocia la mayor versión y anchura que soportan ambos extremos
- [ ] El dispositivo se estropea
- [ ] Funcionan siempre a la versión más alta de la placa
- [ ] No se detecta el dispositivo

Por eso PCIe es retrocompatible.
</quiz>

<quiz>
¿Qué es M.2?
- [ ] Un protocolo exclusivo de los SSD
- [x] Un factor de forma y conector, no un bus, que según su clave puede llevar SATA, PCIe u otras señales
- [ ] Un tipo de memoria RAM
- [ ] Un conector de vídeo

Por eso un M.2 no siempre es NVMe.
</quiz>

<quiz>
¿Qué es NVMe?
- [ ] Un conector con forma de tarjeta
- [ ] Un tipo de cable de red
- [x] El protocolo de los SSD que viaja sobre el bus PCIe, con baja latencia y muchas colas
- [ ] El nombre del sistema de archivos del SSD

Normalmente usa un enlace PCIe x4.
</quiz>

<quiz>
¿Qué tipo de módulo suele usar la clave M de un conector M.2?
- [ ] Únicamente tarjetas de sonido
- [ ] Solo módulos Wi-Fi
- [ ] Memoria RAM
- [x] SSD NVMe con PCIe x4

Es la clave habitual de los SSD de altas prestaciones.
</quiz>

<quiz>
¿Cuáles son las características de la interfaz SATA?
- [x] Enlace serie punto a punto para discos y SSD, con una velocidad limitada frente a NVMe
- [ ] Bus paralelo compartido por todas las tarjetas
- [ ] Interfaz exclusiva para monitores
- [ ] Protocolo inalámbrico

Sigue siendo útil para capacidad y equipos económicos.
</quiz>

<quiz>
¿Dónde se utiliza el conector U.2?
- [ ] En los monitores de vídeo
- [x] En SSD empresariales de 2,5 pulgadas que usan PCIe y NVMe
- [ ] En los teclados
- [ ] En la alimentación de la CPU

Admite también SATA y SAS en algunos casos.
</quiz>

<quiz>
¿Qué característica tenía el bus PCI frente a PCIe?
- [ ] Era serie y punto a punto
- [ ] Era exclusivo para la tarjeta gráfica
- [x] Era paralelo y compartido, por lo que el ancho de banda se repartía entre todas las tarjetas
- [ ] Era un bus inalámbrico

PCIe es serie y punto a punto.
</quiz>

<quiz>
¿Qué tipo de señal transmite el conector VGA?
- [ ] Digital con audio incluido
- [ ] Una señal de red
- [ ] Solo energía eléctrica
- [x] Analógica, solo de vídeo

La calidad baja al aumentar la resolución y hoy está en desuso.
</quiz>

<quiz>
¿Qué tienen en común HDMI y DisplayPort?
- [x] Son conectores digitales que pueden llevar vídeo y audio por el mismo cable
- [ ] Son conectores analógicos solo de vídeo
- [ ] Solo sirven para discos duros
- [ ] Solo funcionan con monitores antiguos

No sufren la pérdida de calidad analógica del VGA.
</quiz>

<quiz>
¿Por qué un puerto USB-C no garantiza que lleve vídeo?
- [ ] Porque USB-C no puede transmitir datos
- [x] Porque USB-C es solo la forma del conector y las funciones dependen de su controlador
- [ ] Porque el vídeo solo viaja por cables HDMI
- [ ] Porque USB-C solo sirve para cargar

Puede ser solo USB, DisplayPort nativo o Thunderbolt.
</quiz>

<quiz>
¿Para qué se utilizan los buses I²C y SMBus en la placa?
- [ ] Para transferir vídeo en 4K
- [ ] Para conectar la tarjeta gráfica
- [x] Para comunicarse con sensores y leer el SPD de la memoria RAM
- [ ] Para alimentar los ventiladores

Son buses serie de dos hilos y baja velocidad.
</quiz>

<quiz>
¿Qué dispositivo de la placa suele comunicarse mediante el bus SPI?
- [ ] El monitor
- [ ] El disco duro mecánico
- [ ] La memoria RAM
- [x] La memoria flash donde se almacena el firmware BIOS o UEFI

Es un bus serie maestro-esclavo.
</quiz>

<quiz>
¿Qué es un header en una placa base?
- [x] Un conjunto de pines claveados donde se conectan cables como USB frontal, audio o panel frontal
- [ ] Un tipo de memoria caché
- [ ] Un programa del firmware
- [ ] Un disipador para el chipset

Suelen estar serigrafiados con su nombre.
</quiz>

<quiz>
¿Para qué sirve el header de audio HD de la placa?
- [ ] Para conectar el disco duro
- [x] Para conectar los jacks de auriculares y micrófono del frontal de la caja
- [ ] Para conectar el monitor
- [ ] Para alimentar la CPU

La placa detecta el jack y enruta el audio.
</quiz>

<!-- mkdocs-quiz results -->

**Fecha de actualización:** 17/12/2026
