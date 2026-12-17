---
title: "U7 - Test de autoevaluación"
description: "Test de autoevaluación de la unidad U7"
summary: "Test de autoevaluación de la unidad U7"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-12-17
icon: "material/help-circle-outline"
categories:
    - "MON"
tags:
    - "test"
---

# U7 - Test de autoevaluación

Este test te permite comprobar lo que has aprendido de la unidad **CMOS BIOS/UEFI**. Las respuestas se corrigen al momento y puedes repetirlo las veces que quieras.

<!-- mkdocs-quiz intro -->

<quiz>
¿Por qué la memoria CMOS necesita una pila en la placa base?
- [ ] Porque el firmware se borra si no se alimenta continuamente
- [ ] Porque la pila sirve para encender la fuente de alimentación
- [x] Porque es volátil y perdería su contenido al quedarse sin energía con el equipo apagado
- [ ] Porque la pila carga la memoria RAM antes de arrancar

La pila le da alimentación constante para conservar la fecha, la hora y los ajustes.
</quiz>

<quiz>
¿Qué consecuencia inmediata es más habitual cuando se agota la pila de la placa base?
- [ ] El disco duro deja de ser detectado
- [ ] La fuente de alimentación se apaga sola
- [ ] La memoria RAM pierde su capacidad
- [x] El equipo pierde la fecha y la hora al apagarse

El reloj deja de estar alimentado y se desconfigura.
</quiz>

<quiz>
¿Qué pila de botón se utiliza habitualmente en las placas base de los PC?
- [x] La CR2032
- [ ] La AA alcalina
- [ ] La batería de iones de litio de un portátil
- [ ] La CR123A de cámaras de fotos

Es una pila de botón de litio que alimenta la CMOS y el reloj.
</quiz>

<quiz>
¿Cuál es la función del RTC de la placa base?
- [ ] Acelerar la CPU cuando hay mucha carga
- [x] Contar la fecha y la hora aunque el equipo esté apagado
- [ ] Guardar el sistema operativo
- [ ] Detectar los dispositivos USB

Es el reloj de tiempo real, alimentado por la pila.
</quiz>

<quiz>
¿Qué diferencia principal hay entre la memoria CMOS y el firmware de la placa?
- [ ] La CMOS es el programa de arranque y el firmware solo guarda la hora
- [ ] Son el mismo componente con dos nombres distintos
- [x] La CMOS guarda ajustes modificables y el firmware es el programa que arranca y configura el hardware
- [ ] El firmware solo existe en los portátiles y la CMOS solo en sobremesa

Son componentes distintos que trabajan juntos.
</quiz>

<quiz>
¿En qué tipo de memoria se guarda hoy el firmware UEFI de una placa base?
- [ ] En la memoria RAM del sistema
- [ ] En el disco duro del usuario
- [ ] En la caché de la CPU
- [x] En una memoria flash SPI no volátil

Conserva el programa sin pila y permite actualizarlo.
</quiz>

<quiz>
¿Cuál de estas ventajas ofrece el UEFI frente a la BIOS clásica?
- [x] Soporta discos GPT de gran capacidad y Secure Boot
- [ ] Funciona solo con teclado y sin ratón
- [ ] Elimina la necesidad de tener una placa base
- [ ] Impide actualizar el firmware

Son dos mejoras clave del UEFI.
</quiz>

<quiz>
¿Cómo es la interfaz de una BIOS clásica?
- [ ] Gráfica con iconos y animaciones obligatorias
- [x] De texto, con menús que se manejan sobre todo con el teclado
- [ ] Solo accesible desde el sistema operativo
- [ ] Basada en una página web de la placa

Es la pantalla azul o gris con menús de texto.
</quiz>

<quiz>
¿Para qué sirve Secure Boot?
- [ ] Para acelerar la velocidad de los discos
- [ ] Para cifrar los archivos del usuario
- [x] Para permitir que arranque solo software firmado y de confianza
- [ ] Para sincronizar la hora con Internet

Bloquea el software no autorizado durante el arranque.
</quiz>

<quiz>
¿Qué papel tiene el TPM en un equipo?
- [ ] Aumentar la frecuencia de la memoria RAM
- [ ] Alimentar la CMOS cuando se agota la pila
- [ ] Conectar el equipo a la red local
- [x] Guardar claves de cifrado de forma segura

Es un módulo de seguridad que usan funciones como BitLocker.
</quiz>

