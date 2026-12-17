---
title: "U5 - Test de autoevaluación"
description: "Test de autoevaluación de la unidad U5"
summary: "Test de autoevaluación de la unidad U5"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-12-17
icon: "material/help-circle-outline"
categories:
    - "MON"
tags:
    - "test"
---

# U5 - Test de autoevaluación

Este test te permite comprobar lo que has aprendido de la unidad **Memoria RAM**. Las respuestas se corrigen al momento y puedes repetirlo las veces que quieras.

<!-- mkdocs-quiz intro -->

<quiz>
¿Qué significa que una memoria sea volátil?
- [x] Que pierde la información cuando se corta la alimentación eléctrica
- [ ] Que conserva la información aunque se apague el equipo
- [ ] Que solo puede leerse y no escribirse
- [ ] Que tiene un tamaño muy pequeño

Es el caso de la RAM y de la caché.
</quiz>

<quiz>
¿Cuál de estos dispositivos usa memoria no volátil?
- [ ] Un módulo de RAM DDR5
- [x] Un SSD
- [ ] La memoria caché L1
- [ ] Los registros de la CPU

Conserva los datos sin energía gracias a la memoria flash.
</quiz>

<quiz>
¿Qué diferencia hay entre una memoria estática (SRAM) y una dinámica (DRAM)?
- [ ] La DRAM es más rápida y se usa en la caché
- [ ] Ambas conservan los datos sin energía
- [x] La SRAM es más rápida y no necesita refresco, y la DRAM necesita refresco constante pero es más barata y densa
- [ ] La SRAM solo existe en discos duros

Por eso la SRAM se usa en caché y la DRAM en la memoria principal.
</quiz>

<quiz>
¿Qué caracteriza a una memoria síncrona como la SDRAM?
- [ ] Funciona sin ninguna señal de reloj
- [ ] Solo puede leerse una vez
- [ ] No necesita alimentación
- [x] Su funcionamiento está coordinado con la señal de reloj del sistema

Permite un acceso más organizado y rápido que la memoria asíncrona.
</quiz>

<quiz>
¿Cómo se organiza la jerarquía de memoria de un equipo?
- [x] Los niveles más rápidos son más pequeños y caros, y los más lentos son más grandes y económicos
- [ ] Los niveles más rápidos son los más grandes y baratos
- [ ] Todas las memorias tienen la misma velocidad
- [ ] El disco duro es el nivel más rápido

Va de los registros y la caché a la RAM y el almacenamiento.
</quiz>

<quiz>
¿Qué orden de la jerarquía es correcto, de más rápido a más lento?
- [ ] Almacenamiento, RAM, caché, registros
- [x] Registros, caché, RAM, almacenamiento
- [ ] RAM, registros, almacenamiento, caché
- [ ] Caché, almacenamiento, registros, RAM

Cada nivel más lejano de la CPU es más lento y de mayor capacidad.
</quiz>

<quiz>
¿Para qué sirve la memoria caché de la CPU?
- [ ] Para guardar los archivos de forma permanente
- [ ] Para conectar la CPU al monitor
- [x] Para guardar datos e instrucciones usados con frecuencia y reducir esperas a la RAM
- [ ] Para sustituir a la fuente de alimentación

Aprovecha que los programas reutilizan los mismos datos.
</quiz>

<quiz>
¿Cómo se diferencian, en general, los niveles de caché L1, L2 y L3?
- [ ] L1 es la más grande y lenta
- [ ] Los tres niveles tienen exactamente igual tamaño
- [ ] L3 está fuera de la placa base
- [x] L1 es la más rápida y pequeña, y L3 es más lenta pero mayor y suele compartirse

Cada nivel equilibra velocidad y capacidad.
</quiz>

<quiz>
¿Qué ocurre cuando se produce un fallo de caché (cache miss)?
- [x] El dato no está en la caché y hay que buscarlo en un nivel inferior, como la RAM
- [ ] El dato se encuentra al instante en la caché
- [ ] El equipo se apaga automáticamente
- [ ] Se borra el disco duro

