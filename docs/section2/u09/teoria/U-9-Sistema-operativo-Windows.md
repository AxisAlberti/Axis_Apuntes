---
title: "U9 - Sistema operativo Windows"
description: Instalación, administración y automatización de Windows con PowerShell orientadas al desarrollo web
summary: Qué es Windows y cómo se instala, se administra y se protege, y cómo usar PowerShell para automatizar tareas y preparar un entorno de desarrollo web
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-11-30
icon: "material/file-document-outline"
permalink: /si/u09/9-1-sistema-operativo-windows
categories:
    - "SIS"
tags:
    - "windows"
    - "powershell"
    - "ntfs"
    - "scripting"
    - "wsl"
---

Esta unidad estudia Windows como sistema operativo: su instalación y configuración inicial, la administración desde la interfaz gráfica, el sistema de archivos, los usuarios y la seguridad. Incluye una introducción a PowerShell, con objetos, administración y scripting, y el uso de Windows para el desarrollo web.

Windows es el sistema operativo de escritorio más extendido del mundo y es muy probable que sea el que uses a diario para programar. Aunque la mayoría de las aplicaciones web acaban desplegadas en servidores Linux, un desarrollador web necesita saber instalar Windows, administrarlo, protegerlo y, sobre todo, **automatizar tareas con PowerShell**, la consola y el lenguaje de scripting de Microsoft. En esta unidad recorrerás Windows desde su arquitectura interna hasta su uso como estación de trabajo para el desarrollo web, con WSL2, Git, Node.js o IIS.

**Objetivos de aprendizaje**

- Conocer la evolución de Windows, sus ediciones y su arquitectura básica (núcleo NT, servicios y registro).
- Instalar y configurar Windows en una máquina virtual, incluidas las particiones, las cuentas y las actualizaciones.
- Administrar el sistema desde las herramientas gráficas: discos, servicios, procesos, eventos y registro.
- Gestionar sistemas de archivos, permisos NTFS, usuarios, grupos y la seguridad del equipo.
- Usar PowerShell para trabajar con objetos, administrar el sistema y crear scripts sencillos.
- Preparar Windows como entorno de desarrollo web con WSL2, winget, servidores locales y acceso remoto.

---

### 1. Introducción

#### 1.1. Historia y versiones (Windows 10/11, Windows Server)

> **Windows** es una familia de sistemas operativos desarrollada por Microsoft. Gestiona el hardware del equipo, ofrece una interfaz gráfica de ventanas y proporciona los servicios que necesitan las aplicaciones para funcionar.

Windows nació en 1985 como una interfaz gráfica que se ejecutaba sobre **MS-DOS**. Durante años convivieron dos ramas: la de consumo (Windows 95, 98 y Me), todavía basada en MS-DOS, y la profesional (**Windows NT**), un sistema operativo nuevo, de 32 bits, multiusuario y mucho más estable. Con **Windows XP** (2001) ambas ramas se unificaron y, desde entonces, todas las versiones de Windows usan el núcleo NT.

```mermaid
flowchart LR
    A[MS-DOS<br/>1981] --> B[Windows 1.0 - 3.11<br/>interfaz sobre DOS]
    B --> C[Windows 95 / 98 / Me<br/>rama de consumo]
    B --> D[Windows NT 3.1 - 4.0<br/>rama profesional]
    D --> E[Windows 2000]
    C --> F[Windows XP<br/>unificación sobre NT]
    E --> F
    F --> G[Vista / 7 / 8 / 8.1]
    G --> H[Windows 10<br/>2015]
    H --> I[Windows 11<br/>2021]
```

Hoy conviven estas versiones:

- **Windows 11:** la versión actual de escritorio. Exige hardware más moderno (TPM 2.0, UEFI y arranque seguro) y recibe una actualización de características al año.
- **Windows 10:** la versión anterior, todavía muy presente en empresas y centros educativos. Su soporte gratuito terminó en octubre de 2025, por lo que ya no recibe parches de seguridad salvo con el programa de pago de actualizaciones extendidas (ESU).
- **Windows Server:** la familia para servidores (2019, 2022, 2025…). Comparte núcleo con la versión de escritorio, pero incluye **roles** como el servidor web IIS, DNS, DHCP o el Directorio Activo, y puede instalarse sin interfaz gráfica (**Server Core**) para consumir menos recursos.

!!! note "Ciclo de vida"

    Cada versión de Windows tiene una fecha de **fin de soporte** publicada por Microsoft. Un sistema sin soporte deja de recibir parches de seguridad y no debería usarse conectado a Internet, y mucho menos como servidor de una aplicación web.

#### 1.2. Ediciones y licencias (Home, Pro, Education, Server)

Cada versión de Windows se comercializa en varias **ediciones**, que se diferencian en las funciones que incluyen:

| Edición | Destinatario | Funciones destacadas |
| --- | --- | --- |
| **Home** | Uso doméstico | Funciones básicas. No incluye BitLocker completo, el editor de directivas de grupo ni la unión a dominio. |
| **Pro** | Profesionales y pymes | Añade BitLocker, Hyper-V, Escritorio remoto (como servidor), unión a dominio y directivas de grupo. |
| **Education** | Centros educativos | Funciones similares a Enterprise, con licencias por volumen para centros. |
| **Enterprise** | Grandes empresas | Funciones avanzadas de seguridad y gestión. Se adquiere con licencias por volumen. |
| **Server Standard / Datacenter** | Servidores | Roles de servidor. Datacenter permite virtualizar un número ilimitado de máquinas. |

En cuanto a las **licencias**, Windows es **software propietario**: no se compra el programa, sino el derecho a usarlo según el contrato de licencia (EULA). Los tipos más habituales son:

- **OEM:** viene preinstalada con el equipo y queda ligada a esa placa base.
- **Retail:** se compra por separado y puede trasladarse a otro equipo.
- **Por volumen:** para empresas y centros educativos, gestionada de forma centralizada.
- **Suscripción:** incluida en servicios como Microsoft 365 E3/E5 o Azure.

Muchos centros de FP tienen acceso a licencias educativas a través de **Azure Dev Tools for Teaching**, que permite al alumnado descargar Windows Server, Windows Pro o Education para sus prácticas.

#### 1.3. Arquitectura básica: kernel NT, servicios y registro

Windows divide su funcionamiento en dos niveles de privilegio, igual que otros sistemas operativos modernos:

- **Modo usuario:** donde se ejecutan las aplicaciones (el navegador, VS Code, Node.js…) y la mayoría de los servicios. Un fallo aquí solo afecta a esa aplicación.
- **Modo núcleo (kernel):** donde se ejecutan el núcleo y los controladores. Tiene acceso completo al hardware; un fallo aquí provoca la famosa **pantalla azul** (BSOD).

```mermaid
flowchart TD
    subgraph MU[Modo usuario]
        A1[Aplicaciones<br/>navegador, VS Code, Node.js]
        A2[Servicios<br/>servidor web, actualizaciones]
        A3[Subsistemas y API<br/>Win32, WSL]
    end
    subgraph MN[Modo núcleo]
        K1[Ejecutivo NT<br/>procesos, memoria, E/S, seguridad]
        K2[Núcleo - ntoskrnl.exe]
        K3[Controladores de dispositivos]
        K4[HAL<br/>capa de abstracción del hardware]
    end
    A1 --> A3
    A2 --> A3
    A3 -- llamadas al sistema --> K1
    K1 --> K2
    K1 --> K3
    K2 --> K4
    K3 --> K4
    K4 --> H[Hardware]
```

Hay tres elementos de la arquitectura que un administrador usa constantemente:

1. **El núcleo NT** (`ntoskrnl.exe`): planifica los procesos, gestiona la memoria y controla el acceso a los recursos. La **HAL** (*Hardware Abstraction Layer*) oculta las diferencias entre placas y procesadores para que el núcleo funcione igual en equipos distintos.
2. **Los servicios:** programas que se ejecutan en segundo plano, sin ventana, aunque no haya ningún usuario conectado. Son el equivalente a los *demonios* de Linux. El **administrador de control de servicios** (`services.exe`) se encarga de arrancarlos y detenerlos. Ejemplos: Windows Update (`wuauserv`), el servidor web IIS (`W3SVC`) o el servidor SSH (`sshd`).
3. **El registro:** una base de datos jerárquica donde Windows y las aplicaciones guardan su configuración. Se organiza en **claves raíz**:

    - `HKEY_LOCAL_MACHINE` (**HKLM**): configuración de todo el equipo (hardware, software instalado, servicios).
    - `HKEY_CURRENT_USER` (**HKCU**): configuración del usuario que ha iniciado sesión.
    - `HKEY_USERS` (**HKU**): perfiles de todos los usuarios cargados.
    - `HKEY_CLASSES_ROOT` (**HKCR**): asociaciones de tipos de archivo.
    - `HKEY_CURRENT_CONFIG` (**HKCC**): perfil de hardware actual.

---

### 2. Instalación y configuración inicial

#### 2.1. Requisitos (TPM, UEFI, Secure Boot)