<quiz>
¿Para qué sirve el modo de compatibilidad CSM de algunas placas UEFI?
- [x] Para poder arrancar sistemas antiguos al estilo BIOS
- [ ] Para aumentar la seguridad del arranque
- [ ] Para reducir el consumo de la placa
- [ ] Para sustituir a la pila de la CMOS

Emula el comportamiento de la BIOS clásica.
</quiz>

<quiz>
¿Cómo se accede normalmente al Setup del firmware?
- [ ] Escribiendo un comando en el navegador web
- [x] Pulsando repetidamente la tecla indicada por el fabricante justo al encender el equipo
- [ ] Retirando la memoria RAM durante el arranque
- [ ] Desenchufando el disco del sistema

Hay que hacerlo antes de que arranque el sistema operativo.
</quiz>

<quiz>
¿Qué ventaja tiene usar el menú de arranque de un solo uso para instalar un sistema desde USB?
- [ ] Formatea automáticamente el USB
- [ ] Desactiva Secure Boot de forma permanente
- [x] Permite elegir el USB solo esa vez sin cambiar el orden de arranque definitivo
- [ ] Actualiza el firmware al elegir el dispositivo

Es más cómodo y no altera la configuración.
</quiz>

<quiz>
¿Qué puede ocurrir si se configura el orden de arranque dejando el disco del sistema en último lugar y hay un USB sin sistema conectado?
- [ ] Que se borre el contenido del disco
- [ ] Que se agote la pila de la placa
- [ ] Que la memoria RAM se desactive
- [x] Que el equipo no encuentre el sistema o tarde en arrancar

El firmware busca el sistema siguiendo el orden de prioridad.
</quiz>

<quiz>
¿Qué protege la contraseña de administrador del firmware?
- [x] El acceso al Setup para que nadie cambie los ajustes
- [ ] Los archivos personales del disco
- [ ] La conexión Wi-Fi del equipo
- [ ] La pila de la placa base

Evita modificaciones no autorizadas de la configuración.
</quiz>

<quiz>
¿Cuándo conviene cargar los valores por defecto del firmware?
- [ ] Siempre antes de apagar el equipo
- [x] Cuando el equipo se comporta de forma extraña tras modificar ajustes
- [ ] Solo cuando se cambia el fondo de pantalla
- [ ] Nunca, porque dañan la placa

Restaura la configuración de fábrica y descarta cambios problemáticos.
</quiz>

<quiz>
¿En qué situación está justificado actualizar el firmware de la placa?
- [ ] Cada semana, aunque el equipo funcione bien
- [ ] Solo cuando se cambia la pila
- [x] Cuando hace falta soportar un procesador nuevo o corregir un fallo concreto
- [ ] Antes de formatear el disco

Debe haber un motivo concreto para actualizar.
</quiz>

<quiz>
¿Cuál es el principal riesgo de interrumpir una actualización de firmware?
- [ ] Que se agote la pila de la placa
- [ ] Que se borre la tabla de particiones del disco
- [ ] Que el monitor cambie de resolución
- [x] Que el firmware quede corrupto y la placa no arranque

Por eso hay que usar corriente estable y no apagar el equipo.
</quiz>

<quiz>
¿Desde dónde se debe descargar el archivo de actualización del firmware?
- [x] Desde la web oficial del fabricante, eligiendo el modelo y la revisión exactos
- [ ] Desde cualquier foro, si el archivo parece válido
- [ ] Desde el primer resultado de un buscador sin comprobar
- [ ] Desde un programa de descargas de archivos compartidos

Un archivo incorrecto puede inutilizar la placa.
</quiz>

<quiz>
¿Qué precaución conviene tomar antes de actualizar el firmware en un equipo con BitLocker activado?
- [ ] Quitar la pila de la placa
- [x] Localizar la clave de recuperación y suspender la protección
- [ ] Desactivar el teclado en el Setup
- [ ] Instalar más memoria RAM

El cambio de firmware puede hacer que Windows pida la clave al arrancar.
</quiz>

<quiz>
¿Qué permite hacer la función BIOS Flashback de algunas placas?
- [ ] Convertir una BIOS en UEFI sin descargar nada
- [ ] Recargar la pila de la placa
- [x] Actualizar el firmware con un USB aunque no haya CPU ni memoria instaladas
- [ ] Acelerar el disco duro

Es un método de actualización independiente del arranque normal.
</quiz>

<quiz>
¿Cuál de estos síntomas indica que probablemente la pila de la placa está agotada?
- [ ] El ventilador de la CPU gira más despacio
- [ ] El monitor muestra una imagen más oscura
- [ ] El teclado pierde algunas teclas
- [x] La fecha y la hora se desajustan cada vez que se apaga el equipo

