---
title: "U7 - Sistemas operativos"
description: Funciones, estructura y administración básica de los sistemas operativos
summary: Qué es un sistema operativo, cómo gestiona procesos, memoria, archivos y usuarios, y cómo se usa en el desarrollo web
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-11-30
icon: "material/file-document-outline"
permalink: /si/u07/7-1-sistemas-operativos
categories:
    - "SIS"
tags:
    - "sistemas operativos"
    - "linux"
    - "windows"
    - "virtualizacion"
    - "ssh"
---

Esta unidad presenta los sistemas operativos: qué papel cumplen entre el hardware y los programas y cuáles son sus componentes. Verás la gestión de procesos, memoria y archivos, los usuarios y la seguridad, la instalación y virtualización, la línea de comandos y su uso en el desarrollo web.

Cada programa que escribes se ejecuta encima de un sistema operativo. Cuando tu aplicación abre un fichero, reserva memoria, crea un hilo o escucha en un puerto de red, en realidad le está pidiendo ese trabajo al sistema operativo. Entender cómo funciona te permite programar mejor, diagnosticar errores que «no son del código» y desplegar tus aplicaciones en servidores reales.

**Objetivos de aprendizaje**

- Explicar qué es un sistema operativo, cuáles son sus funciones y qué tipos existen.
- Describir su estructura interna y cómo se comunican los programas con él.
- Comprender cómo se gestionan los procesos, la memoria, los archivos y los usuarios.
- Instalar sistemas operativos en máquinas virtuales y distinguir virtualización de contenedores.
- Manejar la línea de comandos de Linux y Windows, gestionar paquetes y escribir scripts sencillos.
- Preparar un entorno de desarrollo y administrar un servidor de forma remota por SSH.

---

### 1. Introducción

#### 1.1. Qué es un sistema operativo y sus funciones

> Un **sistema operativo** es el software que gestiona los recursos del ordenador (procesador, memoria, almacenamiento y dispositivos) y ofrece a los programas y a las personas una forma sencilla y segura de usarlos.

El sistema operativo cumple dos papeles a la vez:

- **Gestor de recursos:** decide qué programa usa la CPU en cada momento, cuánta memoria recibe cada uno y quién puede acceder a cada fichero o dispositivo.
- **Máquina extendida:** oculta la complejidad del hardware. Un programador no necesita saber en qué sectores del disco se guarda un fichero: le basta con llamar a `open()` o a `File.ReadAllText()`.

```mermaid
flowchart TD
    U[Usuario] --> A[Aplicaciones<br/>navegador, editor, servidor web]
    A --> SO[Sistema operativo]
    SO --> H[Hardware<br/>CPU, RAM, disco, red]
```

Sus funciones principales son:

1. **Gestión de procesos:** crear, planificar y finalizar los programas en ejecución.
2. **Gestión de memoria:** asignar y liberar memoria y proteger la de cada proceso.
3. **Gestión de archivos:** organizar la información en ficheros y directorios.
4. **Gestión de dispositivos (E/S):** comunicarse con discos, teclado, pantalla o tarjeta de red mediante **controladores** (drivers).
5. **Seguridad y protección:** controlar usuarios, permisos y accesos.
6. **Interfaz con el usuario:** ofrecer una línea de comandos o un entorno gráfico.
7. **Comunicaciones:** gestionar la red y la comunicación entre procesos.

#### 1.2. Evolución histórica

Los sistemas operativos han evolucionado a la vez que el hardware y que la forma de trabajar con los ordenadores:

| Etapa | Características | Ejemplos |
|---|---|---|
| **Años 40-50: sin sistema operativo** | Se programaba directamente el hardware con tarjetas perforadas o cableado | ENIAC |
| **Años 50: procesamiento por lotes** | Los trabajos se agrupaban en lotes y se ejecutaban uno tras otro sin intervención | GM-NAA I/O |
| **Años 60: multiprogramación y tiempo compartido** | Varios programas en memoria a la vez; varios usuarios conectados por terminales | CTSS, Multics, OS/360 |
| **Años 70: UNIX** | Sistema multiusuario, portable y escrito en C; base de muchos sistemas actuales | UNIX (Bell Labs, 1969) |
| **Años 80: ordenador personal** | Sistemas monousuario y llegada de las interfaces gráficas | MS-DOS, Mac OS, Windows 1.0 |
| **Años 90: redes y software libre** | Sistemas preparados para red y servidores; nace Linux | Linux (1991), Windows NT, Windows 95 |
| **Años 2000: Internet y movilidad** | Sistemas estables de 32 y 64 bits, y llegada de los smartphones | Windows XP, Mac OS X, iOS, Android |
| **Actualidad: nube y contenedores** | Virtualización, contenedores, actualizaciones continuas y seguridad reforzada | Windows 11, macOS, distribuciones Linux, Android |

Dos familias dominan hoy el panorama:

- **Familia UNIX y derivados:** Linux (servidores, Android, dispositivos embebidos), macOS e iOS (basados en un núcleo derivado de BSD) y los sistemas BSD.
- **Familia Windows:** procedente de Windows NT, domina en el escritorio y en muchas redes corporativas.

#### 1.3. Tipos de sistemas operativos

Los sistemas operativos se pueden clasificar según varios criterios:

**Según el número de usuarios:**

- **Monousuario:** solo un usuario trabaja con el sistema a la vez (MS-DOS).
- **Multiusuario:** varios usuarios pueden usar el sistema al mismo tiempo, en local o de forma remota (Linux, Windows Server).

**Según el número de tareas:**

- **Monotarea:** solo ejecuta un programa a la vez (MS-DOS).
- **Multitarea:** ejecuta varios programas de forma concurrente, repartiendo la CPU entre ellos (todos los sistemas actuales).

