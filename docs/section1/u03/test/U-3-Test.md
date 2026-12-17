---
title: "U3 - Test de autoevaluación"
description: "Test de autoevaluación de la unidad U3"
summary: "Test de autoevaluación de la unidad U3"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-12-17
icon: "material/help-circle-outline"
categories:
    - "MON"
tags:
    - "test"
---

# U3 - Test de autoevaluación

Este test te permite comprobar lo que has aprendido de la unidad **Chipset**. Las respuestas se corrigen al momento y puedes repetirlo las veces que quieras.

<!-- mkdocs-quiz intro -->

<quiz>
¿Qué es el chipset de una placa base?
- [x] El conjunto de controladores que coordina el flujo de datos entre la CPU, la memoria, el almacenamiento y los periféricos
- [ ] El programa que arranca el sistema operativo
- [ ] La memoria donde se guardan los archivos del usuario
- [ ] El disipador que enfría el procesador

Determina qué se puede conectar y con qué prestaciones.
</quiz>

<quiz>
¿Qué aspectos de la placa condiciona principalmente el chipset?
- [ ] El color de la placa y de los disipadores
- [x] Qué puertos y líneas de expansión están disponibles y con qué versiones
- [ ] El tamaño de la caja que se debe comprar
- [ ] La marca del monitor compatible

Define USB, SATA, líneas PCIe secundarias y otras conexiones.
</quiz>

<quiz>
¿Qué gestionaba el Northbridge en las arquitecturas clásicas?
- [ ] Únicamente los puertos serie y paralelo
- [ ] Solo el audio y la red de la placa
- [x] El controlador de memoria y el bus gráfico, comunicado con la CPU por el FSB
- [ ] La refrigeración de la caja

Era el chip de enlace rápido con el procesador.
</quiz>

<quiz>
¿Qué gestionaba el Southbridge en las arquitecturas clásicas?
- [ ] El controlador de memoria RAM
- [ ] Las instrucciones de la CPU
- [ ] La conexión directa con la tarjeta gráfica
- [x] La entrada y salida más lenta, como el almacenamiento, USB, audio, red y puertos heredados

Estaba enlazado al Northbridge y atendía los periféricos.
</quiz>

<quiz>
¿Qué era el FSB en los PC antiguos?
- [x] El bus frontal compartido que comunicaba la CPU con el Northbridge
- [ ] Un tipo de memoria caché
- [ ] Un puerto para conectar discos
- [ ] Un formato de módulo de memoria

Fue sustituido por enlaces punto a punto.
</quiz>

<quiz>
¿Qué ventaja trajo integrar el controlador de memoria dentro de la CPU?
- [ ] Eliminar la necesidad de la memoria RAM
- [x] Reducir la latencia de acceso a la memoria frente a un Northbridge externo
- [ ] Aumentar la capacidad del disco duro
- [ ] Permitir conectar más impresoras

La CPU accede directamente a la RAM con menos saltos.
</quiz>

<quiz>
¿Qué funciones asume hoy la CPU en lugar del antiguo Northbridge?
- [ ] La gestión de todos los puertos USB
- [ ] El control de los ventiladores de la caja
- [x] El controlador de memoria y las líneas PCIe principales para la gráfica y los SSD rápidos
- [ ] La alimentación de la placa

La CPU integra estas funciones para ganar rendimiento.
</quiz>

<quiz>
¿Qué es el PCH en las plataformas Intel actuales?
- [ ] El módulo de memoria principal
- [ ] Una gráfica integrada en la CPU
- [ ] El disipador del procesador
- [x] El Platform Controller Hub, el chip que aporta USB, SATA, líneas PCIe secundarias y otras conexiones

Sustituye al antiguo Southbridge.
</quiz>

<quiz>
¿Con qué enlace se comunica el chipset con la CPU en una plataforma Intel?
- [x] Con el enlace DMI punto a punto
- [ ] Con un cable SATA
- [ ] Con un puerto USB interno
- [ ] Con una conexión Wi-Fi

Es el enlace dedicado entre la CPU y el PCH.
</quiz>