Antes de instalar Windows 11 hay que comprobar que el equipo cumple sus requisitos mínimos:

| Componente | Requisito mínimo de Windows 11 |
| --- | --- |
| Procesador | 64 bits, 1 GHz o más, 2 núcleos, modelo compatible |
| Memoria RAM | 4 GB |
| Almacenamiento | 64 GB |
| Firmware | UEFI con capacidad de arranque seguro |
| TPM | Versión 2.0 |
| Gráficos | Compatibles con DirectX 12 y controlador WDDM 2.0 |

Los tres requisitos que más problemas dan son:

- **UEFI:** el firmware moderno que sustituye a la BIOS clásica. Permite arrancar desde discos con tabla de particiones **GPT** y ofrece un arranque más rápido y seguro.
- **Secure Boot (arranque seguro):** función de UEFI que solo permite arrancar cargadores firmados digitalmente. Así se impide que un malware (*bootkit*) se cargue antes que el sistema operativo.
- **TPM 2.0** (*Trusted Platform Module*): un chip criptográfico, integrado hoy en el propio procesador (Intel PTT o AMD fTPM), que guarda claves de forma segura. Lo usan BitLocker, Windows Hello y el arranque medido.

Puedes comprobar el TPM con el comando `tpm.msc` o desde PowerShell como administrador:

```powershell
Get-Tpm
```

Y el modo de arranque y el arranque seguro con `msinfo32` (campos **Modo de BIOS** y **Estado de arranque seguro**) o con:

```powershell
Confirm-SecureBootUEFI
```

#### 2.2. Instalación en máquina virtual

Para practicar, lo más cómodo es instalar Windows en una máquina virtual, tal como viste en la [UD08 Máquinas virtuales](../../u08/index.md). En VirtualBox, para Windows 11 hay que crear la VM con **EFI habilitado**, **TPM 2.0** y **arranque seguro** activados, al menos 4 GB de RAM y un disco de 64 GB.

El proceso de instalación sigue estos pasos:

```mermaid
flowchart TD
    A[Arrancar desde la ISO] --> B[Idioma, hora y teclado]
    B --> C[Clave de producto<br/>o 'No tengo clave']
    C --> D[Elegir edición<br/>y aceptar la licencia]
    D --> E[Instalación personalizada]
    E --> F{¿Disco vacío?}
    F -- Sí --> G[Seleccionar espacio<br/>no asignado]
    F -- No --> H[Eliminar o formatear<br/>particiones]
    H --> G
    G --> I[Copia de archivos<br/>y reinicios]
    I --> J[OOBE: región, teclado,<br/>red y cuenta]
    J --> K[Escritorio]
```

La última fase se llama **OOBE** (*Out-Of-Box Experience*): es el asistente que pregunta la región, el nombre del equipo, la cuenta de usuario y las opciones de privacidad. Conviene desactivar las opciones de telemetría y publicidad que no sean necesarias.

!!! tip "Instalaciones desatendidas"

    Cuando hay que instalar Windows en muchos equipos (por ejemplo, en un aula), se usa una **instalación desatendida**: un fichero `autounattend.xml` colocado en la raíz del medio de instalación responde automáticamente a todas las preguntas del asistente. Ese fichero se crea con **Windows System Image Manager**, incluido en el kit **Windows ADK**. Para clonar un equipo ya configurado se generaliza antes con `sysprep /generalize /oobe /shutdown`, que elimina los identificadores únicos del sistema.

Tras la instalación hay que revisar los **controladores** en el **Administrador de dispositivos** (`devmgmt.msc`): los dispositivos con un triángulo amarillo no tienen controlador. Windows Update instala la mayoría de forma automática; el resto se descarga de la web del fabricante. En una VM de VirtualBox hay que instalar además las **Guest Additions**.

#### 2.3. Particiones, arranque y cuentas locales/Microsoft

Al instalar Windows sobre un disco vacío en un equipo UEFI, el instalador crea automáticamente un disco **GPT** con estas particiones:

| Partición | Sistema de archivos | Función |
| --- | --- | --- |
| **Partición del sistema EFI (ESP)** | FAT32 | Contiene el gestor de arranque de Windows (`bootmgfw.efi`). |
| **MSR** (*Microsoft Reserved*) | Ninguno | Espacio reservado para la gestión del disco. No es visible. |
| **Windows** (unidad `C:`) | NTFS | El sistema operativo, los programas y los datos. |
| **Recuperación** | NTFS | El entorno de recuperación de Windows (WinRE). |

```mermaid
flowchart LR
    U[Firmware UEFI] --> E[Partición EFI<br/>bootmgfw.efi]
    E --> B[Administrador de arranque<br/>Windows Boot Manager]
    B --> W[winload.efi]
    W --> K[Núcleo NT<br/>ntoskrnl.exe]
    K --> S[Servicios y<br/>pantalla de inicio de sesión]
```

La configuración del arranque se guarda en el **BCD** (*Boot Configuration Data*) y se consulta desde una consola de administrador con `bcdedit`. En equipos antiguos con BIOS se usa la tabla de particiones **MBR**, más limitada (máximo de 4 particiones primarias y discos de hasta 2 TB).

En cuanto a las cuentas de usuario, Windows ofrece dos tipos:

- **Cuenta Microsoft:** asociada a un correo electrónico. Sincroniza la configuración, OneDrive y las compras de la Microsoft Store entre equipos. La instalación de Windows 11 Home y Pro la solicita por defecto y exige conexión a Internet.
- **Cuenta local:** solo existe en ese equipo y no necesita Internet. Es la habitual en máquinas virtuales de prácticas y en equipos de laboratorio.

En las empresas se usan además las **cuentas de dominio** (Active Directory) o de **Microsoft Entra ID**, que se estudian en la UD14.

#### 2.4. Activación y actualizaciones

La **activación** comprueba que la copia de Windows tiene una licencia válida. Sin activar, Windows funciona, pero muestra una marca de agua y no permite personalizar el escritorio. El estado de la activación se consulta en **Configuración > Sistema > Activación** o con:

```powershell
slmgr /xpr
slmgr /dli
```

**Windows Update** mantiene el sistema actualizado. Hay varios tipos de actualizaciones:

- **Actualizaciones de calidad:** parches de seguridad y correcciones. Se publican cada mes, el segundo martes (el llamado *Patch Tuesday*).
- **Actualizaciones de características:** una vez al año añaden funciones nuevas y cambian la versión (por ejemplo, de 24H2 a 25H2).
- **Controladores y actualizaciones opcionales.**

Desde **Configuración > Windows Update** se pueden pausar las actualizaciones, fijar las **horas activas** para que el equipo no se reinicie mientras trabajas y consultar el historial. Para ver las actualizaciones instaladas desde PowerShell:

```powershell
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10
```

---

### 3. Administración desde la interfaz gráfica

#### 3.1. Configuración y Panel de control

Windows tiene dos herramientas de configuración que todavía conviven:

- **Configuración** (`Win + I`): la aplicación moderna. Agrupa sistema, dispositivos, red, personalización, aplicaciones, cuentas, privacidad y Windows Update. Microsoft traslada aquí cada vez más opciones.
- **Panel de control** (`control`): la herramienta clásica. Sigue siendo necesaria para algunas opciones avanzadas, como las **Herramientas de Windows**, las cuentas de usuario clásicas o la configuración regional avanzada.

Muchas herramientas de administración son **consolas MMC** (ficheros `.msc`) que se abren directamente desde **Ejecutar** (`Win + R`). Conviene memorizar las más usadas:

| Comando | Herramienta |
| --- | --- |
| `compmgmt.msc` | Administración de equipos |
| `devmgmt.msc` | Administrador de dispositivos |
| `diskmgmt.msc` | Administración de discos |
| `services.msc` | Servicios |
| `eventvwr.msc` | Visor de eventos |
| `lusrmgr.msc` | Usuarios y grupos locales (no disponible en Home) |
| `secpol.msc` | Directiva de seguridad local (no disponible en Home) |
| `taskschd.msc` | Programador de tareas |
| `msinfo32` | Información del sistema |
| `regedit` | Editor del registro |

Para **instalar y desinstalar aplicaciones** se usa **Configuración > Aplicaciones > Aplicaciones instaladas**, la Microsoft Store o, como verás más adelante, el gestor de paquetes **winget**. Las **características opcionales** de Windows (Hyper-V, IIS, WSL, el cliente Telnet…) se activan en **Configuración > Sistema > Características opcionales** o con `optionalfeatures`.

#### 3.2. Administrador de tareas y Monitor de recursos

El **Administrador de tareas** (`Ctrl + Mayús + Esc`) muestra qué está pasando en el equipo en tiempo real. Sus pestañas principales son:

- **Procesos:** aplicaciones y procesos en segundo plano con su consumo de CPU, memoria, disco y red. Desde aquí se puede **finalizar una tarea** que no responde.
- **Rendimiento:** gráficas de uso de CPU, memoria, discos, red y GPU. También indica si la **virtualización** está habilitada en el procesador.
- **Historial de aplicaciones**, **Aplicaciones de arranque** (programas que se inician con Windows y que conviene revisar para acelerar el arranque), **Usuarios**, **Detalles** (todos los procesos con su **PID**) y **Servicios**.