Eso supone un tiempo de espera mayor.
</quiz>

<quiz>
¿En qué se basa el principio de localidad que aprovecha la caché?
- [ ] En que los datos siempre se leen una sola vez
- [x] En que los programas tienden a reutilizar datos cercanos o recientes
- [ ] En que la RAM no se utiliza
- [ ] En que solo se usan datos nuevos

Por eso conviene mantenerlos cerca de la CPU.
</quiz>

<quiz>
¿Cuál es la función de la memoria RAM?
- [ ] Guardar para siempre los archivos del usuario
- [ ] Generar la imagen del monitor
- [x] Almacenar temporalmente los programas y los datos que la CPU está usando
- [ ] Enfriar el procesador

Es la memoria de trabajo del equipo.
</quiz>

<quiz>
¿Qué indican las siglas DDR en una memoria DDR5?
- [ ] Disco Duro Rápido
- [ ] Data Disk Reader
- [ ] Digital Display Router
- [x] Double Data Rate, porque transfiere datos en los dos flancos de la señal de reloj

Duplica la tasa de transferencia respecto al reloj.
</quiz>

<quiz>
¿Por qué un módulo DDR4 no puede instalarse en una ranura DDR5?
- [x] Porque tienen distinta muesca y especificación eléctrica
- [ ] Porque DDR4 es más moderna que DDR5
- [ ] Porque solo se diferencian en el color
- [ ] Porque DDR5 solo sirve para portátiles

No son compatibles, y no se debe forzar el módulo.
</quiz>

<quiz>
¿Qué formato de módulo de memoria se usa habitualmente en portátiles?
- [ ] DIMM de sobremesa
- [x] SO-DIMM
- [ ] Módulo U.2
- [ ] Tarjeta PCIe x16

Es la versión compacta del DIMM.
</quiz>

<quiz>
¿Qué incluye un módulo de memoria RAM?
- [ ] Un procesador completo
- [ ] Un disco duro interno
- [x] Chips de memoria sobre una placa con contactos, y a menudo un chip SPD y un disipador
- [ ] Un ventilador de caja

El SPD guarda los parámetros del módulo.
</quiz>

<quiz>
¿Qué información guarda el chip SPD de un módulo de memoria?
- [ ] Los archivos del usuario
- [ ] La contraseña de Windows
- [ ] La imagen del escritorio
- [x] Los parámetros del módulo, como frecuencias y tiempos, que usa la placa para configurarlo

Permite la configuración automática.
</quiz>

<quiz>
¿Qué ventaja tiene el modo dual channel?
- [x] Mejora el ancho de banda al acceder a dos módulos a la vez por canales distintos
- [ ] Duplica la capacidad del disco
- [ ] Elimina la necesidad del procesador
- [ ] Permite usar RAM sin alimentación

Se logra con módulos iguales en las ranuras adecuadas.
</quiz>

<quiz>
¿Para qué sirven los perfiles XMP y EXPO?
- [ ] Para instalar el sistema operativo
- [x] Para aplicar de forma sencilla la frecuencia y los tiempos anunciados del módulo
- [ ] Para limpiar la memoria de polvo
- [ ] Para aumentar la capacidad física del módulo

Sin ellos, el módulo puede funcionar a valores base.
</quiz>

<quiz>
¿Qué ofrece la memoria ECC?
- [ ] Duplica la velocidad del procesador
- [ ] Elimina la volatilidad de la RAM
- [x] Detecta y corrige errores de un bit, lo que mejora la fiabilidad en servidores y estaciones
- [ ] Sustituye al disco duro

Es importante donde los datos son críticos.
</quiz>

<quiz>
¿Qué es la memoria ROM?
- [ ] La memoria de trabajo del procesador
- [ ] Un módulo de refrigeración
- [ ] Una memoria que pierde los datos al apagar
- [x] Una memoria no volátil de solo lectura o de escritura limitada, usada para firmware

