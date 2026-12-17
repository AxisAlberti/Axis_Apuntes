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

<quiz>
¿Por qué se necesita memoria RAM aunque el equipo tenga un SSD rápido?
- [ ] Porque el SSD no guarda datos
- [ ] Porque la RAM refrigera el SSD
- [x] Porque la CPU trabaja con la RAM por su menor latencia, y el SSD solo guarda los datos
- [ ] Porque la RAM es no volátil

La RAM sigue siendo mucho más rápida.
</quiz>

<quiz>
¿Qué operaciones permite una memoria RAM?
- [ ] Solo lectura
- [ ] Solo escritura una vez
- [ ] Ninguna
- [x] Lectura y escritura

Se puede leer y modificar su contenido.
</quiz>

<quiz>
¿Qué significa el acceso aleatorio de la RAM?
- [x] Que se puede acceder a cualquier posición directamente, sin recorrer las anteriores
- [ ] Que los datos se pierden al azar
- [ ] Que solo se accede en orden secuencial
- [ ] Que se elige el módulo con una moneda

Tarda lo mismo en cualquier posición.
</quiz>

<quiz>
¿Cómo almacena un bit una celda de DRAM?
- [ ] Mediante un imán giratorio
- [x] Mediante un condensador que se carga o descarga y que requiere refresco
- [ ] Mediante un láser
- [ ] Mediante un cable

Se acompaña de un transistor.
</quiz>

<quiz>
¿Por qué la DRAM necesita refresco?
- [ ] Porque se calienta
- [ ] Porque cambia de color
- [x] Porque los condensadores pierden carga y los datos se perderían si no se reescriben
- [ ] Porque usa láser

El controlador lo hace periódicamente.
</quiz>

<quiz>
¿Qué indica una latencia menor en un módulo de memoria?
- [ ] Que tiene más capacidad
- [ ] Que consume más
- [ ] Que es de otro color
- [x] Que tarda menos en responder a un acceso

Depende de los tiempos y de la frecuencia.
</quiz>

<quiz>
¿Qué influye la capacidad de la RAM en el uso diario?
- [x] Cuántos programas y datos pueden mantenerse abiertos sin recurrir al disco
- [ ] El color de la pantalla
- [ ] La velocidad del teclado
- [ ] El tamaño de la caja

Con poca RAM el sistema usa swap y se ralentiza.
</quiz>

<quiz>
¿Qué es la memoria virtual o swap?
- [ ] Un módulo de RAM extra
- [x] Espacio del almacenamiento que el sistema usa como ampliación cuando falta RAM
- [ ] Un tipo de caché de CPU
- [ ] Una memoria ROM

Es mucho más lenta que la RAM.
</quiz>

<quiz>
¿Qué ocurre cuando un equipo agota la memoria RAM disponible?
- [ ] Mejora la velocidad
- [ ] La CPU se vuelve más rápida
- [x] El sistema usa el almacenamiento como apoyo y el rendimiento cae
- [ ] El monitor se apaga

Es la causa de muchas lentitudes.
</quiz>

<quiz>
¿Qué se debe comprobar respecto a la frecuencia de la RAM al montarla?
- [ ] Que sea azul
- [ ] Que sea más alta que la admitida siempre
- [ ] Que no tenga etiqueta
- [x] Que la placa y la CPU admitan esa frecuencia, o funcionará más lenta

Los perfiles solo se aplican si hay soporte.
</quiz>

<quiz>
¿Por qué importa el voltaje de un módulo de RAM?
- [x] Porque debe ser compatible con la placa y el estándar DDR utilizado
- [ ] Porque determina el color del módulo
- [ ] Porque define el tamaño del chasis
- [ ] Porque no tiene importancia

Cada generación trabaja a una tensión distinta.
</quiz>

<quiz>
¿Por qué se recomienda usar módulos de RAM iguales en dual channel?
- [ ] Para que pesen igual
- [x] Para evitar incompatibilidades y que trabajen a los mismos parámetros
- [ ] Para evitar usar la placa
- [ ] Para que no necesiten alimentación

Se aprovechan mejor los dos canales.
</quiz>

<quiz>
¿Qué es un kit de memoria RAM?
- [ ] Un cable especial
- [ ] Un destornillador
- [x] Un conjunto de módulos vendidos juntos y probados para funcionar en conjunto
- [ ] Un tipo de disco

Es la opción más segura para dual channel.
</quiz>

<quiz>
¿Para qué sirve el disipador de algunos módulos de memoria?
- [ ] Para aumentar la capacidad
- [ ] Para guardar datos
- [ ] Para sustituir al ventilador
- [x] Para ayudar a disipar el calor de los chips, sobre todo en frecuencias altas

También tiene función estética.
</quiz>

<quiz>
¿Dónde se almacena habitualmente el firmware de arranque de la placa?
- [x] En una memoria flash no volátil
- [ ] En la RAM
- [ ] En el ventilador
- [ ] En el monitor