Es el síntoma más claro de un RTC sin alimentación.
</quiz>

<quiz>
¿Qué suele indicar el mensaje CMOS Checksum Error al encender el equipo?
- [x] Que los datos de la CMOS son incorrectos, a menudo por una pila agotada
- [ ] Que el disco duro está lleno
- [ ] Que falta una actualización de Windows
- [ ] Que la tarjeta gráfica no tiene drivers

El firmware detecta que la configuración guardada no es válida.
</quiz>

<quiz>
¿Qué paso es imprescindible antes de retirar la pila para resetear la CMOS?
- [ ] Formatear el disco del sistema
- [x] Apagar el equipo y desconectarlo de la corriente
- [ ] Actualizar el firmware
- [ ] Retirar la tarjeta gráfica

Se trabaja siempre con el equipo apagado y desenchufado.
</quiz>

<quiz>
¿Cómo se resetea la CMOS en una placa con un jumper de tres pines?
- [ ] Quitando el jumper y tirándolo
- [ ] Soldando los tres pines
- [x] Moviendo el jumper a la otra posición unos segundos y devolviéndolo a su sitio
- [ ] Dejando el jumper en la posición de reseteo de forma permanente

Es el procedimiento habitual, siguiendo el manual de la placa.
</quiz>

<quiz>
¿Qué puede ocurrir si se cambia el modo de los controladores SATA de AHCI a RAID después de instalar Windows?
- [ ] Que la pila se agote
- [ ] Que la memoria RAM se duplique
- [ ] Que el firmware se actualice solo
- [x] Que Windows no arranque correctamente

El sistema se instaló con un controlador distinto.
</quiz>

<quiz>
¿Qué suele hacerse en una placa de sobremesa cuando se olvida la contraseña del Setup?
- [x] Resetear la CMOS para restaurar los valores de fábrica
- [ ] Cambiar el procesador
- [ ] Sustituir la fuente de alimentación
- [ ] Formatear el disco duro

En muchas placas de sobremesa elimina la contraseña, aunque algunos portátiles de marca la conservan.
</quiz>

<quiz>
¿Por qué un equipo con Windows y Linux puede mostrar la hora desfasada unas horas al cambiar de sistema, aunque la pila esté en buen estado?
- [ ] Porque la pila siempre se agota al instalar dos sistemas
- [x] Porque Windows guarda la hora local en el RTC y Linux suele guardar la hora UTC
- [ ] Porque Linux borra la CMOS al apagarse
- [ ] Porque el firmware solo admite un sistema operativo

Es una diferencia de criterio entre sistemas, no un fallo de la pila.
</quiz>

<quiz>
Un equipo muestra una fecha incorrecta cada vez que se enciende y varias páginas web dan error de certificado no válido. ¿Cuál es la causa más probable?
- [ ] El navegador está obsoleto por completo
- [ ] La tarjeta de red está averiada
- [x] La pila de la placa está agotada y el reloj se desconfigura
- [ ] El disco duro tiene sectores dañados

Con una fecha incorrecta, los certificados se consideran caducados o aún no válidos.
</quiz>

<quiz>
Un cliente lleva un equipo que no arranca desde que activó un perfil de memoria inestable en el Setup. No recuerda qué ajustes cambió. ¿Qué solución es más segura?
- [ ] Sustituir la placa base directamente
- [ ] Reinstalar el sistema operativo
- [ ] Cambiar el disco duro por uno nuevo
- [x] Cargar los valores por defecto o resetear la CMOS y reconfigurar lo imprescindible

Restaura una configuración estable sin necesidad de saber qué se cambió.
</quiz>

<quiz>
¿Qué significan las siglas BIOS?
- [ ] Binary Internal Operating Software
- [ ] Base Integrated Output Screen
- [x] Basic Input/Output System, el sistema básico de entrada y salida
- [ ] Basic Internet Operating System

Es el firmware clásico que inicia el hardware.
</quiz>

<quiz>
¿Qué es UEFI?
- [ ] Un tipo de memoria RAM
- [ ] Un sistema de archivos
- [ ] Un programa antivirus
- [x] Una interfaz de firmware moderna que sustituye a la BIOS clásica

Ofrece arranque más flexible y mejores funciones de seguridad.
</quiz>

<quiz>
¿Dónde está guardado el firmware de la placa base?
- [x] En un chip de memoria flash de la propia placa
- [ ] En el disco duro
- [ ] En la memoria RAM
- [ ] En el monitor