Conserva el contenido sin energía.
</quiz>

<quiz>
¿Qué ventaja ofrece una EEPROM frente a una PROM?
- [x] Puede borrarse y reprogramarse eléctricamente
- [ ] Solo puede grabarse una vez
- [ ] Es siempre volátil
- [ ] Solo sirve para pantallas

Es la base de la evolución hacia la memoria flash.
</quiz>

<quiz>
¿Qué tecnología emplean los SSD y las memorias USB para almacenar datos?
- [ ] Platos magnéticos giratorios
- [x] Memoria flash, normalmente de tipo NAND
- [ ] Cinta magnética
- [ ] Memoria RAM dinámica sin batería

Es no volátil y sin partes móviles.
</quiz>

<quiz>
¿Qué relación suele haber entre el número de bits por celda y la durabilidad de la flash?
- [ ] A más bits por celda hay más durabilidad
- [ ] No existe relación alguna
- [x] A más bits por celda hay mayor densidad y menor resistencia a las escrituras
- [ ] Las celdas QLC son las más rápidas y duraderas

SLC es más duradera que QLC.
</quiz>

<quiz>
¿Qué aporta la tecnología 3D NAND?
- [ ] Elimina la necesidad de controlador
- [ ] Convierte el SSD en una memoria volátil
- [ ] Hace que el SSD funcione con platos giratorios
- [x] Apila las celdas en capas para aumentar la capacidad en el mismo espacio

Permite SSD de mayor capacidad.
</quiz>

<quiz>
¿Qué es NVMe?
- [x] Un protocolo para SSD sobre PCIe con baja latencia y alto paralelismo
- [ ] Un formato físico de módulo de RAM
- [ ] Un conector de vídeo
- [ ] Un tipo de disco óptico

Aprovecha mucho mejor la flash que AHCI.
</quiz>

<quiz>
¿Por qué un SSD con formato M.2 no es siempre NVMe?
- [ ] Porque M.2 solo existe para memoria RAM
- [x] Porque M.2 es el formato y conector, y el SSD puede ser SATA o NVMe
- [ ] Porque todos los M.2 son SATA
- [ ] Porque M.2 es un tipo de caché

Hay que comprobar el protocolo y la clave del conector.
</quiz>

<quiz>
¿Qué herramienta o método se puede usar para comprobar si un módulo de RAM falla?
- [ ] Desfragmentar el disco duro
- [ ] Cambiar el fondo de escritorio
- [x] Ejecutar un test de memoria, como MemTest86, y probar los módulos de uno en uno
- [ ] Limpiar la pantalla con un paño

Permite aislar el módulo defectuoso.
</quiz>

<quiz>
¿Por qué la memoria caché es más rápida que la RAM principal?
- [ ] Porque es de mayor capacidad que la RAM
- [ ] Porque es no volátil
- [ ] Porque se instala en una ranura DIMM
- [x] Porque está integrada en el procesador y usa tecnología SRAM

Al estar cerca de los núcleos reduce la latencia de acceso.
</quiz>

<quiz>
¿Qué hay que respetar al instalar un módulo de memoria en su ranura?
- [x] La muesca del módulo, que solo permite insertarlo en el sentido correcto
- [ ] El color del módulo y de la ranura
- [ ] El orden alfabético de las ranuras
- [ ] La distancia al ventilador de la caja

Forzarlo puede dañar el módulo o la ranura.
</quiz>

<quiz>
¿Cuál de estos síntomas puede indicar un fallo de la memoria RAM?
- [ ] Teclado con teclas desgastadas
- [x] Reinicios inesperados, pantallazos azules o fallos de arranque
- [ ] Pantalla con un brillo bajo
- [ ] Impresora sin papel

Son síntomas habituales de módulos defectuosos o mal colocados.
</quiz>

<!-- mkdocs-quiz results -->

**Fecha de actualización:** 17/12/2026