<quiz>
¿Cómo se conecta el chipset con la CPU en las plataformas AM5 de AMD?
- [ ] Mediante el Infinity Fabric
- [x] Mediante un enlace PCIe
- [ ] Mediante un cable HDMI
- [ ] Mediante el FSB clásico

Es un enlace dedicado de varias líneas, no el Infinity Fabric.
</quiz>

<quiz>
¿Qué puede ocurrir si se saturan muchos dispositivos conectados al chipset a la vez?
- [ ] Que la memoria RAM deje de funcionar
- [ ] Que el procesador cambie de socket
- [x] Que el enlace entre la CPU y el chipset se convierta en el cuello de botella
- [ ] Que la fuente reduzca su potencia

Todo el tráfico del chipset comparte ese enlace.
</quiz>

<quiz>
¿Para qué se suelen usar las líneas PCIe que proporciona directamente la CPU?
- [ ] Solo para los puertos USB lentos
- [ ] Para conectar los ventiladores
- [ ] Para la pila de la CMOS
- [x] Para la tarjeta gráfica y los SSD NVMe de mayores prestaciones

Al ir directas a la CPU ofrecen menor latencia.
</quiz>

<quiz>
¿Para qué se utilizan las líneas PCIe del chipset?
- [x] Para ranuras adicionales, M.2 secundarios, tarjetas de red o de captura
- [ ] Para sustituir al controlador de memoria
- [ ] Para alimentar el procesador
- [ ] Para guardar la hora del sistema

Amplían la conectividad de la placa.
</quiz>

<quiz>
¿Qué ocurre si se conecta una tarjeta PCIe de una versión más moderna en una ranura de versión anterior?
- [ ] No funciona, porque no son compatibles entre versiones
- [x] Funciona, pero a la velocidad que permite la versión menor de ambos extremos
- [ ] Funciona a una velocidad superior a la de la ranura
- [ ] La placa se actualiza sola a la versión nueva

PCIe es retrocompatible y negocia la versión y el ancho del enlace.
</quiz>

<quiz>
¿Qué indica x16 en una ranura PCI Express?
- [ ] La versión del estándar PCIe
- [ ] El fabricante de la tarjeta
- [x] El número de líneas o carriles del enlace, que define su ancho de banda total
- [ ] El voltaje máximo de la ranura

Más líneas permiten un mayor caudal de datos.
</quiz>

<quiz>
¿Qué permite la bifurcación PCIe?
- [ ] Fusionar dos tarjetas gráficas en una sola
- [ ] Aumentar la frecuencia de la memoria
- [ ] Convertir un SSD SATA en NVMe
- [x] Dividir un enlace de muchas líneas en varios más pequeños, por ejemplo para una GPU y dos M.2

Reparte las líneas de la CPU según las necesidades.
</quiz>

<quiz>
¿Por qué suele rendir más un SSD NVMe conectado a líneas de la CPU que uno conectado al chipset?
- [x] Porque tiene menor latencia y no depende del enlace compartido con el chipset
- [ ] Porque el chipset no admite el protocolo NVMe
- [ ] Porque la CPU enfría mejor el SSD
- [ ] Porque el SSD de la CPU es de mayor capacidad

El camino hasta la CPU es más directo.
</quiz>

<quiz>
¿Qué papel sigue teniendo SATA en las placas actuales?
- [ ] Alimentar la tarjeta gráfica
- [x] Conectar discos y SSD de 2,5 pulgadas de capacidad, con menos velocidad que NVMe
- [ ] Conectar el ratón
- [ ] Sustituir a la ranura de la CPU

Es útil para almacenamiento económico y de gran capacidad.
</quiz>

<quiz>
¿Qué ofrecen tecnologías como Intel RST o VMD y AMD RAIDXpert?
- [ ] Aumento automático de la memoria RAM
- [ ] Un nuevo tipo de socket
- [x] Gestión de RAID y de unidades NVMe mediante firmware y controladores
- [ ] Control del volumen de los altavoces

Requieren controladores y UEFI compatibles.
</quiz>

<quiz>
¿Qué aporta USB4 frente a los USB anteriores?
- [ ] Que ya no necesita cable
- [ ] Que solo sirve para teclados y ratones
- [ ] Que sustituye al sistema operativo
- [x] Mayor velocidad y compatibilidad con DisplayPort y tecnología heredada de Thunderbolt