Conserva el contenido sin alimentación.
</quiz>

<quiz>
¿Qué información guarda la memoria CMOS?
- [ ] Los documentos del usuario
- [x] La fecha y la hora y los ajustes elegidos en el Setup
- [ ] Las contraseñas de las cuentas de Windows
- [ ] Los programas instalados

Se mantiene gracias a la pila.
</quiz>

<quiz>
¿Qué es el Setup de una placa base?
- [ ] El instalador de Windows
- [ ] El panel de control del escritorio
- [x] La utilidad del firmware para configurar parámetros del hardware
- [ ] Un navegador integrado

Se accede a ella al encender el equipo.
</quiz>

<quiz>
¿Qué esquema de particiones se usa normalmente para arrancar en modo UEFI?
- [ ] FAT12
- [ ] DDR4
- [ ] VGA
- [x] GPT

Es el esquema habitual con arranque UEFI.
</quiz>

<quiz>
¿Con qué esquema de particionado se asocia el arranque en modo Legacy?
- [x] MBR
- [ ] GPT exclusivamente
- [ ] NVMe
- [ ] HDMI

Es el esquema tradicional con BIOS clásica.
</quiz>

<quiz>
¿Qué ventaja ofrece GPT frente a MBR en discos muy grandes?
- [ ] Reduce la capacidad del disco
- [x] Permite gestionar discos de mucha mayor capacidad
- [ ] Elimina la necesidad de un sistema operativo
- [ ] Convierte el disco en memoria RAM

MBR tiene límites más estrictos.
</quiz>

<quiz>
¿Para qué sirve la partición del sistema EFI?
- [ ] Guarda los documentos de usuario
- [ ] Guarda la memoria virtual
- [x] Guarda los cargadores de arranque que utiliza el firmware UEFI
- [ ] Guarda la copia del procesador

Suele ir formateada en FAT32.
</quiz>

<quiz>
¿Qué debe hacerse para instalar un sistema operativo desde un pendrive?
- [ ] Copiar el pendrive en la RAM manualmente
- [ ] Quitar la pila
- [ ] Desconectar la fuente
- [x] Preparar el pendrive como medio de arranque y seleccionarlo al iniciar el equipo

Puede usarse el menú de arranque.
</quiz>

<quiz>
¿Por qué varía la tecla para entrar al Setup entre fabricantes?
- [x] Porque cada fabricante de placa o portátil define la suya, y se indica en la pantalla inicial o el manual
- [ ] Porque depende del color del teclado
- [ ] Porque depende de la marca de la RAM
- [ ] Porque no existe ninguna tecla

Suelen ser Supr, F2 o Esc entre otras.
</quiz>

<quiz>
¿Qué puede dificultar la opción de arranque rápido o Fast Boot?
- [ ] Encender el equipo
- [x] Entrar al Setup con el teclado durante el inicio
- [ ] Usar un monitor
- [ ] Instalar RAM

Puede ser necesario entrar desde el sistema operativo.
</quiz>

<quiz>
¿Qué dato de la BIOS puede provocar errores de certificados web si es incorrecto?
- [ ] El tipo de ventilador
- [ ] El color de la placa
- [x] La fecha y la hora del sistema
- [ ] La capacidad del disco

Los certificados dependen de la fecha para validarse.
</quiz>

<quiz>
¿Dónde se activa un perfil XMP o EXPO de la memoria?
- [ ] En la papelera de reciclaje
- [ ] En el navegador web
- [ ] En la fuente de alimentación
- [x] En el Setup del firmware

Es un ajuste de memoria de la placa.
</quiz>

<quiz>
¿Qué opción del Setup suele ser necesaria para usar máquinas virtuales con buen rendimiento?
- [x] La virtualización por hardware, como Intel VT-x o AMD-V
- [ ] El modo ahorro de pantalla
- [ ] El orden de las ranuras
- [ ] El idioma del teclado

Debe estar activada en el firmware.
</quiz>

<quiz>
¿Qué permite configurar el Setup respecto a la refrigeración?
- [ ] El tamaño de la caja
- [x] Las curvas de velocidad de los ventiladores según la temperatura
- [ ] El color del procesador
- [ ] La marca de la fuente

Equilibra ruido y refrigeración.
</quiz>

<quiz>
¿Qué datos de estado suele mostrar el Setup?
- [ ] El historial de navegación
- [ ] Las fotos del usuario
- [x] Temperaturas, tensiones y velocidad de los ventiladores
- [ ] Los correos electrónicos