**Según el uso:**

| Tipo | Objetivo | Ejemplos |
|---|---|---|
| **Escritorio** | Facilidad de uso, interfaz gráfica y aplicaciones de usuario | Windows 11, macOS, Ubuntu Desktop |
| **Servidor** | Estabilidad, rendimiento, servicios de red y administración remota | Ubuntu Server, Debian, Red Hat Enterprise Linux, Windows Server |
| **Móvil** | Pantalla táctil, bajo consumo y conectividad | Android, iOS |
| **Embebido y tiempo real** | Responder en un tiempo garantizado con pocos recursos | FreeRTOS, Linux embebido en routers y televisores |

!!! note "Software libre y propietario"

    Otra clasificación muy útil es la **licencia**. Linux es software libre: su código se puede estudiar, modificar y redistribuir. Windows y macOS son propietarios: su código no está disponible y su uso depende de la licencia del fabricante.

---

### 2. Estructura y componentes

#### 2.1. Núcleo (kernel), shell e interfaz gráfica

Un sistema operativo se organiza en capas:

```mermaid
flowchart TD
    subgraph Usuario
        GUI[Interfaz gráfica<br/>GNOME, KDE, Explorador de Windows]
        SH[Shell<br/>bash, zsh, PowerShell]
        APP[Aplicaciones]
    end
    GUI --> K
    SH --> K
    APP --> K
    K[Núcleo - kernel<br/>procesos, memoria, archivos, drivers] --> HW[Hardware]
```

- **Núcleo (kernel):** es la parte central. Se carga al arrancar y permanece siempre en memoria. Gestiona procesos, memoria, sistemas de archivos y controladores.
- **Shell:** intérprete de órdenes que recibe los comandos del usuario y los traslada al sistema. Ejemplos: `bash` y `zsh` en Linux y macOS, `PowerShell` y `cmd` en Windows.
- **Interfaz gráfica (GUI):** ventanas, iconos y menús. En Linux es un componente independiente (GNOME, KDE Plasma, XFCE) y un servidor puede funcionar sin ella; en Windows está integrada en el sistema.

Según cómo se organiza el núcleo, se distinguen varios diseños:

| Tipo de núcleo | Idea | Ventajas | Ejemplo |
|---|---|---|---|
| **Monolítico** | Casi todos los servicios se ejecutan dentro del núcleo | Muy rápido | Linux (con módulos cargables) |
| **Microkernel** | El núcleo es mínimo; los servicios funcionan como procesos aparte | Más robusto: un fallo de un servicio no tumba el sistema | MINIX, QNX |
| **Híbrido** | Mezcla de ambos enfoques | Equilibrio entre rendimiento y modularidad | Windows NT, XNU (macOS) |

#### 2.2. Modo usuario y modo núcleo

El procesador puede trabajar en dos modos con distintos privilegios:

- **Modo núcleo (kernel mode):** acceso total al hardware y a toda la memoria. Solo lo usa el sistema operativo.
- **Modo usuario (user mode):** acceso limitado. Aquí se ejecutan las aplicaciones, incluidas las tuyas.

Esta separación es una medida de **protección**: si un programa falla en modo usuario, el sistema operativo lo cierra y el resto sigue funcionando. Si fallara algo en modo núcleo, se podría bloquear todo el equipo (la famosa «pantalla azul» de Windows o el *kernel panic* de Linux).

#### 2.3. Llamadas al sistema

Como una aplicación en modo usuario no puede acceder directamente al hardware, debe pedírselo al núcleo mediante una **llamada al sistema** (*system call*).

```mermaid
sequenceDiagram
    participant P as Programa (modo usuario)
    participant B as Biblioteca (libc, API de Windows)
    participant K as Núcleo (modo núcleo)
    participant D as Disco
    P->>B: fopen("datos.txt")
    B->>K: llamada al sistema open()
    K->>D: lee los bloques del fichero
    D-->>K: datos
    K-->>B: descriptor de fichero
    B-->>P: puntero FILE
```

Algunas llamadas al sistema habituales en Linux son:

| Llamada | Para qué sirve |
|---|---|
| `open`, `read`, `write`, `close` | Trabajar con ficheros |
| `fork`, `exec`, `exit`, `wait` | Crear y gestionar procesos |
| `mmap`, `brk` | Reservar memoria |
| `socket`, `bind`, `listen`, `accept` | Comunicaciones de red |

En Windows las aplicaciones usan la **API de Windows** (por ejemplo, `CreateFile` o `CreateProcess`), que internamente realiza las llamadas al núcleo.

!!! tip "Para programadores"

    Cuando en Python escribes `open("datos.txt")` o en Node.js `fs.readFile()`, el lenguaje termina llamando a `open()` y `read()` del sistema operativo. En Linux puedes ver estas llamadas en directo con `strace python3 script.py`.

---

### 3. Gestión de procesos

#### 3.1. Procesos e hilos

- Un **programa** es un fichero en disco con instrucciones (por ejemplo, `/usr/bin/python3`).
- Un **proceso** es un programa **en ejecución**. Tiene su propio espacio de memoria, sus ficheros abiertos y un identificador único llamado **PID**.
- Un **hilo** (*thread*) es una línea de ejecución dentro de un proceso. Los hilos de un mismo proceso **comparten la memoria**, lo que permite hacer varias cosas a la vez de forma más ligera que creando procesos nuevos.

| Característica | Proceso | Hilo |
|---|---|---|
| Memoria | Propia y aislada | Compartida con los demás hilos del proceso |
| Coste de creación | Alto | Bajo |
| Comunicación | Mediante mecanismos del SO (tuberías, sockets) | Directa, a través de la memoria compartida |
| Si falla | Normalmente no afecta a otros procesos | Puede hacer caer todo el proceso |