Su disponibilidad real depende de la controladora y de la placa.
</quiz>

<quiz>
¿Qué es USB Type-C?
- [x] La forma del conector, que según el controlador puede llevar USB, vídeo o carga de energía
- [ ] Una versión de la memoria RAM
- [ ] Un tipo de disco duro
- [ ] Una marca de placa base

El conector por sí solo no garantiza todas las funciones.
</quiz>

<quiz>
¿Qué indica que una placa tenga 2.5 GbE integrada?
- [ ] Que solo tiene Wi-Fi y no puerto de cable
- [x] Que su puerto Ethernet admite velocidades superiores a la de la Gigabit clásica
- [ ] Que incluye 2,5 TB de almacenamiento
- [ ] Que la memoria funciona a 2,5 veces su velocidad

Es una mejora de la red cableada que ya es habitual en placas actuales.
</quiz>

<quiz>
¿Cómo suele integrarse el Wi-Fi y el Bluetooth en una placa base?
- [ ] Mediante un cable SATA
- [ ] Con un módulo de RAM especial
- [x] Mediante un módulo M.2 de tipo E o soluciones como CNVi, según la plataforma
- [ ] Con la pila de la CMOS

Depende del módulo y de las antenas de la placa.
</quiz>

<quiz>
¿Qué componente suele encargarse del audio integrado en una placa base?
- [ ] El módulo TPM
- [ ] El conector EPS
- [ ] El chip de la BIOS
- [x] Un códec de audio, como los Realtek ALC

Gestiona las salidas, entradas y conectores de sonido.
</quiz>

<quiz>
¿Por qué puede ser necesario actualizar el UEFI antes de instalar un procesador más moderno en una placa?
- [x] Porque la placa necesita microcódigos compatibles con esa CPU para que arranque
- [ ] Porque el UEFI cambia el socket de la placa
- [ ] Porque el UEFI aumenta la capacidad del disco
- [ ] Porque el UEFI sustituye al chipset

Las actualizaciones añaden soporte para nuevas CPU.
</quiz>

<quiz>
¿Qué debe comprobarse para saber si una CPU es compatible con una placa base?
- [ ] Solo que el color del procesador coincida con el de la placa
- [x] El socket, el chipset y que el firmware de la placa soporte esa generación
- [ ] Únicamente la marca de la caja
- [ ] Que haya más ventiladores que núcleos

Los tres factores influyen en la compatibilidad.
</quiz>

<quiz>
¿Qué influye, además del chipset, en la estabilidad y el margen de overclock de la CPU?
- [ ] El color de la caja
- [ ] El tipo de teclado conectado
- [x] La calidad del VRM y el firmware de la placa
- [ ] La longitud del cable de red

Ofrecen la alimentación y las opciones de control necesarias.
</quiz>

<quiz>
¿Para qué sirven los perfiles XMP y EXPO?
- [ ] Para cambiar el fabricante del procesador
- [ ] Para aumentar el tamaño del disco
- [ ] Para silenciar los ventiladores
- [x] Para cargar automáticamente las frecuencias y tiempos recomendados de la memoria

Requieren módulos y placa compatibles.
</quiz>

<quiz>
¿Qué función cumple Secure Boot en una plataforma actual?
- [x] Comprobar que el arranque solo ejecuta software firmado y de confianza
- [ ] Aumentar los fotogramas de los videojuegos
- [ ] Reducir el ruido de los ventiladores
- [ ] Alimentar los puertos USB

Se configura desde el UEFI.
</quiz>

<quiz>
¿Qué debe revisar el técnico en la placa cuando un cliente quiere conectar una gráfica y dos SSD NVMe rápidos?
- [ ] Solo el color de los disipadores
- [x] El reparto de líneas PCIe entre CPU y chipset indicado en el manual
- [ ] El número de ventiladores de la caja
- [ ] El tamaño del monitor

Conviene saber qué ranuras van a la CPU y cuáles dependen del chipset.
</quiz>

<!-- mkdocs-quiz results -->

**Fecha de actualización:** 17/12/2026