Cuando hace falta más detalle se usa el **Monitor de recursos** (`resmon`), que muestra, por ejemplo, qué proceso está escribiendo en un fichero concreto o qué proceso tiene abierto un puerto de red. Es muy útil cuando un servidor de desarrollo no arranca porque «el puerto 3000 ya está en uso».

Para análisis más profundos existe el **Monitor de rendimiento** (`perfmon`), que permite registrar contadores durante un tiempo y generar informes.

#### 3.3. Administración de equipos (discos, servicios, visor de eventos)

La consola **Administración de equipos** (`compmgmt.msc`) reúne en una sola ventana tres grupos de herramientas: **Herramientas del sistema**, **Almacenamiento** y **Servicios y Aplicaciones**.

**Administración de discos** (`diskmgmt.msc`) permite:

- Inicializar discos nuevos como **GPT** o **MBR**.
- Crear, eliminar, formatear, **extender** y **reducir** volúmenes.
- Asignar o cambiar la letra de unidad.
- Crear y conectar discos virtuales (**VHD/VHDX**).

Desde las propiedades de una unidad, en la pestaña **Herramientas**, se encuentran también:

- **Comprobación de errores** (equivale al comando `chkdsk`), que revisa el sistema de archivos y repara errores.
- **Optimizar y desfragmentar unidad** (`dfrgui`): desfragmenta los discos duros mecánicos y envía la orden **TRIM** a los SSD. Windows lo hace de forma automática una vez por semana.

**Servicios** (`services.msc`) muestra cada servicio con su estado (en ejecución o detenido) y su **tipo de inicio**:

- **Automático:** arranca con el sistema.
- **Automático (inicio retrasado):** arranca poco después del inicio para no ralentizarlo.
- **Manual:** arranca cuando lo solicita otro programa o el usuario.
- **Deshabilitado:** no puede arrancar.

El **Visor de eventos** (`eventvwr.msc`) es la herramienta de **monitorización** del sistema: muestra los **registros (logs)** que generan Windows y las aplicaciones. Los más consultados son:

- **Aplicación:** eventos de los programas (por ejemplo, un error de IIS o de SQL Server).
- **Seguridad:** inicios de sesión correctos y fallidos, cambios de permisos, auditoría.
- **Sistema:** eventos del propio Windows, controladores y servicios.

Cada evento tiene un **nivel** (Información, Advertencia, Error, Crítico), un **origen** y un **identificador**. Por ejemplo, el evento **4625** del registro de Seguridad indica un intento de inicio de sesión fallido, y el **41** del registro de Sistema, un apagado inesperado. Se pueden crear **vistas personalizadas** para filtrar solo los errores de las últimas 24 horas.

#### 3.4. Registro de Windows (regedit)

El **Editor del Registro** (`regedit`) permite consultar y modificar el registro. Cada clave puede contener subclaves y **valores**, que tienen un nombre, un tipo y un dato. Los tipos más comunes son:

- `REG_SZ`: cadena de texto.
- `REG_DWORD`: número entero de 32 bits (a menudo `0` o `1` para desactivar o activar una opción).
- `REG_QWORD`: número entero de 64 bits.
- `REG_MULTI_SZ`: lista de cadenas.
- `REG_EXPAND_SZ`: cadena con variables de entorno, como `%SystemRoot%`.

Algunas rutas útiles son:

- `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall`: programas instalados.
- `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`: programas que se inician al entrar el usuario.
- `HKLM\SYSTEM\CurrentControlSet\Services`: configuración de los servicios.

!!! warning "Cuidado con el registro"

    Un cambio incorrecto en el registro puede impedir que Windows arranque. Antes de modificarlo, exporta la clave (**Archivo > Exportar**) o crea un **punto de restauración**, y aplica solo cambios de fuentes fiables.

PowerShell trata el registro como si fuera una unidad de disco, de modo que se puede recorrer con los mismos comandos que las carpetas:

```powershell
Get-ChildItem HKCU:\Software
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion" | Select-Object ProductName, DisplayVersion
```

---

### 4. Sistema de archivos

#### 4.1. NTFS, FAT32 y exFAT

> Un **sistema de archivos** es la forma en que el sistema operativo organiza, guarda y recupera los datos en un dispositivo de almacenamiento.

Windows trabaja principalmente con tres sistemas de archivos:

| Característica | NTFS | FAT32 | exFAT |
| --- | --- | --- | --- |
| Uso típico | Disco del sistema y discos internos | Memorias USB antiguas, partición EFI | Memorias USB y tarjetas SD |
| Tamaño máximo de archivo | Prácticamente ilimitado | 4 GB | Prácticamente ilimitado |
| Permisos y propietarios | Sí | No | No |
| Registro de transacciones (*journaling*) | Sí | No | No |
| Compresión y cifrado (EFS) | Sí | No | No |
| Compatibilidad con macOS y Linux | Lectura (escritura con controladores) | Total | Muy buena |

- **NTFS** (*New Technology File System*) es el sistema de archivos de Windows. Su **registro de transacciones** permite recuperar la coherencia del disco tras un corte de corriente, y admite permisos, cuotas, compresión, cifrado y enlaces simbólicos.
- **FAT32** es muy compatible, pero no permite archivos de más de 4 GB ni tiene permisos. Se sigue usando en la partición EFI.
- **exFAT** se diseñó para memorias flash: elimina el límite de 4 GB y es compatible con la mayoría de dispositivos.

En Windows Server existe además **ReFS** (*Resilient File System*), pensado para grandes volúmenes de datos con detección y corrección automática de errores.

#### 4.2. Estructura de carpetas del sistema

A diferencia de Linux, Windows organiza el almacenamiento en **unidades** identificadas con letras (`C:`, `D:`…) y usa la barra invertida `\` como separador de rutas. Las carpetas más importantes de la unidad del sistema son:

| Carpeta | Contenido |
| --- | --- |
| `C:\Windows` | El sistema operativo. |
| `C:\Windows\System32` | Programas, bibliotecas (`.dll`) y controladores de 64 bits. |
| `C:\Windows\SysWOW64` | Bibliotecas de 32 bits para ejecutar programas antiguos. |
| `C:\Program Files` | Programas de 64 bits. |
| `C:\Program Files (x86)` | Programas de 32 bits. |
| `C:\ProgramData` | Datos de los programas comunes a todos los usuarios (carpeta oculta). |
| `C:\Users\<usuario>` | Perfil de cada usuario: Escritorio, Documentos, Descargas… |
| `C:\Users\<usuario>\AppData` | Configuración de las aplicaciones del usuario (carpeta oculta), dividida en `Local`, `LocalLow` y `Roaming`. |

Para no escribir rutas fijas, Windows ofrece **variables de entorno** que apuntan a estas carpetas. En CMD se escriben entre `%` y en PowerShell con `$env:`:

```powershell
$env:USERPROFILE      # C:\Users\alumno
$env:APPDATA          # C:\Users\alumno\AppData\Roaming
$env:ProgramFiles     # C:\Program Files
$env:Path -split ";"  # Carpetas donde Windows busca los ejecutables
```

La variable **`Path`** es fundamental para un desarrollador: si al escribir `node` o `git` aparece el error «no se reconoce como nombre de un cmdlet», normalmente es porque la carpeta del programa no está en el `Path`. Se edita en **Configuración > Sistema > Información > Configuración avanzada del sistema > Variables de entorno**.

Para **buscar información** en el sistema de archivos se puede usar el cuadro de búsqueda del Explorador o, de forma mucho más potente, PowerShell:

```powershell
Get-ChildItem C:\Users\alumno\Documents -Recurse -Filter *.js
Select-String -Path .\src\*.js -Pattern "TODO"
```

#### 4.3. Permisos NTFS y propietarios

Cada archivo y carpeta de un volumen NTFS tiene un **propietario** y una **lista de control de acceso (ACL)** que indica qué usuarios o grupos pueden hacer qué. Cada entrada de la lista (**ACE**) **permite** o **deniega** un permiso a un usuario o grupo.

Los **permisos estándar** de NTFS son:

| Permiso | Qué permite |
| --- | --- |
| **Control total** | Todo, incluido cambiar permisos y tomar posesión. |
| **Modificar** | Leer, escribir, ejecutar y eliminar. |
| **Lectura y ejecución** | Ver el contenido y ejecutar programas. |
| **Mostrar el contenido de la carpeta** | Ver la lista de archivos de una carpeta. |
| **Lectura** | Ver el contenido y los atributos. |
| **Escritura** | Crear archivos y modificar su contenido. |

Para entender qué puede hacer realmente un usuario hay que tener en cuenta estas reglas:

1. **Herencia:** por defecto, los archivos y subcarpetas **heredan** los permisos de la carpeta que los contiene. La herencia se puede deshabilitar desde **Propiedades > Seguridad > Opciones avanzadas**.
2. **Acumulación:** si un usuario pertenece a varios grupos, sus permisos se **suman**.
3. **Denegar gana:** un permiso **denegado** explícitamente prevalece sobre uno permitido.
4. **Los permisos explícitos prevalecen sobre los heredados.**

```mermaid
flowchart TD
    A[El usuario intenta<br/>acceder a un archivo] --> B{¿Hay alguna entrada<br/>que deniegue el permiso<br/>al usuario o a sus grupos?}
    B -- Sí --> X[Acceso denegado]
    B -- No --> C{¿Alguna entrada<br/>permite el permiso?}
    C -- Sí --> OK[Acceso permitido]
    C -- No --> X