**Ejemplo:** un navegador moderno usa un proceso por pestaña (si una pestaña se cuelga, las demás siguen) y varios hilos dentro de cada proceso (uno para dibujar la página, otro para la red, etc.). Un servidor web puede atender cada petición en un hilo diferente.

Para cada proceso, el sistema operativo guarda un **bloque de control de proceso (PCB)** con su PID, su estado, sus registros, la memoria asignada, los ficheros abiertos y su prioridad.

#### 3.2. Estados de un proceso

Durante su vida, un proceso pasa por varios estados:

```mermaid
stateDiagram-v2
    [*] --> Nuevo
    Nuevo --> Listo: admitido
    Listo --> Ejecución: el planificador le da la CPU
    Ejecución --> Listo: se agota su tiempo (cuanto)
    Ejecución --> Bloqueado: espera E/S o un evento
    Bloqueado --> Listo: termina la E/S
    Ejecución --> Terminado: finaliza
    Terminado --> [*]
```

- **Nuevo:** se está creando.
- **Listo:** tiene todo lo necesario y espera su turno de CPU.
- **En ejecución:** está usando la CPU.
- **Bloqueado (en espera):** espera algo externo, como leer del disco o recibir datos de la red.
- **Terminado:** ha finalizado y el sistema libera sus recursos.

En Linux, el comando `ps` muestra el estado con una letra: `R` (ejecutándose o listo), `S` (dormido, esperando un evento), `D` (esperando E/S sin poder interrumpirse), `T` (detenido) y `Z` (zombi: terminado, pero su proceso padre aún no ha recogido su resultado).

#### 3.3. Planificación de la CPU

En un equipo hay muchos más procesos que núcleos de CPU. El **planificador** (*scheduler*) decide qué proceso se ejecuta en cada momento. El cambio de un proceso a otro se llama **cambio de contexto**.

Los algoritmos clásicos de planificación son:

| Algoritmo | Funcionamiento | Ventaja | Inconveniente |
|---|---|---|---|
| **FCFS** (primero en llegar, primero en ser atendido) | Cola por orden de llegada | Sencillo | Un proceso largo retrasa a todos |
| **SJF** (el más corto primero) | Se ejecuta antes el trabajo más corto | Menor tiempo medio de espera | Hay que conocer la duración y los largos pueden esperar mucho |
| **Round Robin** (turno rotatorio) | Cada proceso recibe un tiempo fijo (*cuanto*) por turnos | Reparto justo, buena respuesta interactiva | Muchos cambios de contexto si el cuanto es pequeño |
| **Por prioridades** | Se ejecuta primero el de mayor prioridad | Atiende antes lo importante | Los de baja prioridad pueden quedarse sin CPU (inanición) |

Los sistemas actuales combinan varias ideas y son **apropiativos** (*preemptive*): pueden quitar la CPU a un proceso para dársela a otro. Linux usa un planificador que reparte el tiempo de forma equitativa y Windows usa un sistema de prioridades con varios niveles.

En Linux se puede ajustar la prioridad de un proceso con `nice` y `renice`:

```bash
nice -n 10 ./copia_seguridad.sh    # Lanza el script con menor prioridad
renice -n 5 -p 1234                # Cambia la prioridad del proceso con PID 1234
```

#### 3.4. Servicios y demonios

Un **servicio** (en Windows) o **demonio** (*daemon*, en Linux) es un proceso que se ejecuta en segundo plano, normalmente desde el arranque, sin ventana ni usuario conectado. Ejemplos: el servidor web, la base de datos, el servidor SSH o el servicio de impresión.

En Linux, la mayoría de las distribuciones gestionan los servicios con **systemd** y el comando `systemctl`:

```bash
systemctl status nginx       # Ver el estado del servicio
sudo systemctl start nginx   # Arrancarlo
sudo systemctl stop nginx    # Pararlo
sudo systemctl enable nginx  # Arrancarlo automáticamente al iniciar el sistema
journalctl -u nginx          # Ver sus registros (logs)
```

En Windows se gestionan desde la consola **Servicios** (`services.msc`) o con PowerShell:

```powershell
Get-Service -Name W3SVC          # Ver el estado del servicio web IIS
Start-Service -Name W3SVC        # Arrancarlo
Set-Service -Name W3SVC -StartupType Automatic
```

Para ver y controlar procesos:

| Tarea | Linux | Windows |
|---|---|---|
| Listar procesos | `ps aux`, `top`, `htop` | Administrador de tareas, `Get-Process` |
| Finalizar un proceso | `kill PID`, `kill -9 PID` | `Stop-Process -Id PID` |
| Ver qué proceso usa un puerto | `ss -tlnp` | `Get-NetTCPConnection -LocalPort 80` |

---

### 4. Gestión de memoria

#### 4.1. Memoria física y virtual

- La **memoria física** es la RAM instalada en el equipo.
- La **memoria virtual** es una técnica por la que cada proceso «cree» que dispone de un espacio de memoria propio, continuo y muy grande, aunque en realidad esté repartido por la RAM y, si hace falta, por el disco.

Cada proceso trabaja con **direcciones virtuales**. Un componente del procesador, la **MMU** (unidad de gestión de memoria), las traduce a **direcciones físicas** usando unas tablas que mantiene el sistema operativo.

Ventajas de la memoria virtual:

- **Aislamiento:** un proceso no puede leer ni modificar la memoria de otro.
- **Más memoria aparente:** se pueden ejecutar programas que, en conjunto, necesitan más memoria de la que hay en la RAM.
- **Facilidad para el programador:** no hay que preocuparse de dónde está físicamente cada dato.

#### 4.2. Paginación y swap

