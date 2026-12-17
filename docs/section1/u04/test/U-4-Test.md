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

<quiz>
¿Qué función cumple un bus dentro de la placa base?
- [ ] Almacenar de forma permanente los archivos
- [ ] Generar la corriente eléctrica
- [x] Permitir el intercambio de información entre los componentes del sistema
- [ ] Refrigerar los componentes

Transporta datos, direcciones y señales de control.
</quiz>

<quiz>
¿Qué marca el ritmo de las transferencias en un bus síncrono?
- [ ] El color del cable
- [ ] El nombre del fabricante
- [ ] La temperatura del chasis
- [x] La señal de reloj

Sincroniza el envío y la recepción de datos.
</quiz>

<quiz>
¿Qué diferencia hay entre un bus y un puerto?
- [x] El bus es el canal de comunicación y el puerto es el punto de conexión físico o lógico
- [ ] Son siempre lo mismo
- [ ] El puerto es un tipo de memoria
- [ ] El bus es un programa

Un puerto USB conecta dispositivos al bus USB.
</quiz>

<quiz>
¿Qué conector suele ser compatible con dispositivos USB 2.0 y USB 3.0 de tipo A?
- [ ] El conector VGA
- [x] El conector USB-A, con retrocompatibilidad
- [ ] El conector EPS
- [ ] El conector DIMM

Un dispositivo más antiguo funciona a su velocidad máxima.
</quiz>

<quiz>
¿Qué suele indicar el color azul en un puerto USB-A?
- [ ] Que no transmite datos
- [ ] Que solo sirve para vídeo
- [x] Que es un puerto USB 3.x, más rápido que el USB 2.0
- [ ] Que es un puerto de red

Es una convención habitual aunque no obligatoria.
</quiz>

<quiz>
¿Qué significa que USB permita conexión en caliente?
- [ ] Que los dispositivos se calientan mucho
- [ ] Que solo funcionan con el equipo apagado
- [ ] Que necesitan un ventilador
- [x] Que se pueden conectar y desconectar dispositivos con el equipo encendido

El sistema los detecta automáticamente.
</quiz>

<quiz>
¿Por qué se recomienda expulsar de forma segura una unidad USB de almacenamiento?
- [x] Para que el sistema termine de escribir los datos pendientes y evitar pérdida o corrupción
- [ ] Para que el puerto no se oxide
- [ ] Para cambiar el color del puerto
- [ ] Para apagar la placa

Así se protege la información.
</quiz>

<quiz>
¿Qué puede proporcionar un puerto USB además de datos?
- [ ] Memoria RAM
- [x] Alimentación eléctrica para cargar o alimentar dispositivos
- [ ] Refrigeración
- [ ] Sistema operativo

La potencia varía según el estándar.
</quiz>

<quiz>
¿Qué cable es preferible para obtener buena calidad digital de vídeo y audio en un monitor moderno?
- [ ] VGA
- [ ] Un cable SATA
- [x] HDMI o DisplayPort
- [ ] Un cable de red

Son conexiones digitales que transportan imagen y sonido.
</quiz>

<quiz>
¿Qué caracteriza al conector DVI?
- [ ] Transmite solo audio
- [ ] Es un conector de alimentación
- [ ] Es un bus de memoria
- [x] Transmite vídeo, sin audio, en versión digital, analógica o mixta

Precedió al uso extendido de HDMI.
</quiz>

<quiz>
¿Qué relación tiene Mini DisplayPort con DisplayPort?
- [x] Es una versión reducida del conector con el mismo funcionamiento
- [ ] Es una memoria
- [ ] Es un cable de red
- [ ] Es un bus del chipset

Es habitual en portátiles y gráficas compactas.
</quiz>

<quiz>
¿Qué permite Thunderbolt a través de un conector USB-C?
- [ ] Solo cargar baterías
- [x] Combinar datos de alta velocidad, vídeo y alimentación en un único cable
- [ ] Sustituir a la RAM
- [ ] Refrigerar el equipo

Es útil para docks y pantallas.
</quiz>

<quiz>
¿Qué conector se emplea en una conexión Ethernet por cable de par trenzado?
- [ ] HDMI
- [ ] SATA
- [x] RJ-45
- [ ] EPS

Es el conector estándar de redes cableadas.
</quiz>

<quiz>
¿Qué conector analógico se usa habitualmente para auriculares en el panel de un PC?
- [ ] DIMM
- [ ] RJ-45
- [ ] M.2
- [x] Jack de 3,5 mm

Se identifica por colores según su función.
</quiz>

<quiz>
¿Para qué sirve un bus de expansión?
- [x] Para añadir tarjetas que amplían las capacidades del equipo
- [ ] Para alimentar la CPU
- [ ] Para guardar la BIOS
- [ ] Para refrigerar la caja

PCIe es el bus de expansión actual.
</quiz>