```

Los permisos se gestionan desde **Propiedades > Seguridad** o desde la consola con `icacls`:

```powershell
icacls C:\Proyectos
icacls C:\Proyectos /grant "Desarrolladores:(OI)(CI)M"
icacls C:\Proyectos /remove "Usuarios"
```

En el ejemplo, `(OI)(CI)` hace que el permiso se herede en archivos y subcarpetas, y `M` concede **Modificar**. En PowerShell también se pueden consultar con `Get-Acl`:

```powershell
(Get-Acl C:\Proyectos).Access | Format-Table IdentityReference, FileSystemRights, AccessControlType
```

#### 4.4. Carpetas compartidas

Compartir una carpeta permite acceder a ella desde otros equipos de la red mediante el protocolo **SMB**, con rutas **UNC** del tipo `\\NOMBRE-EQUIPO\Recurso`. Al compartir intervienen **dos capas de permisos**:

- **Permisos de recurso compartido:** se aplican solo al acceder por red (Lectura, Cambiar, Control total).
- **Permisos NTFS:** se aplican siempre, tanto en local como por red.

Cuando se accede por red, el permiso efectivo es **el más restrictivo de los dos**. Por eso, una práctica habitual es dar **Control total** en el recurso compartido a los usuarios autenticados y ajustar el acceso real con los permisos NTFS.

```powershell
New-SmbShare -Name "Web" -Path "C:\Proyectos\Web" -ChangeAccess "Desarrolladores" -ReadAccess "Usuarios"
Get-SmbShare
```

Las carpetas compartidas y los permisos en red se estudian con más detalle en la UD13.

---

### 5. Usuarios, grupos y seguridad

#### 5.1. Cuentas locales, grupos y UAC

Windows crea por defecto varias cuentas y grupos locales:

- **Administrador:** cuenta integrada con todos los privilegios. Viene **deshabilitada** por seguridad.
- **Invitado:** cuenta muy limitada, también deshabilitada.
- **Administradores:** grupo cuyos miembros pueden administrar el equipo. El usuario creado durante la instalación pertenece a él.
- **Usuarios:** grupo de los usuarios estándar, que pueden usar el equipo, pero no cambiar su configuración global.
- **Usuarios de escritorio remoto**, **Usuarios avanzados**, **Operadores de copia de seguridad**…

Cada cuenta y grupo se identifica internamente por un **SID** (*Security Identifier*), no por su nombre. Por eso, si se borra un usuario y se crea otro con el mismo nombre, no recupera los permisos del anterior.

Las cuentas se gestionan desde **Configuración > Cuentas**, desde `lusrmgr.msc` o con el comando clásico `net user`. Se recomienda trabajar a diario con una **cuenta estándar** y usar la de administrador solo cuando sea necesario.

El **Control de cuentas de usuario (UAC)** refuerza esta idea: incluso los administradores trabajan normalmente con permisos de usuario estándar y, cuando un programa necesita privilegios elevados, Windows muestra un aviso para confirmarlo. Por eso, para administrar el sistema desde la consola hay que abrir **PowerShell como administrador** (clic derecho > **Ejecutar como administrador**). El nivel de UAC se ajusta con `UserAccountControlSettings`, pero **nunca debe desactivarse**.

#### 5.2. Directivas de seguridad local

Las **directivas de seguridad local** (`secpol.msc`, disponible en las ediciones Pro, Education y Enterprise) definen las reglas de seguridad del equipo. Las más importantes son:

- **Directivas de cuenta > Directiva de contraseñas:** longitud mínima, complejidad, vigencia máxima e historial de contraseñas.
- **Directivas de cuenta > Directiva de bloqueo de cuenta:** número de intentos fallidos antes de bloquear la cuenta y duración del bloqueo, para frenar los ataques de fuerza bruta.
- **Directivas locales > Asignación de derechos de usuario:** quién puede iniciar sesión localmente, por escritorio remoto, apagar el equipo, etc.
- **Directivas locales > Directiva de auditoría:** qué eventos se registran en el registro de Seguridad.

Las directivas de contraseñas también se pueden consultar y modificar con `net accounts`:

```powershell
net accounts
net accounts /minpwlen:12 /lockoutthreshold:5
```

El **Editor de directivas de grupo local** (`gpedit.msc`) va más allá y permite configurar cientos de opciones del sistema y de los usuarios. En una empresa, estas directivas se aplican de forma centralizada desde el dominio (UD14).

#### 5.3. Windows Defender y Firewall

**Seguridad de Windows** agrupa las protecciones integradas del sistema:

- **Antivirus de Microsoft Defender:** protección en tiempo real contra malware, análisis rápidos y completos, y **protección contra ransomware** (acceso controlado a carpetas).
- **Firewall de Windows Defender:** filtra el tráfico de red entrante y saliente.
- **Control de aplicaciones y navegador (SmartScreen):** avisa antes de ejecutar programas o abrir webs sospechosas.
- **Seguridad del dispositivo:** aislamiento del núcleo, TPM y arranque seguro.

El **firewall** trabaja con tres **perfiles** que se aplican según la red a la que se conecte el equipo:

- **Dominio:** cuando el equipo está en la red de la empresa.
- **Privado:** redes de confianza, como la de casa.
- **Público:** redes no fiables, como la wifi de una cafetería. Es el más restrictivo.

Como desarrollador, tendrás que abrir puertos en el firewall cuando quieras que otro equipo (por ejemplo, tu móvil) acceda a tu servidor de desarrollo. Desde PowerShell como administrador:

```powershell
Get-NetFirewallProfile | Select-Object Name, Enabled
New-NetFirewallRule -DisplayName "Servidor Node 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow -Profile Private
Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled
Start-MpScan -ScanType QuickScan
```

!!! warning "Abre solo lo necesario"

    Crea las reglas del firewall solo para el puerto y el perfil que necesites (normalmente **Privado**) y bórralas cuando dejes de usarlas con `Remove-NetFirewallRule`. Nunca desactives el firewall por completo para «probar si funciona».

#### 5.4. BitLocker y copias de seguridad

**BitLocker** cifra la unidad completa, de modo que si alguien roba el portátil o extrae el disco no puede leer los datos. Usa el **TPM** para guardar la clave y desbloquear el disco automáticamente al arrancar, siempre que el equipo no haya sido manipulado. Está disponible en las ediciones Pro, Education y Enterprise; la edición Home ofrece una versión simplificada llamada **Cifrado de dispositivo**.

Al activar BitLocker se genera una **clave de recuperación** de 48 dígitos que es imprescindible guardar fuera del equipo (en la cuenta Microsoft, impresa o en un USB): sin ella, un cambio de hardware o de firmware puede dejar los datos inaccesibles para siempre.

```powershell
Get-BitLockerVolume
manage-bde -status C:
```

En cuanto a las **copias de seguridad**, Windows ofrece varias herramientas:

- **Historial de archivos:** guarda versiones de las carpetas del usuario en otro disco de forma periódica.
- **Copia de seguridad de Windows:** sincroniza carpetas, aplicaciones y configuración con la cuenta Microsoft y OneDrive.
- **Puntos de restauración:** instantáneas de los archivos del sistema y del registro que permiten deshacer una instalación o un controlador problemático. No incluyen los documentos del usuario. Se crean con `Checkpoint-Computer`.
- **Imagen del sistema** (`wbadmin`, sobre todo en Windows Server): copia completa del disco para restaurar el equipo entero.
- **Robocopy:** comando para copiar y **sincronizar** carpetas, ideal para automatizar copias en scripts.

```powershell
robocopy C:\Proyectos E:\Backup\Proyectos /MIR /R:2 /W:5 /LOG:C:\Logs\backup.log
```

La opción `/MIR` hace un **espejo**: copia lo nuevo y lo modificado y **borra en el destino lo que ya no existe en el origen**, así que hay que usarla con cuidado.

!!! tip "Regla 3-2-1"

    Una buena estrategia de copias sigue la regla **3-2-1**: tener **3 copias** de los datos, en **2 soportes distintos**, con **1 de ellas fuera** del lugar de trabajo (por ejemplo, en la nube). Y en desarrollo, recuerda que tu código debe estar siempre en un repositorio remoto de Git.

---

### 6. Introducción a PowerShell

#### 6.1. CMD vs PowerShell vs Windows Terminal

En Windows hay varias herramientas de línea de comandos que conviene no confundir:

- **CMD (Símbolo del sistema):** el intérprete heredado de MS-DOS. Sus comandos (`dir`, `copy`, `ipconfig`) devuelven **texto**. Hoy se mantiene por compatibilidad con scripts antiguos (`.bat` y `.cmd`).
- **Windows PowerShell 5.1:** viene instalado en todas las versiones actuales de Windows. Es un intérprete y un lenguaje de scripting basado en **.NET Framework** cuyos comandos devuelven **objetos**, no texto.
- **PowerShell 7** (`pwsh`): la versión moderna, de **código abierto** y **multiplataforma** (Windows, Linux y macOS), basada en .NET. Es la recomendada para trabajos nuevos y se instala aparte.
- **Windows Terminal:** no es un intérprete, sino la **aplicación** que los aloja. Permite abrir pestañas y paneles con PowerShell, CMD, Git Bash o una distribución de WSL. En Windows 11 es la terminal por defecto.

```mermaid
flowchart TD
    WT[Windows Terminal<br/>aplicación con pestañas] --> P7[PowerShell 7<br/>pwsh.exe]
    WT --> P5[Windows PowerShell 5.1<br/>powershell.exe]
    WT --> CMD[Símbolo del sistema<br/>cmd.exe]
    WT --> WSL[Ubuntu en WSL<br/>bash]