La **paginación** divide la memoria virtual en bloques de tamaño fijo llamados **páginas** (normalmente de 4 KiB) y la memoria física en bloques del mismo tamaño llamados **marcos**. La **tabla de páginas** indica en qué marco está cada página.

```mermaid
flowchart LR
    subgraph Proceso[Memoria virtual del proceso]
        P0[Página 0]
        P1[Página 1]
        P2[Página 2]
    end
    subgraph RAM[Memoria física]
        M5[Marco 5]
        M2[Marco 2]
    end
    SW[(Swap en disco)]
    P0 --> M5
    P1 --> SW
    P2 --> M2
```

Cuando la RAM se llena, el sistema operativo mueve las páginas menos usadas a una zona del disco llamada **swap** (en Linux, una partición o fichero de intercambio; en Windows, el fichero `pagefile.sys`). Si un proceso necesita una página que está en el disco, se produce un **fallo de página**: el sistema la vuelve a cargar en RAM, lo que es mucho más lento.

!!! warning "Hiperpaginación (thrashing)"

    Si la RAM es claramente insuficiente, el sistema pasa más tiempo moviendo páginas entre la RAM y el disco que ejecutando programas. El equipo se vuelve extremadamente lento. La solución es cerrar aplicaciones o ampliar la RAM, no aumentar la swap.

Comandos para consultar la memoria:

```bash
free -h          # Memoria RAM y swap en Linux
swapon --show    # Zonas de swap activas
```

```powershell
Get-CimInstance Win32_OperatingSystem | Select-Object TotalVisibleMemorySize, FreePhysicalMemory
```

---

### 5. Sistemas de archivos

#### 5.1. Archivos, directorios y rutas

- Un **archivo** es un conjunto de datos con nombre guardado en un dispositivo de almacenamiento.
- Un **directorio** (carpeta) es un contenedor que agrupa archivos y otros directorios, formando un **árbol**.
- Una **ruta** indica dónde se encuentra un archivo dentro de ese árbol.

Las dos familias organizan el árbol de forma diferente:

| Aspecto | Linux / macOS | Windows |
|---|---|---|
| Raíz | Una sola raíz: `/` | Una raíz por unidad: `C:\`, `D:\` |
| Separador | `/` | `\` (también acepta `/` en muchos casos) |
| Mayúsculas | Distingue: `Datos.txt` ≠ `datos.txt` | No distingue por defecto |
| Carpeta personal | `/home/ana` (`~`) | `C:\Users\ana` |
| Otros discos | Se **montan** en un directorio (`/mnt/usb`) | Reciben una letra de unidad |

Tipos de ruta:

- **Absoluta:** empieza en la raíz. Ejemplo: `/var/www/html/index.html` o `C:\inetpub\wwwroot\index.html`.
- **Relativa:** parte del directorio actual. Ejemplo: `../img/logo.png`. El punto `.` es el directorio actual y `..` el directorio padre.

Directorios importantes en Linux:

| Directorio | Contenido |
|---|---|
| `/etc` | Ficheros de configuración |
| `/home` | Carpetas personales de los usuarios |
| `/var` | Datos variables: registros (`/var/log`), webs (`/var/www`) |
| `/usr` | Programas y bibliotecas instalados |
| `/tmp` | Ficheros temporales |
| `/root` | Carpeta personal del administrador |

!!! tip "Rutas y portabilidad del código"

    Si tu programa se ejecutará en Linux y en Windows, no escribas las rutas «a mano» con `/` o `\`. Usa las funciones del lenguaje: `path.join()` en Node.js o `pathlib.Path` en Python.

#### 5.2. Tipos de sistemas de archivos

El **sistema de archivos** define cómo se organizan y guardan los datos en una partición. Al formatear una partición, se elige uno.

| Sistema | Uso habitual | Características |
|---|---|---|
| **FAT32** | Memorias USB antiguas, partición de arranque UEFI | Compatible con casi todo; tamaño máximo de archivo de 4 GiB; sin permisos |
| **exFAT** | Memorias USB y tarjetas SD actuales | Sin el límite de 4 GiB; compatible con Windows, macOS y Linux |
| **NTFS** | Discos de Windows | *Journaling*, permisos (ACL), cifrado y compresión |
| **ext4** | Discos de Linux | *Journaling*, permisos UNIX, muy estable |
| **XFS / Btrfs** | Servidores Linux | Grandes volúmenes; Btrfs añade instantáneas y sumas de comprobación |
| **APFS** | macOS e iOS | Optimizado para SSD, instantáneas y cifrado |

> El **journaling** es un registro donde el sistema anota los cambios antes de hacerlos. Si se va la luz a mitad de una escritura, al arrancar se consulta ese registro y se evita que el sistema de archivos quede corrupto.

#### 5.3. Permisos y propietarios

**En Linux**, cada archivo tiene un **propietario**, un **grupo** y tres tipos de permisos para tres categorías de usuarios:

| Permiso | En un archivo | En un directorio | Valor |
|---|---|---|---|
| `r` (lectura) | Leer el contenido | Listar su contenido | 4 |
| `w` (escritura) | Modificarlo | Crear y borrar archivos dentro | 2 |
| `x` (ejecución) | Ejecutarlo como programa | Entrar en él (`cd`) | 1 |

```text
-rwxr-xr--  1 ana  desarrollo  2048  nov 30 10:00  deploy.sh
 │└┬┘└┬┘└┬┘     │     │
 │ │  │  │      │     └── grupo propietario
 │ │  │  │      └──────── usuario propietario
 │ │  │  └── otros: r-- (4) → solo lectura
 │ │  └───── grupo: r-x (5) → lectura y ejecución
 │ └──────── propietario: rwx (7) → todos los permisos
 └────────── tipo: - archivo, d directorio, l enlace