Conserva el firmware sin alimentación.
</quiz>

<quiz>
¿Cómo se borraba una memoria EPROM clásica?
- [ ] Con agua
- [x] Con luz ultravioleta a través de una ventana en el chip
- [ ] Con imanes
- [ ] Con un láser infrarrojo

Era un proceso poco práctico.
</quiz>

<quiz>
¿Qué limita la vida útil de una memoria flash?
- [ ] El color del chip
- [ ] El tamaño de la caja
- [x] El número de ciclos de borrado y escritura que soportan sus celdas
- [ ] El voltaje de la pantalla

El controlador reparte el desgaste.
</quiz>

<quiz>
¿Qué hace el reparto de desgaste (wear leveling) en un SSD?
- [ ] Concentra todas las escrituras en una celda
- [ ] Borra el disco al apagar
- [ ] Aumenta la RAM
- [x] Distribuye las escrituras entre las celdas para que se desgasten de forma uniforme

Alarga la vida útil.
</quiz>

<quiz>
¿Para qué sirve el comando TRIM en un SSD?
- [x] Para informar al disco de qué bloques ya no se usan y mantener el rendimiento
- [ ] Para desfragmentar el disco
- [ ] Para aumentar la RAM
- [ ] Para apagar el equipo

Facilita la gestión interna.
</quiz>

<quiz>
¿Qué función tiene la caché de un SSD?
- [ ] Refrigerar el SSD
- [x] Acelerar las operaciones y gestionar las tablas de traducción del disco
- [ ] Alimentar el disco
- [ ] Guardar el sistema operativo

Puede ser DRAM o parte de la propia flash.
</quiz>

<quiz>
¿Qué mejora suele aportar cada nueva generación DDR?
- [ ] Menor velocidad y mayor consumo
- [ ] Compatibilidad con la generación anterior
- [x] Mayor velocidad y eficiencia, con cambios de compatibilidad física
- [ ] Sustitución del procesador

No son intercambiables entre generaciones.
</quiz>

<quiz>
¿Dónde se consulta la capacidad máxima de RAM soportada?
- [ ] En el color del módulo
- [ ] En el teclado
- [ ] En la fuente
- [x] En las especificaciones de la placa y de la CPU

Ambos factores limitan la capacidad.
</quiz>

<quiz>
¿Qué es la QVL de una placa base?
- [x] La lista de módulos de memoria probados por el fabricante como compatibles
- [ ] Una lista de precios
- [ ] Un tipo de memoria
- [ ] Un programa antivirus

Ayuda a elegir memoria segura.
</quiz>

<quiz>
¿Qué síntoma puede producir un módulo de RAM mal insertado?
- [ ] Que mejore el rendimiento
- [x] Que el equipo no arranque o emita señales de error
- [ ] Que cambie el color de la pantalla
- [ ] Que se borre el disco

Conviene reinsertarlo hasta que encaje.
</quiz>

<quiz>
¿Cómo se pueden limpiar los contactos de un módulo de RAM?
- [ ] Con agua del grifo
- [ ] Con una lija gruesa
- [x] Con cuidado y con el equipo apagado, usando un paño seco o alcohol isopropílico adecuado
- [ ] Con el equipo encendido

No se debe tocar con los dedos.
</quiz>

<quiz>
¿Cómo se localiza un módulo de RAM defectuoso entre varios?
- [ ] Cambiando el monitor
- [ ] Quitando el disipador de la CPU
- [ ] Reinstalando el navegador
- [x] Probando los módulos por separado y en distintas ranuras

Permite aislar el elemento averiado.
</quiz>

<quiz>
¿Qué herramienta del sistema permite ver el uso de la memoria en tiempo real?
- [x] El administrador de tareas o monitor del sistema
- [ ] El editor de texto
- [ ] El navegador
- [ ] La papelera de reciclaje

Muestra el consumo por proceso.
</quiz>

<quiz>
¿Qué tipo de contenido suele almacenarse en la ROM de la placa?
- [ ] Los documentos del usuario
- [x] El firmware de arranque
- [ ] Los programas abiertos en ese momento
- [ ] Las páginas web visitadas

Se mantiene sin alimentación.
</quiz>

<quiz>
¿Qué conviene comprobar antes de ampliar la RAM de un equipo?
- [ ] El color del teclado
- [ ] El tamaño del monitor
- [x] Las ranuras libres, el tipo DDR y la capacidad máxima admitida
- [ ] El tipo de ratón

Así se evitan incompatibilidades.
</quiz>

<quiz>
¿Qué tipo de memoria usan los teléfonos móviles para guardar fotos y aplicaciones?
- [ ] Memoria RAM volátil
- [ ] Platos magnéticos
- [ ] Cinta magnética
- [x] Memoria flash no volátil

Conserva los datos sin energía.
</quiz>

<!-- mkdocs-quiz results -->

**Fecha de actualización:** 17/12/2026