```

Para instalar PowerShell 7 basta con:

```powershell
winget install --id Microsoft.PowerShell --source winget
```

La diferencia clave entre CMD y PowerShell es que PowerShell trabaja con **objetos**: cuando ejecutas `Get-Process`, no recibes líneas de texto, sino objetos con propiedades (`Name`, `Id`, `CPU`…) que puedes filtrar, ordenar o exportar sin tener que «recortar» el texto.

#### 6.2. Cmdlets: verbo-sustantivo, Get-Help, Get-Command, Get-Member

Los comandos propios de PowerShell se llaman **cmdlets** y siguen siempre el formato **Verbo-Sustantivo**, con el sustantivo en singular:

| Verbo | Significado | Ejemplos |
| --- | --- | --- |
| `Get` | Obtener información | `Get-Process`, `Get-Service`, `Get-ChildItem` |
| `Set` | Modificar | `Set-Location`, `Set-Service` |
| `New` | Crear | `New-Item`, `New-LocalUser` |
| `Remove` | Eliminar | `Remove-Item`, `Remove-LocalUser` |
| `Start` / `Stop` | Iniciar o detener | `Start-Service`, `Stop-Process` |
| `Test` | Comprobar | `Test-Path`, `Test-Connection` |

Esta regularidad hace que sea fácil **deducir** el nombre de un cmdlet. Además, hay tres cmdlets que permiten descubrir todo lo demás:

```powershell
Get-Command *service*          # ¿Qué comandos hay relacionados con servicios?
Get-Command -Verb Get -Noun Net*

Get-Help Get-Service           # Ayuda de un cmdlet
Get-Help Get-Service -Examples # Solo los ejemplos
Update-Help                    # Descarga la ayuda completa (como administrador)

Get-Service | Get-Member       # ¿Qué propiedades y métodos tienen los objetos que devuelve?
```

Los cmdlets aceptan **parámetros**, que empiezan por un guion. Algunos parámetros comunes son muy útiles para trabajar con seguridad:

- `-WhatIf`: muestra qué haría el comando **sin ejecutarlo**.
- `-Confirm`: pide confirmación antes de cada acción.
- `-Verbose`: muestra información detallada del proceso.

```powershell
Remove-Item C:\Temp\*.log -WhatIf
```

#### 6.3. Alias y navegación (Get-ChildItem, Set-Location...)

Para facilitar la transición desde CMD o Linux, PowerShell define **alias**: nombres cortos que apuntan a un cmdlet. Así, `dir` y `ls` funcionan, aunque en realidad ejecutan `Get-ChildItem`:

| Cmdlet | Alias | Equivalente en Linux |
| --- | --- | --- |
| `Get-ChildItem` | `dir`, `ls`, `gci` | `ls` |
| `Set-Location` | `cd`, `sl` | `cd` |
| `Get-Location` | `pwd`, `gl` | `pwd` |
| `Copy-Item` | `copy`, `cp` | `cp` |
| `Move-Item` | `move`, `mv` | `mv` |
| `Remove-Item` | `del`, `rm` | `rm` |
| `Get-Content` | `type`, `cat` | `cat` |
| `New-Item` | `ni` | `touch`, `mkdir` |
| `Clear-Host` | `cls`, `clear` | `clear` |

```powershell
Get-Alias ls
Set-Location C:\Proyectos
Get-ChildItem -Force             # Incluye los archivos ocultos
New-Item -ItemType Directory -Name mi-web
New-Item -ItemType File -Path .\mi-web\index.html
Get-Content .\mi-web\index.html
```

!!! note "Alias en scripts"

    Los alias son cómodos para escribir en la consola, pero en los **scripts** se recomienda usar el nombre completo del cmdlet: el código es más legible y no depende de alias que pueden no existir en otro sistema (en PowerShell 7 para Linux, por ejemplo, `ls` ejecuta el `ls` del sistema).

Además, PowerShell ofrece **autocompletado** con la tecla `Tab` (nombres de cmdlets, parámetros y rutas), el historial con las flechas y la búsqueda en el historial con `Ctrl + R`.

#### 6.4. Política de ejecución (Set-ExecutionPolicy)

Por seguridad, Windows no permite ejecutar scripts de PowerShell (`.ps1`) en los equipos de escritorio hasta que se cambia la **política de ejecución**. Las políticas principales son:

| Política | Comportamiento |
| --- | --- |
| `Restricted` | No permite ejecutar scripts. Es la predeterminada en Windows de escritorio. |
| `RemoteSigned` | Permite los scripts locales; los descargados de Internet deben estar firmados. Es la predeterminada en Windows Server. |
| `AllSigned` | Solo permite scripts firmados por un editor de confianza. |
| `Unrestricted` | Permite todos los scripts, con aviso para los descargados. |
| `Bypass` | No bloquea nada ni avisa. Se usa en automatizaciones controladas. |

La configuración recomendada para un equipo de desarrollo es `RemoteSigned` solo para el usuario actual, que no necesita privilegios de administrador:

```powershell
Get-ExecutionPolicy -List
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

!!! warning "La política de ejecución no es una barrera de seguridad"

    La política de ejecución evita que se ejecuten scripts **por accidente**, pero no impide que un usuario decidido los ejecute. Nunca ejecutes un script descargado sin haber leído antes lo que hace. Si un fichero descargado está bloqueado, se puede desbloquear con `Unblock-File` después de revisarlo.

---

### 7. PowerShell: trabajo con objetos

#### 7.1. La tubería (pipeline) y los objetos

La **tubería** (`|`) envía la salida de un comando como entrada del siguiente. En Linux o en CMD lo que viaja por la tubería es **texto**; en PowerShell viajan **objetos completos**, con todas sus propiedades.

```mermaid
flowchart LR
    A[Get-Process<br/>todos los procesos] -- objetos --> B[Where-Object<br/>CPU mayor que 10]
    B -- objetos --> C[Sort-Object<br/>por CPU descendente]
    C -- objetos --> D[Select-Object<br/>los 5 primeros]
    D -- objetos --> E[Format-Table<br/>o Export-Csv]
```

Dentro de la tubería, la variable **`$_`** (o su alias `$PSItem`) representa el **objeto actual**, y con el punto se accede a sus propiedades: `$_.Name`, `$_.CPU`, `$_.Length`. Como cada objeto tiene propiedades y **métodos**, se pueden usar directamente:

```powershell
$proceso = Get-Process -Name explorer
$proceso.Id                  # Propiedad
$proceso.StartTime           # Propiedad (fecha de inicio)
(Get-Date).AddDays(7)        # Método: la fecha dentro de una semana
"hola mundo".ToUpper()       # Método de una cadena de texto
```

#### 7.2. Filtrar, ordenar y seleccionar (Where-Object, Sort-Object, Select-Object)

Tres cmdlets resuelven la mayoría de las consultas:

- **`Where-Object`** (alias `where` o `?`): **filtra** los objetos que cumplen una condición.
- **`Sort-Object`** (alias `sort`): **ordena** por una o varias propiedades.
- **`Select-Object`** (alias `select`): **elige** qué propiedades mostrar o cuántos objetos quedarse.

Las condiciones usan **operadores de comparación** que empiezan por guion:

| Operador | Significado | Operador | Significado |
| --- | --- | --- | --- |
| `-eq` | Igual | `-ne` | Distinto |
| `-gt` | Mayor que | `-lt` | Menor que |
| `-ge` | Mayor o igual | `-le` | Menor o igual |
| `-like` | Coincide con comodines (`*`) | `-match` | Coincide con una expresión regular |
| `-contains` | La colección contiene el valor | `-in` | El valor está en la colección |