<quiz>
¿Qué es una interrupción en un sistema informático?
- [ ] Un fallo eléctrico siempre
- [x] Una señal que avisa a la CPU de que un dispositivo requiere atención
- [ ] Un tipo de cable
- [ ] Un formato de disco

Permite responder a eventos sin vigilar constantemente.
</quiz>

<quiz>
¿Qué permite el acceso directo a memoria (DMA)?
- [ ] Que la CPU se apague
- [ ] Que el disco use pasta térmica
- [x] Que un dispositivo transfiera datos a la RAM sin que pase cada dato por la CPU
- [ ] Que se mezclen módulos DDR3 y DDR5

Libera al procesador de esa tarea.
</quiz>

<quiz>
¿Qué hace un controlador de E/S?
- [ ] Guarda copias de seguridad
- [ ] Refrigera los chips
- [ ] Aumenta la RAM
- [x] Gestiona la comunicación entre un tipo de periférico y el sistema

Traduce las señales de un dispositivo para la CPU.
</quiz>

<quiz>
¿Qué característica tiene un puerto serie clásico?
- [x] Transmite los bits uno a uno y se usa en equipos antiguos o industriales
- [ ] Transmite todos los bits a la vez por muchas líneas
- [ ] Solo sirve para vídeo
- [ ] Es un tipo de RAM

Hoy es poco frecuente en PC domésticos.
</quiz>

<quiz>
¿Para qué se empleaba el puerto paralelo en los PC antiguos?
- [ ] Para conectar auriculares
- [x] Para conectar principalmente impresoras
- [ ] Para conectar la fuente
- [ ] Para conectar memorias RAM

Transmitía varios bits a la vez.
</quiz>

<quiz>
¿Qué dispositivos conectaba el puerto PS/2?
- [ ] Monitores
- [ ] Discos duros
- [x] Teclado y ratón
- [ ] Impresoras de red

Ha sido sustituido por USB en la mayoría de equipos.
</quiz>

<quiz>
¿Qué conecta el cable del panel frontal de la caja a la placa?
- [ ] Solo la RAM
- [ ] Solo la CPU
- [ ] El disco duro
- [x] Botones, LED y puertos del frontal

Debe seguir el diagrama del manual.
</quiz>

<quiz>
¿Qué debe tenerse en cuenta al conectar los LED del frontal?
- [x] La polaridad, positivo y negativo, según el manual
- [ ] El color del chasis
- [ ] El tamaño del monitor
- [ ] La velocidad del disco

Si se invierten no se encenderá el LED.
</quiz>

<quiz>
¿Qué problema tiene una señal analógica de vídeo frente a una digital?
- [ ] No puede transportar imagen
- [x] Es más sensible a interferencias y pierde calidad con cables largos o altas resoluciones
- [ ] Necesita siempre un láser
- [ ] Solo funciona con SATA

Por eso la señal digital se ha impuesto.
</quiz>

<quiz>
¿Qué debe comprobarse al usar un adaptador entre dos tipos de conector de vídeo?
- [ ] Que tenga el mismo color que el monitor
- [ ] Que pese poco
- [x] Que el adaptador sea compatible con la señal de origen y el destino
- [ ] Que sea de metal

Algunos requieren un conversor activo.
</quiz>

<quiz>
¿Por qué un cable USB de mala calidad puede dar problemas?
- [ ] Porque cambia la RAM
- [ ] Porque borra el sistema operativo
- [ ] Porque el puerto cambia de color
- [x] Puede limitar la velocidad o la carga y provocar desconexiones

El cable también forma parte del enlace.
</quiz>

<quiz>
¿Qué se puede probar si un dispositivo USB no se detecta?
- [x] Cambiar de puerto y de cable y revisar los controladores
- [ ] Quitar la fuente
- [ ] Cambiar la RAM sin más
- [ ] Aumentar el brillo del monitor

Ayuda a localizar la causa.
</quiz>

<quiz>
¿Cómo se consigue aumentar el ancho de banda de un bus?
- [ ] Cambiando el color del cable
- [x] Aumentando su ancho, su frecuencia o el número de transferencias por ciclo
- [ ] Reduciendo el número de líneas
- [ ] Apagando el equipo

Son los parámetros que determinan el caudal.
</quiz>

<quiz>
¿Qué puede transportar un cable HDMI?
- [ ] Solo datos de red
- [ ] Solo corriente de alimentación
- [x] Vídeo y audio digitales
- [ ] Solo datos de disco

Se usa en monitores y televisores.
</quiz>

<quiz>
¿Qué ventaja tiene el conector USB-C?
- [ ] Solo puede insertarse de una forma
- [ ] Solo sirve para vídeo
- [ ] Solo funciona con SATA
- [x] Es reversible, por lo que se puede insertar en cualquier orientación

No existe lado incorrecto.
</quiz>

<!-- mkdocs-quiz results -->

**Fecha de actualización:** 17/12/2026