```

Comandos básicos:

```bash
ls -l                         # Ver permisos
chmod 755 deploy.sh           # rwx para el propietario, r-x para grupo y otros
chmod u+x deploy.sh           # Añadir ejecución al propietario
chown ana:desarrollo app.log  # Cambiar propietario y grupo
```

Valores habituales: `644` para ficheros (el propietario escribe, el resto lee), `755` para directorios y scripts, y `600` para claves privadas.

**En Windows (NTFS)**, los permisos se gestionan con **listas de control de acceso (ACL)**, que asignan permisos detallados (lectura, escritura, modificación, control total…) a usuarios y grupos concretos. Se configuran en *Propiedades → Seguridad* o con el comando `icacls`:

```powershell
icacls C:\proyectos\web                         # Ver los permisos
icacls C:\proyectos\web /grant ana:(OI)(CI)M    # Dar permiso de modificación a ana
```

!!! warning "Nunca uses chmod 777"

    Dar todos los permisos a todo el mundo (`chmod 777`) «arregla» un error de permisos en el momento, pero deja la aplicación expuesta. Es un fallo de seguridad muy común en servidores web. Ajusta el propietario y los permisos mínimos necesarios.

---

### 6. Usuarios y seguridad

#### 6.1. Cuentas, grupos y privilegios

- Una **cuenta de usuario** identifica a quién usa el sistema y determina a qué recursos puede acceder.
- Un **grupo** reúne varias cuentas para asignarles permisos de una vez.
- Los **privilegios** indican qué acciones administrativas puede realizar cada cuenta.

| Concepto | Linux | Windows |
|---|---|---|
| Administrador | `root` (UID 0) | Cuenta del grupo *Administradores* |
| Elevar privilegios | `sudo comando` | Control de cuentas de usuario (UAC), «Ejecutar como administrador» |
| Cuentas de servicio | Usuarios sin inicio de sesión (`www-data`, `mysql`) | `LocalSystem`, `NetworkService` |
| Fichero o base de datos de cuentas | `/etc/passwd`, `/etc/shadow`, `/etc/group` | Base de datos SAM o Active Directory |

Comandos básicos en Linux:

```bash
sudo adduser ana               # Crear un usuario
sudo groupadd desarrollo       # Crear un grupo
sudo usermod -aG desarrollo ana  # Añadir ana al grupo desarrollo
id ana                         # Ver usuario, grupos e identificadores
sudo passwd ana                # Cambiar su contraseña
```

En Windows con PowerShell (como administrador):

```powershell
New-LocalUser -Name "ana" -Password (Read-Host -AsSecureString "Contraseña")
Add-LocalGroupMember -Group "Usuarios" -Member "ana"
Get-LocalUser
```

> **Principio de mínimo privilegio:** cada usuario y cada programa debe tener solo los permisos imprescindibles para hacer su trabajo. Por eso un servidor web se ejecuta con un usuario sin privilegios (`www-data`) y no como `root`.

#### 6.2. Actualizaciones y buenas prácticas

Las actualizaciones corrigen errores y, sobre todo, **vulnerabilidades de seguridad**. Un sistema sin actualizar es la puerta de entrada más habitual de los ataques.

```bash
sudo apt update && sudo apt upgrade    # Debian y Ubuntu
sudo dnf upgrade                       # Fedora, Rocky Linux
```

En Windows se usa **Windows Update** o, en empresas, herramientas de gestión centralizada.

Buenas prácticas de seguridad:

- Mantener actualizados el sistema operativo y las aplicaciones.
- Usar contraseñas robustas y, cuando sea posible, autenticación en dos pasos.
- No trabajar a diario con la cuenta de administrador.
- Activar el cortafuegos (`ufw` en Ubuntu, Firewall de Windows Defender) y abrir solo los puertos necesarios.
- Desinstalar servicios y programas que no se usan.
- Hacer **copias de seguridad** periódicas y comprobar que se pueden restaurar.
- Revisar los registros del sistema (`/var/log`, `journalctl`, Visor de eventos).
- No guardar contraseñas ni claves en el código fuente: usar variables de entorno o gestores de secretos.

---

### 7. Instalación y virtualización

#### 7.1. Particiones y arranque

Antes de instalar un sistema operativo hay que preparar el disco. Una **partición** es una división lógica del disco que se comporta como si fuera un disco independiente y que se formatea con un sistema de archivos.

Existen dos esquemas de particionado:

| Característica | MBR | GPT |
|---|---|---|
| Firmware asociado | BIOS (heredado) | UEFI |
| Número de particiones | 4 primarias (o 3 + 1 extendida con lógicas) | Hasta 128 en Windows |
| Tamaño máximo de disco | 2 TiB | Prácticamente ilimitado |
| Copia de seguridad de la tabla | No | Sí, al final del disco |

Particiones habituales en una instalación actual con UEFI:

- **Linux:** partición del sistema EFI (ESP, en FAT32), partición raíz `/` en ext4 y, opcionalmente, `/home` separada y swap.
- **Windows:** partición EFI, partición reservada de Microsoft (MSR), partición de Windows (`C:` en NTFS) y partición de recuperación.

El proceso de arranque sigue estos pasos:

```mermaid
flowchart LR
    A[Encendido] --> B[Firmware UEFI<br/>prueba el hardware]
    B --> C[Gestor de arranque<br/>GRUB o Windows Boot Manager]
    C --> D[Carga del núcleo]
    D --> E[Primer proceso<br/>systemd en Linux]
    E --> F[Servicios y<br/>pantalla de inicio de sesión]