```powershell
# Servicios detenidos cuyo inicio es automático
Get-Service | Where-Object { $_.Status -eq "Stopped" -and $_.StartType -eq "Automatic" }

# Los 5 procesos que más memoria consumen, en MB
Get-Process |
    Sort-Object WorkingSet64 -Descending |
    Select-Object -First 5 Name, Id, @{ Name = "MemoriaMB"; Expression = { [math]::Round($_.WorkingSet64 / 1MB, 1) } }

# Archivos de más de 100 MB en Descargas
Get-ChildItem $env:USERPROFILE\Downloads -Recurse -File |
    Where-Object Length -gt 100MB |
    Sort-Object Length -Descending
```

En el segundo ejemplo, `@{ Name = ...; Expression = { ... } }` crea una **propiedad calculada**: una columna nueva cuyo valor se obtiene a partir de otras propiedades. Otros cmdlets útiles de esta familia son `Measure-Object` (contar, sumar, calcular la media) y `Group-Object` (agrupar):

```powershell
Get-ChildItem C:\Proyectos -Recurse -File | Measure-Object Length -Sum
Get-ChildItem C:\Proyectos -Recurse -File | Group-Object Extension | Sort-Object Count -Descending
```

#### 7.3. Formatos de salida y exportar (CSV, JSON, HTML)

Para **mostrar** los resultados en pantalla se usan los cmdlets de formato:

- `Format-Table` (`ft`): en columnas.
- `Format-List` (`fl`): una propiedad por línea, ideal para ver todas las propiedades de un objeto (`Get-Service sshd | Format-List *`).
- `Out-GridView`: en una ventana con filtros (solo en Windows).

!!! warning "Los Format-* van siempre al final"

    Los cmdlets `Format-*` convierten los objetos en instrucciones de formato para la pantalla. Después de ellos ya no hay objetos, así que no pueden ir seguidos de `Export-Csv`, `Where-Object` u otros cmdlets que trabajen con propiedades.

Para **exportar** los datos a ficheros, PowerShell convierte los objetos a formatos muy usados en desarrollo web:

```powershell
# CSV: para abrir en una hoja de cálculo o importar en una base de datos
Get-Process | Select-Object Name, Id, CPU | Export-Csv .\procesos.csv -NoTypeInformation -Encoding UTF8

# JSON: el formato de las API web
Get-Service | Select-Object Name, Status, StartType | ConvertTo-Json | Out-File .\servicios.json -Encoding UTF8

# HTML: un informe que se abre en el navegador
Get-Service | Where-Object Status -eq "Running" |
    Select-Object Name, DisplayName |
    ConvertTo-Html -Title "Servicios en ejecución" -PreContent "<h1>Servicios en ejecución</h1>" |
    Out-File .\servicios.html
```

Y también hacen el camino inverso, de fichero a objetos:

```powershell
$usuarios = Import-Csv .\usuarios.csv
$config = Get-Content .\package.json -Raw | ConvertFrom-Json
$config.dependencies
```

El último ejemplo lee el `package.json` de un proyecto Node.js y muestra sus dependencias: así de fácil es trabajar con JSON en PowerShell. Para consumir una API web directamente se usa `Invoke-RestMethod`, que devuelve la respuesta JSON ya convertida en objetos:

```powershell
Invoke-RestMethod https://api.github.com/repos/PowerShell/PowerShell | Select-Object name, stargazers_count
```

---

### 8. PowerShell para administración

#### 8.1. Archivos y carpetas

| Tarea | Cmdlet |
| --- | --- |
| Crear carpetas y archivos | `New-Item -ItemType Directory` / `-ItemType File` |
| Copiar, mover y renombrar | `Copy-Item`, `Move-Item`, `Rename-Item` |
| Eliminar | `Remove-Item` (con `-Recurse` para carpetas) |
| Comprobar si existe | `Test-Path` |
| Leer y escribir texto | `Get-Content`, `Set-Content`, `Add-Content` |
| Comprimir y descomprimir | `Compress-Archive`, `Expand-Archive` |

```powershell
# Crear la estructura de un proyecto web
$base = "C:\Proyectos\mi-web"
"css", "js", "img" | ForEach-Object { New-Item -ItemType Directory -Path "$base\$_" -Force }
Set-Content -Path "$base\index.html" -Value "<h1>Hola</h1>"

# Hacer una copia comprimida con la fecha en el nombre
$fecha = Get-Date -Format "yyyy-MM-dd"
Compress-Archive -Path $base -DestinationPath "C:\Backup\mi-web-$fecha.zip"

# Borrar los logs de más de 30 días
Get-ChildItem C:\Logs -Filter *.log |
    Where-Object LastWriteTime -lt (Get-Date).AddDays(-30) |
    Remove-Item -WhatIf
```

#### 8.2. Procesos y servicios

```powershell
Get-Process                              # Todos los procesos
Get-Process -Name node                   # Procesos de Node.js
Stop-Process -Name node -Force           # Finalizarlos
Start-Process notepad                    # Lanzar un programa
Start-Process pwsh -Verb RunAs           # Abrir PowerShell como administrador

Get-Service                              # Todos los servicios
Get-Service -Name W3SVC, sshd            # Servicios concretos
Start-Service sshd
Restart-Service W3SVC
Set-Service -Name sshd -StartupType Automatic
```

Un caso muy frecuente en desarrollo es averiguar **qué proceso está ocupando un puerto**:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen |
    Select-Object LocalPort, OwningProcess, @{ Name = "Proceso"; Expression = { (Get-Process -Id $_.OwningProcess).Name } }
```

#### 8.3. Usuarios y grupos locales

El módulo **Microsoft.PowerShell.LocalAccounts** permite gestionar las cuentas locales (requiere PowerShell como administrador):

```powershell
Get-LocalUser
Get-LocalGroup

$clave = Read-Host "Contraseña" -AsSecureString
New-LocalUser -Name "ana" -FullName "Ana García" -Password $clave -Description "Desarrolladora"
Add-LocalGroupMember -Group "Usuarios" -Member "ana"

New-LocalGroup -Name "Desarrolladores" -Description "Equipo de desarrollo web"
Add-LocalGroupMember -Group "Desarrolladores" -Member "ana"
Get-LocalGroupMember -Group "Desarrolladores"

Disable-LocalUser -Name "ana"
Remove-LocalUser -Name "ana"
```

Las contraseñas nunca se escriben en texto plano en la consola: `Read-Host -AsSecureString` las pide de forma oculta y las guarda como **SecureString**.

!!! note "Nombres de los grupos según el idioma"

    En un Windows en español los grupos integrados se llaman `Administradores` y `Usuarios`; en inglés, `Administrators` y `Users`. Si un script debe funcionar en cualquier idioma, conviene buscar el grupo por su **SID**, que es siempre el mismo (por ejemplo, `S-1-5-32-544` para Administradores).

#### 8.4. Red: Get-NetIPAddress, Test-Connection, Test-NetConnection

| Tarea | Cmdlet | Equivalente clásico |
| --- | --- | --- |
| Ver adaptadores de red | `Get-NetAdapter` | — |
| Ver direcciones IP | `Get-NetIPAddress`, `Get-NetIPConfiguration` | `ipconfig` |
| Comprobar si un equipo responde | `Test-Connection` | `ping` |
| Comprobar si un puerto está abierto | `Test-NetConnection -Port` | `telnet` |
| Resolver un nombre DNS | `Resolve-DnsName` | `nslookup` |
| Ver las conexiones abiertas | `Get-NetTCPConnection` | `netstat` |
| Ver la tabla de rutas | `Get-NetRoute` | `route print` |

```powershell
Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress, PrefixLength
Get-NetIPConfiguration

Test-Connection 8.8.8.8 -Count 2
Test-NetConnection github.com -Port 443
Test-NetConnection localhost -Port 3306       # ¿Está escuchando MySQL?

Resolve-DnsName www.ejemplo.com
Get-NetTCPConnection -State Listen | Sort-Object LocalPort
```

`Test-NetConnection` es especialmente útil para diagnosticar por qué una aplicación no conecta con su base de datos o con una API: indica si el nombre se resuelve, si el equipo responde y si el **puerto** acepta conexiones (`TcpTestSucceeded : True`). La configuración de red se estudia en profundidad en la UD12.

#### 8.5. Gestión de paquetes con winget

**winget** (*Windows Package Manager*) es el gestor de paquetes oficial de Windows, incluido en Windows 10 y 11 a través del **Instalador de aplicaciones**. Funciona de forma parecida a `apt` en Ubuntu: busca, instala, actualiza y desinstala programas desde un repositorio, sin tener que descargar instaladores a mano.

```powershell
winget search vscode
winget show Microsoft.VisualStudioCode
winget install --id Microsoft.VisualStudioCode -e
winget list                       # Programas instalados
winget upgrade                    # Actualizaciones disponibles
winget upgrade --all              # Actualizar todo
winget uninstall --id Microsoft.VisualStudioCode -e
```

La opción `--id` con `-e` (*exact*) evita instalar un paquete equivocado con un nombre parecido. Además, winget permite **exportar** la lista de programas de un equipo a un fichero JSON e **importarla** en otro, lo que facilita preparar varios equipos iguales:

```powershell
winget export -o .\mis-programas.json
winget import -i .\mis-programas.json
```

Para consultar el **software instalado** también se puede usar el registro, que incluye los programas instalados por otros medios:

```powershell
Get-ItemProperty HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\* |
    Where-Object DisplayName |
    Select-Object DisplayName, DisplayVersion, Publisher |
    Sort-Object DisplayName