Ayuda a detectar problemas.
</quiz>

<quiz>
¿Qué se puede habilitar o deshabilitar desde el Setup?
- [ ] El sistema de archivos del usuario
- [ ] Los programas instalados
- [ ] El fondo de escritorio
- [x] Dispositivos integrados como el audio, la red o ciertos puertos

Se desactivan los que no se usan.
</quiz>

<quiz>
¿Qué ocurre al salir del Setup sin guardar los cambios?
- [x] Se descartan los ajustes modificados en esa sesión
- [ ] Se aplican igualmente
- [ ] Se borra el disco
- [ ] Se apaga la fuente definitivamente

Se mantiene la configuración anterior.
</quiz>

<quiz>
¿Qué impide la contraseña de usuario del firmware?
- [ ] Conectar la red
- [x] Iniciar el equipo sin introducir la contraseña
- [ ] Usar el ratón
- [ ] Encender los ventiladores

Aumenta la protección física.
</quiz>

<quiz>
¿Cuánto suele durar una pila CR2032 en una placa base con uso normal?
- [ ] Unos minutos
- [ ] Nunca se agota
- [x] Varios años, hasta que pierde carga y debe sustituirse
- [ ] Solo una semana

El tiempo depende del uso y del tiempo apagado.
</quiz>

<quiz>
¿Qué debe respetarse al colocar una pila nueva en la placa?
- [ ] El color de la pila
- [ ] La marca del fabricante
- [ ] Que esté mojada
- [x] La polaridad, con el lado positivo hacia arriba como indica el soporte

Una mala colocación puede impedir que funcione.
</quiz>

<quiz>
¿Qué ofrece un botón Clear CMOS en el panel trasero de algunas placas?
- [x] Restablecer la configuración sin abrir la caja
- [ ] Apagar el monitor
- [ ] Aumentar la RAM
- [ ] Actualizar Windows

Se usa con el equipo apagado.
</quiz>

<quiz>
¿Qué debe hacerse antes de manipular la pila o el jumper de la CMOS?
- [ ] Dejarlo encendido
- [x] Apagar el equipo y desconectarlo de la corriente
- [ ] Mojar la placa
- [ ] Desmontar el monitor

Evita riesgos para el técnico y la placa.
</quiz>

<quiz>
¿Qué conviene revisar antes de actualizar el firmware?
- [ ] El color de la caja
- [ ] El precio de la RAM
- [x] Las notas de la versión y que corresponda exactamente al modelo de la placa
- [ ] El tamaño del monitor

Un archivo incorrecto puede inutilizar la placa.
</quiz>

<quiz>
¿Qué puede ocurrir tras resetear la CMOS en un equipo que tenía ajustes especiales?
- [ ] Que se borre el disco
- [ ] Que se desinstale Windows
- [ ] Que aumente la RAM
- [x] Que se pierdan ajustes como el modo SATA y el orden de arranque y deban configurarse de nuevo

Conviene anotar la configuración antes.
</quiz>

<quiz>
¿Qué sirve de ayuda si una actualización de firmware deja la placa sin arrancar?
- [x] Una función de recuperación o doble BIOS, si la placa la incluye
- [ ] Cambiar el ratón
- [ ] Instalar un navegador
- [ ] Apagar la caja

Algunas placas restauran una copia anterior.
</quiz>

<quiz>
¿Qué determina el orden de arranque configurado en el firmware?
- [ ] El orden de las ranuras de RAM
- [x] El orden en que el equipo busca un dispositivo de arranque válido
- [ ] El orden de las teclas
- [ ] El orden de los puertos USB

Puede cambiarse en el Setup.
</quiz>

<quiz>
¿Por qué la placa conserva el firmware aunque se quite la pila?
- [ ] Porque el firmware vive en la fuente
- [ ] Porque se guarda en el monitor
- [x] Porque se guarda en una memoria flash no volátil, distinta de la CMOS que depende de la pila
- [ ] Porque está en la RAM

Solo se pierden fecha, hora y ajustes de la CMOS.
</quiz>

<quiz>
¿Qué función cumple el firmware al encender un PC?
- [ ] Instalar los programas de usuario
- [ ] Navegar por Internet
- [ ] Editar documentos
- [x] Inicializar el hardware y cargar el gestor de arranque del sistema

Es el primer software que se ejecuta.
</quiz>

<!-- mkdocs-quiz results -->

**Fecha de actualización:** 17/12/2026