```

Si se instalan Windows y Linux en el mismo equipo (**arranque dual**), conviene instalar primero Windows y después Linux, porque el gestor de arranque de Linux (GRUB) detecta Windows y permite elegir el sistema al encender. **Secure Boot** es una función de UEFI que solo permite arrancar cargadores firmados digitalmente para evitar software malicioso en el arranque.

#### 7.2. Máquinas virtuales (VirtualBox)

La **virtualización** permite ejecutar varios sistemas operativos a la vez en un mismo equipo físico. Cada sistema se ejecuta en una **máquina virtual (MV)** que tiene su propio hardware simulado: CPU, RAM, disco y red.

- **Anfitrión (host):** el equipo físico y su sistema operativo.
- **Invitado (guest):** el sistema operativo que se ejecuta dentro de la máquina virtual.
- **Hipervisor:** el software que crea y gestiona las máquinas virtuales.

| Tipo de hipervisor | Dónde se ejecuta | Uso | Ejemplos |
|---|---|---|---|
| **Tipo 1 (nativo)** | Directamente sobre el hardware | Servidores y centros de datos | VMware ESXi, Proxmox VE, Hyper-V, KVM |
| **Tipo 2 (alojado)** | Sobre un sistema operativo anfitrión | Equipos personales, pruebas y formación | VirtualBox, VMware Workstation |

**Pasos para crear una máquina virtual en VirtualBox:**

1. Descargar la imagen ISO del sistema operativo (por ejemplo, Ubuntu Server) desde su web oficial.
2. Pulsar **Nueva**, indicar nombre, carpeta e imagen ISO, y elegir el tipo y la versión del sistema.
3. Asignar memoria RAM y número de procesadores sin superar los recursos del anfitrión.
4. Crear un disco duro virtual (formato VDI). Con **reserva dinámica** solo ocupa en el disco físico el espacio que realmente se usa.
5. Configurar la red y arrancar la máquina para seguir el instalador del sistema.
6. Tras la instalación, instalar las **Guest Additions** para mejorar el rendimiento gráfico, compartir carpetas y usar el portapapeles común.

Modos de red más usados en VirtualBox:

| Modo | Comportamiento | Cuándo usarlo |
|---|---|---|
| **NAT** | La MV sale a Internet a través del anfitrión, pero no es accesible desde la red | Uso básico con acceso a Internet |
| **Adaptador puente** | La MV aparece en la red local como un equipo más, con su propia IP | Servidores a los que acceden otros equipos |
| **Red interna** | Solo se comunican entre sí las MV de esa red | Laboratorios aislados |
| **Solo anfitrión** | Comunicación entre la MV y el anfitrión, sin salida exterior | Pruebas de servicios desde el anfitrión |

Las **instantáneas** (*snapshots*) guardan el estado de la máquina en un momento dado. Antes de un cambio arriesgado se crea una instantánea y, si algo falla, se vuelve a ella en segundos.

#### 7.3. Contenedores (Docker), introducción

Un **contenedor** empaqueta una aplicación con todo lo que necesita (bibliotecas, dependencias y configuración) y la ejecuta de forma aislada. A diferencia de una máquina virtual, **no incluye un sistema operativo completo**: comparte el núcleo del anfitrión.

```mermaid
flowchart TB
    subgraph MV[Máquinas virtuales]
        direction TB
        A1[App A] --> G1[SO invitado completo]
        A2[App B] --> G2[SO invitado completo]
        G1 --> HV[Hipervisor]
        G2 --> HV
        HV --> H1[Hardware]
    end
    subgraph CT[Contenedores]
        direction TB
        C1[App A + dependencias] --> DE[Motor de contenedores]
        C2[App B + dependencias] --> DE
        DE --> K[Núcleo del SO anfitrión]
        K --> H2[Hardware]
    end
```

| Aspecto | Máquina virtual | Contenedor |
|---|---|---|
| Incluye | SO completo | Solo la aplicación y sus dependencias |
| Tamaño | Gigabytes | Megabytes |
| Arranque | Minutos | Segundos |
| Aislamiento | Muy fuerte | Fuerte, pero comparte núcleo |
| Uso típico | Ejecutar otro SO, laboratorios | Desplegar aplicaciones y microservicios |

Un ejemplo mínimo con Docker:

```bash
docker run -d -p 8080:80 nginx   # Descarga la imagen de Nginx y la ejecuta
docker ps                        # Lista los contenedores en ejecución
```

Al abrir `http://localhost:8080` en el navegador aparece la página de Nginx servida desde el contenedor. Este tema se desarrolla con detalle en el [Anexo 1 - Docker](../../A1/teoria/A1-Docker.md).

---

### 8. Línea de comandos

Aunque los sistemas tengan interfaz gráfica, la línea de comandos es imprescindible para un profesional: es más rápida, permite automatizar tareas y es la única forma de trabajar con la mayoría de los servidores.

#### 8.1. Comandos básicos en Linux (bash) y Windows (PowerShell)

| Tarea | Linux (bash) | Windows (PowerShell) |
|---|---|---|
| Directorio actual | `pwd` | `Get-Location` (`pwd`) |
| Listar contenido | `ls -la` | `Get-ChildItem` (`ls`, `dir`) |
| Cambiar de directorio | `cd /var/www` | `Set-Location C:\inetpub` (`cd`) |
| Crear directorio | `mkdir proyecto` | `New-Item -ItemType Directory proyecto` (`mkdir`) |
| Crear archivo vacío | `touch notas.txt` | `New-Item notas.txt` |
| Ver contenido | `cat notas.txt` | `Get-Content notas.txt` (`cat`) |
| Copiar | `cp origen destino` | `Copy-Item origen destino` (`cp`) |
| Mover o renombrar | `mv viejo nuevo` | `Move-Item viejo nuevo` (`mv`) |
| Borrar | `rm archivo`, `rm -r carpeta` | `Remove-Item archivo -Recurse` (`rm`) |
| Buscar texto | `grep "error" app.log` | `Select-String "error" app.log` |
| Ayuda | `man ls`, `ls --help` | `Get-Help Get-ChildItem` |
| Información de red | `ip a` | `Get-NetIPAddress`, `ipconfig` |
| Probar conexión | `ping 8.8.8.8` | `Test-Connection 8.8.8.8` |