```

---

### 9. Scripting en PowerShell

Un **script** de PowerShell es un fichero de texto con extensión `.ps1` que contiene una serie de comandos. Se escribe cómodamente en **Visual Studio Code** con la extensión oficial de PowerShell y se ejecuta indicando su ruta:

```powershell
.\informe.ps1
```

#### 9.1. Variables, tipos, arrays y hashtables

Las **variables** empiezan por `$` y no hace falta declararlas. PowerShell deduce el tipo, aunque se puede forzar entre corchetes:

```powershell
$nombre = "Ana"
$edad = 20
[int]$puerto = "8080"          # Convierte la cadena a entero
$activo = $true
$hoy = Get-Date

$nombre.GetType().Name         # String
"Hola, $nombre"                # Comillas dobles: sustituye las variables
'Hola, $nombre'                # Comillas simples: texto literal
"Puerto siguiente: $($puerto + 1)"   # Expresión dentro de una cadena
```

Un **array** es una lista ordenada de valores; se accede a cada elemento por su **índice**, empezando en 0:

```powershell
$lenguajes = @("HTML", "CSS", "JavaScript")
$lenguajes[0]                  # HTML
$lenguajes[-1]                 # JavaScript (el último)
$lenguajes += "PHP"            # Añadir un elemento
$lenguajes.Count               # 4
```

Una **hashtable** guarda pares **clave = valor**, como un objeto JSON o un diccionario de Python:

```powershell
$servidor = @{
    Nombre = "web01"
    IP     = "192.168.1.10"
    Puerto = 80
}
$servidor.Nombre
$servidor["IP"]
$servidor.SO = "Windows Server"     # Añadir una clave

# Convertir una hashtable en un objeto, por ejemplo para exportarlo a CSV
[PSCustomObject]$servidor
```

#### 9.2. Condicionales y bucles

La estructura **`if`** ejecuta un bloque según una condición, y **`switch`** compara un valor con varios casos:

```powershell
$espacioLibreGB = [math]::Round((Get-PSDrive C).Free / 1GB, 1)

if ($espacioLibreGB -lt 10) {
    Write-Host "Queda poco espacio: $espacioLibreGB GB" -ForegroundColor Red
} elseif ($espacioLibreGB -lt 50) {
    Write-Host "Espacio aceptable: $espacioLibreGB GB" -ForegroundColor Yellow
} else {
    Write-Host "Espacio suficiente: $espacioLibreGB GB" -ForegroundColor Green
}

$entorno = "produccion"
switch ($entorno) {
    "desarrollo" { $puerto = 3000 }
    "pruebas"    { $puerto = 4000 }
    "produccion" { $puerto = 80 }
    default      { $puerto = 8080 }
}
```

Para repetir acciones hay varios tipos de **bucles**:

```powershell
# foreach: recorrer una colección
foreach ($lenguaje in $lenguajes) {
    Write-Host "Estudio $lenguaje"
}

# for: repetir un número de veces
for ($i = 1; $i -le 5; $i++) {
    New-Item -ItemType Directory -Name "tema$i" -Force | Out-Null
}

# while: repetir mientras se cumpla una condición
while (-not (Test-NetConnection localhost -Port 3000 -InformationLevel Quiet)) {
    Write-Host "Esperando a que arranque el servidor..."
    Start-Sleep -Seconds 2
}

# ForEach-Object: recorrer los objetos que llegan por la tubería
Get-ChildItem *.txt | ForEach-Object { Rename-Item $_ -NewName ($_.BaseName + ".md") }
```

#### 9.3. Funciones y parámetros

Una **función** agrupa código reutilizable bajo un nombre. Se recomienda que siga también el formato **Verbo-Sustantivo** con un verbo aprobado (`Get-Verb` muestra la lista). Los parámetros se declaran en un bloque `param()`:

```powershell
function Test-Puerto {
    param(
        [Parameter(Mandatory)]
        [string]$Equipo,

        [int]$Puerto = 80
    )

    $resultado = Test-NetConnection -ComputerName $Equipo -Port $Puerto -WarningAction SilentlyContinue
    [PSCustomObject]@{
        Equipo  = $Equipo
        Puerto  = $Puerto
        Abierto = $resultado.TcpTestSucceeded
    }
}

Test-Puerto -Equipo github.com -Puerto 443
"localhost", "github.com" | ForEach-Object { Test-Puerto -Equipo $_ -Puerto 443 }
```

Fíjate en que la función **devuelve un objeto** (`[PSCustomObject]`) en lugar de escribir texto con `Write-Host`. Así su salida se puede filtrar, ordenar o exportar como la de cualquier cmdlet.

Un **script** también puede recibir parámetros si empieza con un bloque `param()`:

```powershell
# Fichero: copia.ps1
param(
    [Parameter(Mandatory)]
    [string]$Origen,
    [string]$Destino = "D:\Backup"
)
Copy-Item -Path $Origen -Destination $Destino -Recurse -Force
```

```powershell
.\copia.ps1 -Origen C:\Proyectos\mi-web
```

#### 9.4. Gestión de errores (try/catch)

PowerShell distingue dos tipos de errores:

- **No terminales:** el cmdlet muestra el error en rojo, pero el script **continúa**. Es el comportamiento por defecto de la mayoría de cmdlets.
- **Terminales:** detienen la ejecución y se pueden **capturar** con `try/catch`.

Para que un error no terminal se pueda capturar, se añade el parámetro `-ErrorAction Stop`:

```powershell
try {
    $contenido = Get-Content C:\config\app.json -ErrorAction Stop
    $config = $contenido | ConvertFrom-Json
    Write-Host "Configuración cargada: entorno $($config.entorno)"
}
catch [System.Management.Automation.ItemNotFoundException] {
    Write-Warning "No existe el fichero de configuración."
}
catch {
    Write-Error "Error inesperado: $($_.Exception.Message)"
}
finally {
    Write-Host "Fin de la carga de configuración."
}
```

- El bloque **`try`** contiene el código que puede fallar.
- Los bloques **`catch`** se ejecutan si hay un error; se pueden tener varios para distintos tipos de error. Dentro, `$_` contiene el error.
- El bloque **`finally`** se ejecuta siempre, haya error o no (por ejemplo, para cerrar ficheros o conexiones).

#### 9.5. Tareas programadas

El **Programador de tareas** (`taskschd.msc`) ejecuta programas o scripts de forma **automática** cuando se cumple un **desencadenador**: a una hora, al iniciar el equipo, al iniciar sesión o cuando se produce un evento. Es el equivalente de **cron** en Linux.

Una tarea programada tiene tres partes: la **acción** (qué se ejecuta), el **desencadenador** (cuándo) y la **configuración** (con qué usuario y en qué condiciones). Desde PowerShell como administrador:

```powershell
$accion = New-ScheduledTaskAction -Execute "pwsh.exe" `
    -Argument "-NoProfile -File C:\Scripts\copia.ps1 -Origen C:\Proyectos"
$disparador = New-ScheduledTaskTrigger -Daily -At "21:00"

Register-ScheduledTask -TaskName "CopiaProyectos" -Action $accion -Trigger $disparador `
    -Description "Copia diaria de los proyectos web"

Get-ScheduledTask -TaskName "CopiaProyectos"
Start-ScheduledTask -TaskName "CopiaProyectos"       # Ejecutarla ahora para probarla
Unregister-ScheduledTask -TaskName "CopiaProyectos" -Confirm:$false
```

El acento grave (`` ` ``) al final de una línea permite **continuar el comando en la línea siguiente**. Para comprobar si la tarea ha funcionado, consulta la columna **Resultado de la última ejecución** en el Programador de tareas (`0x0` indica éxito) o el registro de eventos.

---

### 10. Windows para el desarrollo web

#### 10.1. WSL2: Linux dentro de Windows

**WSL** (*Windows Subsystem for Linux*) permite ejecutar distribuciones de Linux, como Ubuntu o Debian, dentro de Windows, sin necesidad de crear una máquina virtual a mano ni de reiniciar. La versión actual, **WSL2**, ejecuta un **núcleo Linux real** dentro de una máquina virtual ligera gestionada por Windows, por lo que es totalmente compatible con las herramientas de Linux.

```mermaid
flowchart TD
    subgraph W[Windows 11]
        VS[VS Code<br/>con la extensión WSL]
        NAV[Navegador<br/>localhost:3000]
        subgraph VM[Máquina virtual ligera de WSL2]
            K[Núcleo Linux]
            U[Ubuntu<br/>bash, git, node, php, mysql]
        end
    end
    VS -- edita y ejecuta --> U
    NAV -- accede a la app --> U
```

Para un desarrollador web, WSL2 tiene grandes ventajas: el entorno es **idéntico al del servidor Linux** donde se desplegará la aplicación, se usan los mismos comandos que en producción y herramientas como Docker Desktop se apoyan en él. Se instala con un solo comando desde PowerShell como administrador:

```powershell
wsl --install                  # Instala WSL2 y Ubuntu (requiere reiniciar)
wsl --list --online            # Distribuciones disponibles
wsl --install -d Debian        # Instalar otra distribución
wsl --list --verbose           # Distribuciones instaladas y su versión
wsl                            # Entrar en la distribución predeterminada
wsl --shutdown                 # Apagar WSL
```

Algunas claves para trabajar bien con WSL2:

- Los archivos de Linux se ven desde el Explorador de Windows en `\\wsl$\Ubuntu` y los de Windows, desde Linux, en `/mnt/c`.
- Los proyectos deben guardarse **dentro del sistema de archivos de Linux** (por ejemplo, en `~/proyectos`): el acceso a `/mnt/c` es mucho más lento.
- Desde la terminal de Ubuntu, `code .` abre la carpeta en VS Code conectado a WSL.
- Un servidor que se arranca en WSL (por ejemplo, en el puerto 3000) es accesible desde el navegador de Windows en `http://localhost:3000`.

#### 10.2. Entorno de desarrollo: VS Code, Git, Node, Python

Con winget se puede preparar un entorno de desarrollo completo en pocos minutos e incluso guardar los comandos en un script para repetirlo en cualquier equipo:

```powershell
winget install --id Microsoft.WindowsTerminal -e
winget install --id Microsoft.PowerShell -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Python.Python.3.12 -e
```

Después de instalar, hay que **cerrar y volver a abrir la terminal** para que se cargue el nuevo `Path`, y comprobar las versiones:

```powershell
git --version
node --version
npm --version
python --version
```

Y configurar Git con tus datos:

```powershell
git config --global user.name "Tu Nombre"
git config --global user.email "tu.correo@ejemplo.com"
git config --global core.autocrlf true
```

!!! note "Saltos de línea en Windows y Linux"

    Windows termina las líneas de los ficheros de texto con dos caracteres (**CRLF**) y Linux con uno (**LF**). La opción `core.autocrlf true` hace que Git convierta los saltos de línea automáticamente para evitar diferencias falsas en los ficheros. Si trabajas dentro de WSL, configura Git allí con `core.autocrlf input`.

#### 10.3. IIS y servidores locales (XAMPP)

**IIS** (*Internet Information Services*) es el servidor web de Microsoft. Viene incluido en Windows (Pro y superiores) y en Windows Server como **característica opcional**, y es el servidor habitual para aplicaciones **ASP.NET**, aunque también puede servir sitios estáticos y PHP. Se activa desde PowerShell como administrador:

```powershell
# En Windows 10/11
Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole, IIS-WebServer, IIS-ManagementConsole

# En Windows Server
Install-WindowsFeature -Name Web-Server -IncludeManagementTools
```

Una vez instalado:

- La web predeterminada está en `C:\inetpub\wwwroot` y se accede a ella en `http://localhost`.
- Se administra con el **Administrador de IIS** (`inetmgr`), donde se crean **sitios**, **grupos de aplicaciones** y **enlaces** (puerto, IP y nombre de host).
- El servicio se llama `W3SVC` y sus registros de acceso se guardan en `C:\inetpub\logs\LogFiles`.

Para desarrollar con **PHP y MySQL** en Windows, lo más sencillo es un paquete «todo en uno» como **XAMPP**, que instala Apache, MariaDB, PHP y phpMyAdmin con un panel de control para arrancarlos y detenerlos:

```powershell
winget install --id ApacheFriends.Xampp.8.2 -e
```

Con XAMPP, los proyectos se guardan en `C:\xampp\htdocs` y se accede a ellos en `http://localhost/nombre-proyecto`. Hay que tener en cuenta que Apache y IIS usan el mismo puerto (80), así que **no pueden escuchar a la vez** en él: si IIS está activo, Apache no arrancará hasta detenerlo o cambiar de puerto.

| Opción | Ventajas | Inconvenientes |
| --- | --- | --- |
| **IIS** | Integrado en Windows; ideal para ASP.NET. | Configuración más compleja para PHP; poco usado en hosting de PHP. |
| **XAMPP** | Instalación inmediata; incluye todo lo necesario para PHP. | Pensado solo para desarrollo, no para producción. |
| **WSL2 con LAMP/LEMP** | Mismo entorno que el servidor Linux de producción. | Requiere conocer la administración de Linux. |
| **Docker** | Entornos reproducibles y aislados ([Anexo 1](../../A1/index.md)). | Curva de aprendizaje inicial. |

#### 10.4. Acceso remoto: OpenSSH y PowerShell Remoting

Windows incluye un **cliente SSH** instalado por defecto, con el que puedes conectarte a cualquier servidor Linux o a una VM, exactamente igual que desde Linux:

```powershell
ssh alumno@192.168.56.10
ssh-keygen -t ed25519                     # Generar un par de claves
scp .\index.html alumno@192.168.56.10:/var/www/html/
```

También puede instalarse el **servidor OpenSSH** para administrar el propio Windows de forma remota. Desde PowerShell como administrador:

```powershell
Get-WindowsCapability -Online | Where-Object Name -like "OpenSSH*"
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
Start-Service sshd
Set-Service -Name sshd -StartupType Automatic
Get-NetFirewallRule -Name *ssh*
```

**PowerShell Remoting** permite ejecutar comandos de PowerShell en equipos remotos. En Windows usa el servicio **WinRM** (puertos 5985 para HTTP y 5986 para HTTPS) y está pensado sobre todo para redes de empresa con dominio:

```powershell
Enable-PSRemoting -Force                                   # En el equipo remoto, como administrador

Enter-PSSession -ComputerName SERVIDOR01                   # Sesión interactiva
Invoke-Command -ComputerName SERVIDOR01, SERVIDOR02 -ScriptBlock { Get-Service W3SVC }
```

`Invoke-Command` es muy potente porque ejecuta el mismo bloque de comandos **en varios equipos a la vez** y devuelve los resultados como objetos. En **PowerShell 7** el remoting también puede viajar sobre **SSH**, lo que permite administrar con PowerShell equipos Windows, Linux y macOS:

```powershell
Enter-PSSession -HostName 192.168.56.10 -UserName alumno
```

---

### 11. Prácticas

#### 11.1. Instalar y configurar Windows en una VM

#### 11.2. Script de alta masiva de usuarios desde CSV

#### 11.3. Script de informe del sistema exportado a HTML

#### 11.4. Preparar un entorno de desarrollo con winget y WSL

---

### 12. Resumen final

- Windows es una familia de sistemas operativos basada en el **núcleo NT**, que separa el **modo usuario** del **modo núcleo**, ejecuta **servicios** en segundo plano y guarda su configuración en el **registro**. Se comercializa en ediciones (Home, Pro, Education, Enterprise y Server) con distintas funciones y licencias.
- Windows 11 exige **UEFI, Secure Boot y TPM 2.0**; al instalarse crea un disco **GPT** con particiones EFI, MSR, Windows y recuperación, y se mantiene al día con **Windows Update**.
- La administración gráfica se apoya en consolas como **Administración de equipos**, **Servicios**, el **Visor de eventos** y el **Administrador de tareas**, mientras que **NTFS** aporta permisos heredables, **BitLocker** cifra los discos y **Defender** y el **firewall** protegen el equipo.
- **PowerShell** trabaja con **objetos**: los cmdlets *Verbo-Sustantivo* se combinan con la **tubería** para filtrar, ordenar y exportar a CSV, JSON o HTML, y permiten administrar archivos, procesos, servicios, usuarios, red y paquetes con **winget**.
- Con **scripts** (variables, condicionales, bucles, funciones y `try/catch`) y **tareas programadas** se automatiza la administración, y con **WSL2**, VS Code, Git, Node.js, IIS o XAMPP y **SSH**, Windows se convierte en un entorno completo para el desarrollo web.

---

### 13. Referencias

- [Documentación de Windows para profesionales de TI (Microsoft Learn)](https://learn.microsoft.com/es-es/windows/)
- [Especificaciones y requisitos del sistema de Windows 11](https://www.microsoft.com/es-es/windows/windows-11-specifications)
- [Documentación de PowerShell](https://learn.microsoft.com/es-es/powershell/)
- [Acerca de las directivas de ejecución de PowerShell](https://learn.microsoft.com/es-es/powershell/module/microsoft.powershell.core/about/about_execution_policies)
- [Uso de winget para instalar y administrar aplicaciones](https://learn.microsoft.com/es-es/windows/package-manager/winget/)
- [Instalación de Linux en Windows con WSL](https://learn.microsoft.com/es-es/windows/wsl/install)
- [Introducción a OpenSSH para Windows](https://learn.microsoft.com/es-es/windows-server/administration/openssh/openssh_install_firstuse)
- [Documentación de IIS](https://learn.microsoft.com/es-es/iis/)
- [Configurar un entorno de desarrollo en Windows](https://learn.microsoft.com/es-es/windows/dev-environment/)

**Fecha de actualización:** 17/12/2026