Operadores muy útiles en bash:

```bash
ls -l > listado.txt            # Redirige la salida a un fichero (lo sobrescribe)
echo "nueva línea" >> log.txt  # Añade al final del fichero
cat app.log | grep "ERROR" | wc -l   # Tubería: cuenta las líneas con ERROR
history                        # Muestra los comandos usados
```

!!! note "Diferencia clave: texto frente a objetos"

    En bash, los comandos se pasan **texto** a través de las tuberías. En PowerShell se pasan **objetos** con propiedades, lo que permite filtrar y ordenar sin procesar texto:

    ```powershell
    Get-Process | Where-Object CPU -gt 100 | Sort-Object CPU -Descending
    ```

#### 8.2. Gestión de paquetes

Un **gestor de paquetes** instala, actualiza y elimina software descargándolo de **repositorios** oficiales y resolviendo automáticamente sus **dependencias**.

| Sistema | Gestor | Instalar | Actualizar todo |
|---|---|---|---|
| Debian, Ubuntu | `apt` | `sudo apt install git` | `sudo apt update && sudo apt upgrade` |
| Fedora, Rocky Linux | `dnf` | `sudo dnf install git` | `sudo dnf upgrade` |
| Arch Linux | `pacman` | `sudo pacman -S git` | `sudo pacman -Syu` |
| Windows | `winget` | `winget install Git.Git` | `winget upgrade --all` |
| macOS | `brew` (Homebrew) | `brew install git` | `brew upgrade` |

Además de los gestores del sistema, cada lenguaje tiene el suyo para las bibliotecas de los proyectos: `npm` en JavaScript, `pip` en Python, `composer` en PHP o `maven` en Java.

!!! tip "Instala desde los repositorios"

    Instalar software desde los repositorios oficiales es más seguro que descargar instaladores de cualquier web: los paquetes están firmados y se actualizan junto al resto del sistema.

#### 8.3. Scripts sencillos

Un **script** es un fichero de texto con una serie de comandos que se ejecutan en orden. Sirve para automatizar tareas repetitivas: copias de seguridad, despliegues, limpieza de registros, etc.

**Script en bash** (`copia.sh`):

```bash
#!/bin/bash
# Copia de seguridad comprimida de la web con la fecha en el nombre

ORIGEN="/var/www/html"
DESTINO="/home/ana/copias"
FECHA=$(date +%Y-%m-%d)

mkdir -p "$DESTINO"

if tar -czf "$DESTINO/web-$FECHA.tar.gz" "$ORIGEN"; then
    echo "Copia creada: web-$FECHA.tar.gz"
else
    echo "Error al crear la copia" >&2
    exit 1
fi
```

Para ejecutarlo:

```bash
chmod +x copia.sh
./copia.sh
```

**Script en PowerShell** (`limpieza.ps1`):

```powershell
# Borra los ficheros de registro con más de 30 días
$carpeta = "C:\proyectos\web\logs"
$limite = (Get-Date).AddDays(-30)

Get-ChildItem -Path $carpeta -Filter *.log |
    Where-Object { $_.LastWriteTime -lt $limite } |
    ForEach-Object {
        Remove-Item $_.FullName
        Write-Output "Borrado: $($_.Name)"
    }
```

Para ejecutarlo: `.\limpieza.ps1`. Si Windows bloquea la ejecución de scripts, se puede permitir para el usuario actual con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

Los scripts se pueden programar para que se ejecuten solos: con **cron** en Linux (`crontab -e`) o con el **Programador de tareas** en Windows.

```text
# Ejecutar la copia todos los días a las 2:00 (crontab)
0 2 * * * /home/ana/copia.sh
```

---

### 9. Sistemas operativos en el desarrollo web

#### 9.1. Servidores Linux y Windows Server

Una aplicación web se despliega en un **servidor**: un equipo (físico, virtual o en la nube) que ejecuta los servicios que la hacen funcionar.

| Aspecto | Servidores Linux | Windows Server |
|---|---|---|
| Distribuciones o ediciones | Ubuntu Server, Debian, Rocky Linux, Red Hat Enterprise Linux | Windows Server Standard y Datacenter |
| Coste | Gratuito en la mayoría de casos | Requiere licencia |
| Administración | Principalmente por línea de comandos y SSH | Interfaz gráfica, PowerShell y escritorio remoto |
| Servidores web | Apache, Nginx | IIS (también admite Apache y Nginx) |
| Tecnologías típicas | PHP, Node.js, Python, Java, bases de datos MySQL/MariaDB y PostgreSQL | ASP.NET, .NET, SQL Server, Active Directory |
| Presencia | Mayoría de servidores web y de la nube | Redes corporativas y aplicaciones .NET |

Pilas (*stacks*) de software habituales:

- **LAMP:** Linux + Apache + MySQL/MariaDB + PHP.
- **LEMP:** Linux + Nginx (se pronuncia *engine-x*) + MySQL/MariaDB + PHP.
- **MEAN/MERN:** MongoDB + Express + Angular/React + Node.js.

Un servidor web Nginx en Ubuntu Server se pone en marcha con pocos comandos:

```bash
sudo apt update
sudo apt install nginx
sudo systemctl enable --now nginx
sudo ufw allow 'Nginx Full'
curl http://localhost
```

La web por defecto se encuentra en `/var/www/html` y la configuración en `/etc/nginx/`.

#### 9.2. Configurar un entorno de desarrollo

Un buen entorno de desarrollo debe parecerse lo máximo posible al entorno donde se desplegará la aplicación. Sus elementos habituales son:

- **Editor o IDE:** Visual Studio Code, IntelliJ IDEA, etc.
- **Control de versiones:** Git.
- **Lenguajes y sus gestores de versiones:** `nvm` para Node.js, `pyenv` o entornos virtuales `venv` para Python.
- **Servicios necesarios:** base de datos y servidor web, instalados localmente o, mejor, en **contenedores** con Docker Compose.
- **Terminal:** bash/zsh en Linux y macOS, PowerShell o Windows Terminal en Windows.

**WSL (Subsistema de Windows para Linux)** permite ejecutar un Linux real dentro de Windows sin máquina virtual tradicional. Es muy útil para desarrollar en Windows con las mismas herramientas que tendrá el servidor Linux:

```powershell
wsl --install            # Instala WSL con Ubuntu (requiere reiniciar)
wsl                      # Abre la terminal de Linux
```

**Variables de entorno.** Son valores con nombre que el sistema operativo pone a disposición de los programas. La más importante es **PATH**, que indica en qué directorios buscar los ejecutables. También se usan para guardar configuraciones y secretos fuera del código:

```bash
echo $PATH
export DB_PASSWORD="cambia_esto"   # Solo para la sesión actual
```

```powershell
$env:Path
$env:DB_PASSWORD = "cambia_esto"
```

Un flujo de preparación típico en Ubuntu (o WSL) sería:

```bash
sudo apt update && sudo apt install -y git curl build-essential
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.es"
python3 -m venv .venv && source .venv/bin/activate
```

#### 9.3. Acceso remoto por SSH

**SSH** (*Secure Shell*) es un protocolo que permite conectarse a otro equipo y ejecutar comandos en él a través de un **canal cifrado**. Usa por defecto el **puerto 22** y es la forma estándar de administrar servidores Linux y de desplegar aplicaciones. Windows 10 y 11 ya incluyen el cliente OpenSSH.

**Conexión con contraseña:**

```bash
ssh ana@192.168.1.50
```

**Autenticación con claves** (más segura y cómoda). Se genera una pareja de claves: la **privada** se queda en tu equipo y nunca se comparte; la **pública** se copia en el servidor.

```mermaid
sequenceDiagram
    participant C as Tu equipo (clave privada)
    participant S as Servidor (clave pública)
    C->>S: Solicitud de conexión como ana
    S-->>C: Reto cifrado
    C->>S: Respuesta firmada con la clave privada
    S-->>C: Acceso concedido sin contraseña
```

```bash
ssh-keygen -t ed25519 -C "portatil-ana"   # Genera las claves en ~/.ssh/
ssh-copy-id ana@192.168.1.50              # Copia la clave pública al servidor
ssh ana@192.168.1.50                      # Ya entra sin pedir contraseña
```

Otras utilidades basadas en SSH:

```bash
scp informe.pdf ana@192.168.1.50:/home/ana/    # Copiar un fichero al servidor
scp -r ana@192.168.1.50:/var/log/nginx ./logs  # Copiar una carpeta desde el servidor
ssh -L 8080:localhost:80 ana@192.168.1.50      # Túnel: el puerto 80 del servidor en tu 8080
```

Para no escribir siempre los datos de conexión, se puede crear el fichero `~/.ssh/config`:

```text
Host servidor-web
    HostName 192.168.1.50
    User ana
    IdentityFile ~/.ssh/id_ed25519
```

A partir de ese momento basta con `ssh servidor-web`. VS Code, con la extensión *Remote - SSH*, usa esta misma configuración para editar código directamente en el servidor.

!!! warning "Asegurar el servidor SSH"

    En el fichero `/etc/ssh/sshd_config` del servidor conviene:

    - Desactivar el acceso directo de root: `PermitRootLogin no`.
    - Cuando las claves funcionen, desactivar las contraseñas: `PasswordAuthentication no`.
    - Reiniciar el servicio tras los cambios: `sudo systemctl restart ssh`.

    Antes de cerrar la sesión, comprueba en otra terminal que sigues pudiendo entrar, para no quedarte fuera del servidor.

---

### 10. Resumen final

- El sistema operativo gestiona los recursos del ordenador y ofrece a los programas, mediante llamadas al sistema, una forma segura de usarlos; su núcleo trabaja en modo privilegiado y las aplicaciones en modo usuario.
- Los procesos son programas en ejecución que pasan por distintos estados; el planificador reparte la CPU entre ellos y los servicios o demonios funcionan en segundo plano.
- La memoria virtual y la paginación aíslan los procesos y permiten usar más memoria de la que hay en la RAM, apoyándose en la swap.
- Los sistemas de archivos (NTFS, ext4, FAT32, exFAT…) organizan los datos, y los permisos y cuentas de usuario, junto con el principio de mínimo privilegio y las actualizaciones, protegen el sistema.
- La virtualización, los contenedores, la línea de comandos y SSH son herramientas básicas para desarrollar y desplegar aplicaciones web en servidores Linux y Windows.

---

### 11. Referencias

- [Documentación oficial de Ubuntu Server](https://ubuntu.com/server/docs)
- [Documentación de Microsoft sobre PowerShell (en español)](https://learn.microsoft.com/es-es/powershell/)
- [Documentación de Microsoft sobre WSL (en español)](https://learn.microsoft.com/es-es/windows/wsl/)
- [Manual de usuario de Oracle VirtualBox](https://www.virtualbox.org/manual/)
- [Documentación oficial de Docker](https://docs.docker.com/)
- [Proyecto OpenSSH](https://www.openssh.com/)
- [Páginas del manual de Linux (man7.org)](https://man7.org/linux/man-pages/)

**Fecha de actualización:** 17/12/2026
