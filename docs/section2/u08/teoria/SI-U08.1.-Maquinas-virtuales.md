---
title: "UD 08 - 8.1 Máquinas virtuales"
description: Virtualización, hipervisores y gestión de máquinas virtuales con VirtualBox
summary: Qué es la virtualización, qué tipos de hipervisores existen y cómo crear, conectar en red y gestionar máquinas virtuales para el desarrollo web
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-11-30
icon: "material/file-document-outline"
permalink: /si/u08/8-1-maquinas-virtuales
categories:
    - "SIS"
tags:
    - "virtualizacion"
    - "maquinas virtuales"
    - "virtualbox"
    - "hipervisor"
    - "vagrant"
---

## 8.1. Máquinas virtuales

Como desarrollador web necesitarás probar tu aplicación en un servidor Linux aunque trabajes en Windows o macOS, comprobar cómo se ve una web en otro sistema operativo o montar una base de datos sin ensuciar tu equipo. Las **máquinas virtuales** permiten hacer todo esto en un único ordenador: cada una se comporta como un equipo independiente, con su propio sistema operativo, su disco y su tarjeta de red. En esta unidad aprenderás cómo funciona la virtualización y a usar VirtualBox para crear tu propio laboratorio de pruebas.

**Objetivos de aprendizaje**

- Explicar qué es la virtualización, para qué sirve y cuáles son sus ventajas e inconvenientes.
- Diferenciar los hipervisores de tipo 1 y de tipo 2, y la virtualización completa, la paravirtualización y los contenedores.
- Comprobar y activar el soporte de virtualización del procesador y repartir los recursos del equipo.
- Instalar VirtualBox, crear máquinas virtuales y configurar sus distintos modos de red.
- Gestionar máquinas virtuales con instantáneas, clones, exportaciones y carpetas compartidas.
- Montar un servidor de pruebas para desarrollo web y acceder a él por SSH.

---

### 1. Introducción a la virtualización

#### 1.1. Qué es virtualizar y para qué sirve

> **Virtualizar** consiste en crear, mediante software, una versión simulada de un recurso físico (un ordenador completo, un disco, una red…). Una **máquina virtual (VM)** es un ordenador simulado que ejecuta su propio sistema operativo y sus aplicaciones como si fuera un equipo real.

La máquina virtual «cree» que tiene un procesador, una memoria RAM, un disco y una tarjeta de red propios, pero en realidad todos esos recursos son una porción de los del equipo físico. El programa que hace posible este reparto se llama **hipervisor**.

```mermaid
flowchart TD
    subgraph Equipo físico
        H[Hardware real<br/>CPU, RAM, disco, red]
        HV[Hipervisor]
        H --> HV
        HV --> VM1[VM 1<br/>Ubuntu Server<br/>Apache + PHP]
        HV --> VM2[VM 2<br/>Windows 11<br/>pruebas de navegador]
        HV --> VM3[VM 3<br/>Debian<br/>base de datos]
    end
```

La virtualización se usa en muchos ámbitos:

- **Desarrollo y pruebas:** probar una aplicación en distintos sistemas operativos o versiones sin necesidad de varios ordenadores.
- **Formación:** practicar la instalación y la administración de sistemas sin miedo a estropear el equipo.
- **Servidores y centros de datos:** ejecutar muchos servidores en pocas máquinas físicas. La mayoría de los servidores en la nube (AWS, Azure, Google Cloud) son, en realidad, máquinas virtuales.
- **Compatibilidad:** ejecutar programas antiguos que solo funcionan en sistemas operativos que ya no se instalan en equipos nuevos.
- **Seguridad:** analizar software sospechoso en un entorno aislado.

#### 1.2. Ventajas e inconvenientes

| Ventajas | Inconvenientes |
|---|---|
| **Aprovechamiento del hardware:** varios sistemas comparten un mismo equipo y se reduce el número de máquinas físicas | **Pérdida de rendimiento:** la VM es algo más lenta que un equipo físico equivalente, sobre todo en gráficos y en disco |
| **Aislamiento:** un fallo o un virus en una VM no afecta al anfitrión ni al resto de VM | **Consumo de recursos:** cada VM necesita su propia RAM y su propio disco, y el anfitrión debe tener de sobra |
| **Recuperación rápida:** las instantáneas permiten volver atrás en segundos | **Punto único de fallo:** si el equipo físico se avería, caen todas las VM que aloja |
| **Portabilidad:** una VM es un conjunto de ficheros que se puede copiar, exportar y llevar a otro equipo | **Licencias:** cada sistema operativo invitado necesita su propia licencia si es de pago |
| **Ahorro:** menos equipos implica menos coste, menos consumo eléctrico y menos espacio | **Hardware especial:** algunos dispositivos (tarjetas gráficas, dongles USB) son difíciles de usar desde una VM |
| **Entornos reproducibles:** todo el equipo de desarrollo puede trabajar con la misma VM | **Complejidad:** hay que aprender a configurar redes virtuales, discos y recursos |

#### 1.3. Conceptos: anfitrión (host), invitado (guest) e hipervisor

Para hablar de virtualización se usan siempre tres términos:

- **Anfitrión (host):** es el equipo físico y su sistema operativo, sobre el que se ejecutan las máquinas virtuales. Por ejemplo, tu portátil con Windows 11.
- **Invitado (guest):** es el sistema operativo que se ejecuta dentro de la máquina virtual. Por ejemplo, un Ubuntu Server instalado en VirtualBox.
- **Hipervisor o monitor de máquinas virtuales (VMM):** es el software que crea y ejecuta las máquinas virtuales, reparte los recursos del anfitrión entre ellas y las mantiene aisladas.

> El **hipervisor** es la capa que se sitúa entre el hardware y las máquinas virtuales. Cada vez que un invitado intenta usar el hardware, el hipervisor intercepta esa operación y la traduce a un acceso controlado sobre el hardware real.

!!! tip "Una forma sencilla de recordarlo"

    El anfitrión es la casa, el hipervisor es quien organiza las habitaciones y los invitados son quienes ocupan cada una. Cada invitado tiene su habitación cerrada con llave, pero todos comparten la misma casa.

---

### 2. Tipos de virtualización

La clasificación más habitual de los hipervisores depende de **dónde se instalan**: directamente sobre el hardware o encima de un sistema operativo.

```mermaid
flowchart LR
    subgraph T1[Tipo 1: bare metal]
        direction TB
        A1[VM] --- A2[VM] --- A3[VM]
        A4[Hipervisor]
        A5[Hardware]
        A1 & A2 & A3 --> A4 --> A5
    end
    subgraph T2[Tipo 2: alojado]
        direction TB
        B1[VM] --- B2[VM]
        B3[Hipervisor]
        B4[Sistema operativo anfitrión]
        B5[Hardware]
        B1 & B2 --> B3 --> B4 --> B5
    end
```

#### 2.1. Hipervisores tipo 1 (bare metal): VMware ESXi, Proxmox, Hyper-V

Un hipervisor de **tipo 1**, también llamado **nativo** o **bare metal** («metal desnudo»), se instala directamente sobre el hardware, sin un sistema operativo de propósito general por debajo. Él mismo hace de sistema operativo mínimo dedicado solo a ejecutar VM.

- **Ventajas:** mayor rendimiento, más estabilidad y más seguridad, porque hay menos capas entre las VM y el hardware.
- **Inconvenientes:** el equipo queda dedicado a virtualizar y normalmente se administra de forma remota, desde un navegador o desde otro equipo.
- **Uso típico:** servidores de empresa, centros de datos y proveedores de nube.

Ejemplos destacados:

| Hipervisor | Fabricante | Características |
|---|---|---|
| **VMware ESXi** | Broadcom (antes VMware) | Muy extendido en empresas; se gestiona desde un cliente web o con vCenter para administrar muchos servidores a la vez |
| **Proxmox VE** | Proxmox Server Solutions | Software libre basado en Debian; combina máquinas virtuales (KVM) y contenedores (LXC) y se administra desde una interfaz web |
| **Microsoft Hyper-V** | Microsoft | Incluido en Windows Server y en las ediciones Pro, Education y Enterprise de Windows; es de tipo 1 aunque se active desde Windows |
| **KVM** | Comunidad Linux | Módulo del propio núcleo Linux que lo convierte en hipervisor; es la base de Proxmox y de muchas nubes |
| **Xen / XCP-ng** | Comunidad Xen | Pionero de la paravirtualización; muy usado en nubes públicas |

!!! note "¿Por qué Hyper-V es de tipo 1?"

    Al activar Hyper-V, el hipervisor se carga primero, directamente sobre el hardware, y el propio Windows que estabas usando pasa a ejecutarse como una partición privilegiada encima de él. Por eso, aunque lo actives desde «Características de Windows», se considera un hipervisor de tipo 1.

#### 2.2. Hipervisores tipo 2 (alojados): VirtualBox, VMware Workstation

Un hipervisor de **tipo 2** o **alojado** (hosted) es una aplicación más que se instala sobre un sistema operativo anfitrión (Windows, Linux o macOS). Las VM se ejecutan como procesos de ese sistema.

- **Ventajas:** fácil de instalar y de usar, y el equipo sigue sirviendo para el trabajo diario.
- **Inconvenientes:** algo menos de rendimiento, porque el sistema operativo anfitrión también consume recursos y añade una capa más.
- **Uso típico:** puestos de desarrollo, aulas y pruebas personales.

| Hipervisor | Licencia | Anfitriones | Características |
|---|---|---|---|
| **Oracle VirtualBox** | Gratuito y de código abierto (GPL) | Windows, Linux, macOS | El más usado en formación; multiplataforma y con muchas opciones de red |
| **VMware Workstation Pro** | Gratuito desde 2024 | Windows, Linux | Muy buen rendimiento y soporte de gráficos 3D |
| **VMware Fusion** | Gratuito desde 2024 | macOS | Versión de VMware para Mac |
| **Parallels Desktop** | De pago | macOS | Muy integrado con macOS, especialmente en Mac con Apple Silicon |
| **UTM / QEMU** | Libre | macOS, Linux | Puede virtualizar y también emular otras arquitecturas |

En esta unidad trabajaremos con **VirtualBox** porque es gratuito, multiplataforma y suficiente para montar un laboratorio de desarrollo web.

#### 2.3. Virtualización completa, paravirtualización y contenedores (comparativa)

Además de por el tipo de hipervisor, la virtualización se puede clasificar según **cuánto sabe el invitado** de que está virtualizado y **qué se comparte** con el anfitrión:

- **Virtualización completa:** el hipervisor simula un hardware completo y el sistema invitado no necesita modificarse; no sabe que está en una VM. Con la ayuda de las extensiones del procesador (VT-x, AMD-V), su rendimiento es muy bueno. Es lo que hace VirtualBox por defecto.
- **Paravirtualización:** el sistema invitado sabe que está virtualizado y, en lugar de usar hardware simulado, se comunica directamente con el hipervisor mediante controladores especiales. Es más eficiente en red y en disco. Hoy se combina con la virtualización completa: por ejemplo, los controladores **VirtIO** de KVM o el adaptador de red *virtio-net* de VirtualBox son paravirtualizados.
- **Contenedores:** no hay hipervisor ni sistema operativo invitado. Todos los contenedores comparten el **núcleo del anfitrión** y cada uno solo incluye la aplicación y sus bibliotecas, aislados mediante funciones del núcleo (en Linux, *namespaces* y *cgroups*). Docker es el ejemplo más conocido y se estudia en el [Anexo 1](../../A1/index.md).

```mermaid
flowchart TB
    subgraph VM[Máquinas virtuales]
        direction TB
        V1[App A<br/>Bibliotecas<br/>SO invitado] --- V2[App B<br/>Bibliotecas<br/>SO invitado]
        VH[Hipervisor]
        VHW[Hardware]
        V1 & V2 --> VH --> VHW
    end
    subgraph CT[Contenedores]
        direction TB
        C1[App A<br/>Bibliotecas] --- C2[App B<br/>Bibliotecas]
        CE[Motor de contenedores]
        CK[SO anfitrión y su núcleo]
        CHW[Hardware]
        C1 & C2 --> CE --> CK --> CHW
    end
```

| Característica | Virtualización completa | Paravirtualización | Contenedores |
|---|---|---|---|
| **Sistema operativo** | Uno completo por VM, sin modificar | Uno completo por VM, con controladores adaptados | Comparten el núcleo del anfitrión |
| **Aislamiento** | Muy alto | Muy alto | Alto, pero menor que en una VM |
| **Arranque** | Minutos | Minutos | Segundos o menos |
| **Tamaño** | Varios GB | Varios GB | Desde pocos MB |
| **Rendimiento** | Bueno (muy bueno con VT-x/AMD-V) | Muy bueno en red y disco | Casi nativo |
| **Sistemas distintos** | Sí: Windows dentro de Linux, por ejemplo | Sí | No: un contenedor Linux necesita un núcleo Linux |
| **Ejemplos** | VirtualBox, VMware | Xen, KVM con VirtIO | Docker, Podman, LXC |

!!! tip "¿Máquina virtual o contenedor?"

    Usa una **máquina virtual** cuando necesites un sistema operativo completo y distinto del anfitrión, o practicar la administración del sistema (instalación, red, usuarios, servicios). Usa un **contenedor** cuando quieras empaquetar y desplegar una aplicación de forma ligera y repetible. En la práctica se combinan: es muy habitual ejecutar Docker dentro de una máquina virtual o de un servidor en la nube.

---

### 3. Requisitos de hardware

#### 3.1. Soporte de virtualización en la CPU (Intel VT-x, AMD-V) y activarlo en la UEFI

Los procesadores actuales incluyen instrucciones específicas que permiten al hipervisor ejecutar el código del invitado directamente en la CPU, de forma segura y rápida:

- **Intel VT-x** (Intel Virtualization Technology) en procesadores Intel.
- **AMD-V** (AMD Virtualization, también llamada **SVM**) en procesadores AMD.
- **Intel EPT** y **AMD RVI/NPT:** aceleran la traducción de direcciones de memoria del invitado.
- **Intel VT-d** y **AMD-Vi (IOMMU):** permiten asignar dispositivos físicos directamente a una VM; se usan sobre todo en servidores.

Sin estas extensiones, la mayoría de hipervisores actuales no pueden ejecutar sistemas de 64 bits. En muchos equipos vienen **desactivadas de fábrica**, así que lo primero es comprobarlo.

**Comprobar si la virtualización está activa**

En **Windows**, abre el Administrador de tareas (`Ctrl + Mayús + Esc`), ve a **Rendimiento > CPU** y busca la línea **Virtualización: Habilitado**. También puedes usar la terminal:

```powershell
systeminfo | findstr /i "virtualiz"
```

En **Linux**, el sistema muestra los indicadores `vmx` (Intel) o `svm` (AMD) si el procesador lo soporta:

```bash
lscpu | grep -i virtualiz
grep -Ec '(vmx|svm)' /proc/cpuinfo
```

Si el segundo comando devuelve `0`, la virtualización no está disponible o está desactivada en el firmware.

**Activarla en la UEFI**

1. Reinicia el equipo y entra en la configuración de la UEFI (normalmente pulsando `Supr`, `F2`, `F10` o `F12` al arrancar; depende del fabricante).
2. Busca la opción en menús como **Advanced**, **CPU Configuration**, **Chipset** o **Security**. Según el fabricante se llama:
   
    - **Intel Virtualization Technology**, **Intel VT-x** o **VMX** en equipos Intel.
    - **SVM Mode**, **AMD-V** o **AMD Virtualization** en equipos AMD.
    
3. Cambia su valor a **Enabled** (habilitado).
4. Guarda los cambios (normalmente con `F10`) y reinicia.

!!! warning "VirtualBox y Hyper-V en Windows"

    Si en Windows están activos **Hyper-V**, **WSL 2**, la **Plataforma de máquina virtual** o la **seguridad basada en virtualización (VBS)**, el procesador ya está ocupado por el hipervisor de Microsoft. VirtualBox seguirá funcionando, pero a través de Hyper-V y con menos rendimiento: lo verás porque aparece el icono de una **tortuga verde** en la barra de estado de la VM. Si notas mucha lentitud y no necesitas esas funciones, puedes desactivarlas en **Activar o desactivar las características de Windows**.

!!! note "Equipos Mac con Apple Silicon"

    Los Mac con procesador Apple (M1, M2, M3…) usan arquitectura **ARM**. En ellos solo se pueden virtualizar con buen rendimiento sistemas para ARM (por ejemplo, Ubuntu Server para ARM o Windows 11 para ARM). Las ISO de 64 bits para PC (x86-64) no arrancan, o lo hacen de forma muy lenta mediante emulación.

#### 3.2. Reparto de RAM, CPU y disco entre anfitrión e invitados

Los recursos del equipo físico se reparten entre el anfitrión y todas las VM que estén **encendidas a la vez**. Si se asignan demasiados recursos a los invitados, el anfitrión se vuelve lento y, con él, todas las VM.

**Memoria RAM**

- La RAM asignada a una VM se reserva mientras está encendida y el anfitrión deja de poder usarla.
- Deja siempre al anfitrión suficiente memoria para su propio sistema y sus programas (navegador, editor, etc.). Una buena regla es no asignar a las VM, en total, más de la **mitad** de la RAM física.
- Un servidor Linux sin entorno gráfico funciona con mucha menos memoria que un sistema de escritorio como Windows 11.

**Procesador (CPU)**

- A cada VM se le asignan **procesadores virtuales (vCPU)**, que se corresponden con hilos del procesador físico.
- No asignes nunca a una sola VM todos los núcleos del anfitrión. VirtualBox marca en rojo la zona de valores peligrosos en el control deslizante.
- Más vCPU no siempre es más rápido: si el anfitrión está saturado, la VM puede ir peor. Empieza con pocas y aumenta solo si hace falta.

**Disco**

- Cada VM se guarda en uno o varios **ficheros de disco virtual** dentro del disco del anfitrión.
- Es muy recomendable que el anfitrión tenga un **SSD**: las VM hacen muchas lecturas y escrituras pequeñas y en un disco mecánico van muy lentas.
- Ten en cuenta el espacio que ocupan las **instantáneas**, que crecen a medida que la VM cambia.

| Tipo de invitado | vCPU | RAM orientativa | Disco orientativo |
|---|---|---|---|
| Linux servidor sin entorno gráfico | 1-2 | 1-2 GB | 15-25 GB |
| Linux de escritorio | 2 | 4 GB | 25-30 GB |
| Windows 10/11 | 2-4 | 4-8 GB | 64 GB o más |

Estos valores son orientativos y dependen del uso: consulta siempre los requisitos oficiales del sistema que vayas a instalar.

```mermaid
flowchart LR
    R[RAM física del equipo] --> A[Anfitrión<br/>SO + programas]
    R --> V1[VM Ubuntu Server]
    R --> V2[VM Windows]
    R --> L[Margen libre<br/>para que nada se ralentice]
```

---

### 4. Instalación de VirtualBox

#### 4.1. Descarga e instalación

VirtualBox se descarga desde su web oficial, [virtualbox.org](https://www.virtualbox.org/wiki/Downloads). Allí hay un instalador para cada sistema anfitrión: Windows, macOS (Intel y Apple Silicon) y las principales distribuciones Linux.

**En Windows**

1. Descarga el instalador **Windows hosts** y ejecútalo como administrador.
2. Acepta las opciones por defecto. Durante la instalación, la red del equipo se desconecta unos segundos porque se instalan los adaptadores de red virtuales.
3. Si el instalador indica que faltan dependencias (por ejemplo, el paquete de *Microsoft Visual C++ Redistributable* o *Python* para las bibliotecas de programación), instálalas o continúa sin las bibliotecas de Python, que no son necesarias para el uso normal.

**En Linux (Debian, Ubuntu y derivadas)**

Puedes descargar el paquete `.deb` de la web oficial o instalar la versión de los repositorios de la distribución:

```bash
sudo apt update
sudo apt install virtualbox
```

Después añade tu usuario al grupo `vboxusers` para poder usar dispositivos USB en las VM, y cierra y vuelve a abrir la sesión:

```bash
sudo usermod -aG vboxusers $USER
```

!!! warning "Secure Boot en Linux"

    Si el anfitrión Linux tiene activado el **Secure Boot**, los módulos del núcleo de VirtualBox deben estar firmados. Durante la instalación es posible que se pida crear una contraseña y que, al reiniciar, aparezca una pantalla azul de **MOK** para registrar la clave. Si no se completa este paso, las VM no arrancarán.

Al terminar, abre **VirtualBox Manager** (el administrador de VirtualBox). Desde él se crean, configuran y arrancan todas las máquinas virtuales.

#### 4.2. Extension Pack y Guest Additions

Hay dos complementos de VirtualBox que conviene no confundir: uno se instala en el **anfitrión** y el otro dentro de cada **invitado**.

| Complemento | Dónde se instala | Para qué sirve |
|---|---|---|
| **Extension Pack** | En el anfitrión, una vez | Añade soporte para USB 2.0 y 3.0, escritorio remoto de la VM (VRDP), cifrado de discos y arranque por red con tarjetas Intel |
| **Guest Additions** | Dentro de cada VM | Controladores que mejoran la integración: ajuste automático de la resolución, puntero integrado, carpetas compartidas, portapapeles compartido y mejor rendimiento gráfico |

**Instalar el Extension Pack**

1. Descarga el **Extension Pack** de la misma página de descargas. Debe ser **exactamente de la misma versión** que tu VirtualBox (puedes verla en **Ayuda > Acerca de VirtualBox**).
2. En VirtualBox Manager, ve a **Archivo > Herramientas > Administrador de extensiones** (*Extension Pack Manager*) e instala el fichero descargado. También basta con hacer doble clic sobre él.

!!! note "Licencia del Extension Pack"

    VirtualBox es software libre, pero el Extension Pack tiene una licencia distinta (*PUEL*) que permite usarlo gratis para uso personal y educativo. En una empresa, su uso puede requerir una licencia comercial.

**Instalar las Guest Additions en un invitado Linux**

1. Con la VM encendida, ve al menú **Dispositivos > Insertar imagen de CD de las Guest Additions**.
2. Instala en el invitado las herramientas necesarias para compilar los módulos:

    ```bash
    sudo apt update
    sudo apt install -y build-essential dkms linux-headers-$(uname -r)
    ```

3. Monta el CD y ejecuta el instalador:

    ```bash
    sudo mount /dev/cdrom /mnt
    sudo /mnt/VBoxLinuxAdditions.run
    sudo reboot
    ```

En distribuciones como Ubuntu también existen paquetes en los repositorios (`virtualbox-guest-utils`), aunque pueden ir por detrás de la versión de VirtualBox instalada.

**Instalar las Guest Additions en un invitado Windows**

1. Ve a **Dispositivos > Insertar imagen de CD de las Guest Additions**.
2. Abre el explorador de archivos dentro de la VM, entra en la unidad de CD y ejecuta `VBoxWindowsAdditions.exe`.
3. Sigue el asistente con las opciones por defecto y reinicia la VM.

!!! tip "¿Están instaladas?"

    Si al cambiar el tamaño de la ventana de la VM la resolución se ajusta sola y el ratón entra y sale de la ventana sin tener que pulsar la **tecla anfitrión** (por defecto, `Ctrl` derecho en Windows y Linux, y `Cmd` izquierdo en macOS), las Guest Additions están funcionando.

---

### 5. Creación de una máquina virtual

Para crear una VM, pulsa **Nueva** en VirtualBox Manager. El asistente pide los datos básicos y después se pueden ajustar todos los detalles en **Configuración**.

```mermaid
flowchart TD
    A[Nueva] --> B[Nombre, carpeta,<br/>ISO y tipo de SO]
    B --> C[Memoria RAM y vCPU]
    C --> D[Disco virtual:<br/>tamaño y formato]
    D --> E[Resumen y Terminar]
    E --> F[Ajustar Configuración:<br/>red, pantalla, almacenamiento]
    F --> G[Iniciar e instalar el SO]
```

#### 5.1. Configurar memoria, procesadores y disco virtual

En el primer paso del asistente se indican:

- **Nombre:** un nombre descriptivo, por ejemplo `ubuntu-server-lamp`.
- **Carpeta:** dónde se guardarán los ficheros de la VM. Asegúrate de que el disco tiene espacio suficiente.
- **Imagen ISO:** el fichero de instalación del sistema operativo (se puede añadir más tarde).
- **Tipo y versión:** el sistema operativo invitado. VirtualBox lo detecta a menudo a partir de la ISO y elige valores recomendados.

!!! warning "Instalación desatendida"

    Si VirtualBox reconoce la ISO, propone una **instalación desatendida** (*Unattended installation*) que instala el sistema sin hacer preguntas. Es cómoda, pero en esta unidad conviene **desmarcarla** (opción *Omitir instalación desatendida*) para aprender a hacer la instalación paso a paso y elegir tú el usuario, el particionado y los servicios.

Después se configura el **hardware**:

- **Memoria base:** la RAM de la VM, en MB. Sigue las recomendaciones del apartado 3.2.
- **Procesadores:** número de vCPU.
- **Habilitar EFI:** arranca la VM con firmware UEFI en lugar de BIOS. Es necesario para Windows 11 y recomendable en sistemas modernos.

Y, por último, el **disco duro virtual**:

- **Crear un disco virtual ahora:** lo habitual en una VM nueva.
- **Usar un disco existente:** para aprovechar un disco ya creado o descargado.
- **No añadir disco:** útil, por ejemplo, para arrancar un sistema *live* desde la ISO.

Más tarde, en **Configuración**, se pueden ajustar otras opciones importantes:

- **Sistema > Placa base:** orden de arranque, EFI, chipset y TPM (Windows 11 necesita TPM 2.0).
- **Sistema > Procesador:** número de vCPU y opciones como *PAE/NX* o la virtualización anidada.
- **Pantalla:** memoria de vídeo y aceleración 3D.
- **Almacenamiento:** controladoras SATA, NVMe o IDE, discos y unidades ópticas con ISO.
- **Red:** hasta cuatro adaptadores de red desde la interfaz gráfica (se estudia en el apartado 6).

#### 5.2. Formatos de disco (VDI, VMDK, VHD), reserva dinámica o fija

Un disco virtual es un fichero del anfitrión que la VM ve como si fuera un disco físico. VirtualBox admite varios formatos:

| Formato | Origen | Cuándo usarlo |
|---|---|---|
| **VDI** (*VirtualBox Disk Image*) | Formato propio de VirtualBox | Opción por defecto; la mejor si solo vas a usar VirtualBox |
| **VMDK** (*Virtual Machine Disk*) | VMware | Para compartir discos con VMware o importar appliances; es el formato que se usa dentro de los OVA |
| **VHD** (*Virtual Hard Disk*) | Microsoft | Para intercambiar discos con Hyper-V o Windows (su versión moderna es VHDX) |

Además del formato, hay que elegir cómo se reserva el espacio en el disco del anfitrión:

- **Reserva dinámica** (*dynamically allocated*): el fichero empieza ocupando muy poco y crece a medida que el invitado guarda datos, hasta el tamaño máximo indicado. Ahorra espacio, pero el fichero **no se reduce solo** al borrar datos dentro de la VM.
- **Tamaño fijo** (*fixed size* o *pre-allocate full size*): el fichero ocupa desde el principio todo el tamaño indicado. Tarda más en crearse y ocupa más, pero ofrece un rendimiento algo mejor y estable, y evita quedarse sin espacio en el anfitrión de forma inesperada.

```mermaid
flowchart LR
    subgraph D[Reserva dinámica: disco de 50 GB]
        D1[Ocupa 4 GB recién instalado] --> D2[Ocupa 12 GB tras instalar programas] --> D3[Máximo: 50 GB]
    end
    subgraph F[Tamaño fijo: disco de 50 GB]
        F1[Ocupa 50 GB desde el primer momento]
    end
```

!!! tip "Recomendación para el aula"

    Para VM de prácticas, usa **VDI con reserva dinámica**: ocupa menos en el disco del anfitrión y es más fácil de mover o exportar. Si un disco se queda pequeño, se puede ampliar desde **Archivo > Herramientas > Administrador de medios virtuales**, aunque después habrá que ampliar también la partición dentro del invitado.

#### 5.3. Instalar un sistema operativo desde una ISO

Una **ISO** es un fichero que contiene la imagen completa de un disco de instalación. Descárgala siempre de la **web oficial** del sistema operativo (por ejemplo, [ubuntu.com/download/server](https://ubuntu.com/download/server)) y, si es posible, comprueba su suma de verificación (SHA256).

Pasos generales:

1. Selecciona la VM, ve a **Configuración > Almacenamiento** y, en la unidad óptica, elige **Seleccionar un archivo de disco** para cargar la ISO (si no lo hiciste en el asistente).
2. Comprueba en **Sistema** que el orden de arranque incluye la unidad óptica antes que el disco duro.
3. Pulsa **Iniciar**. La VM arrancará desde la ISO y aparecerá el instalador del sistema operativo.
4. Sigue el instalador como en un equipo físico: idioma, teclado, red, particionado del disco virtual, usuario y contraseña.
5. Al terminar, **expulsa la ISO** (normalmente el instalador lo pide o lo hace solo) y reinicia para arrancar desde el disco virtual.
6. Actualiza el sistema e instala las **Guest Additions** (apartado 4.2).

!!! note "El particionado no afecta a tu equipo"

    Cuando el instalador diga que va a **borrar el disco**, se refiere al disco **virtual**, que es un fichero vacío recién creado. Los datos de tu ordenador no corren ningún peligro.

El paso a paso completo de la instalación de Ubuntu Server y de Windows se trabaja en la [práctica 1](../practicas/SI-U08.-Practica001.md).

---

### 6. Configuración de red

Cada VM puede tener hasta cuatro adaptadores de red configurables desde la interfaz gráfica, y cada uno puede trabajar en un **modo de red** distinto. Elegir bien el modo es clave: decide si la VM tiene Internet, si el anfitrión puede conectarse a ella y si las VM se ven entre sí.

#### 6.1. NAT, red NAT, adaptador puente, red interna y solo anfitrión

**NAT** (*Network Address Translation*)

Es el modo por defecto. VirtualBox actúa como un pequeño router privado para cada VM: el invitado recibe una dirección privada (normalmente `10.0.2.15`) y sale a Internet usando la conexión del anfitrión.

- La VM tiene acceso a Internet sin configurar nada.
- Desde el anfitrión o desde la red local **no se puede acceder** directamente a la VM (salvo con redirección de puertos).
- Cada VM en modo NAT está en su propia red aislada, así que **las VM no se ven entre sí**, aunque todas tengan la misma IP.

**Red NAT** (*NAT Network*)

Es como el modo NAT, pero varias VM comparten la misma red privada (por ejemplo, `10.0.2.0/24`) y el mismo router virtual.

- Las VM **se ven entre sí** y tienen acceso a Internet.
- El anfitrión sigue sin acceso directo a ellas (de nuevo, salvo con redirección de puertos).
- La red se crea en **Archivo > Herramientas > Administrador de red > Redes NAT**.

**Adaptador puente** (*Bridged Adapter*)

La VM se conecta directamente a la red física a través de la tarjeta de red del anfitrión, como si fuera un equipo más enchufado al mismo switch o conectado a la misma wifi.

- La VM recibe una IP del router de la red local (por DHCP), en el mismo rango que el anfitrión.
- La ven el anfitrión, las demás VM en puente y **cualquier equipo de la red local**.
- Es útil para simular un servidor real, pero expone la VM a toda la red. En algunas redes (wifi de empresas o centros educativos) puede no funcionar si se limita el número de equipos por punto de acceso.

**Red interna** (*Internal Network*)

Crea una red privada **solo entre las VM** que usan el mismo nombre de red interna (por ejemplo, `intnet`).

- Las VM se ven entre sí.
- **No hay acceso a Internet ni al anfitrión.**
- No hay servidor DHCP por defecto, así que normalmente hay que asignar IP estáticas.
- Es ideal para simular redes aisladas o para practicar con un router o un cortafuegos virtual.

**Solo anfitrión** (*Host-only Adapter*)

Crea una red privada entre el anfitrión y las VM. VirtualBox añade al anfitrión una tarjeta de red virtual (por defecto con la IP `192.168.56.1`) y un servidor DHCP para esa red.

- El anfitrión y las VM se ven entre sí.
- **No hay acceso a Internet** por este adaptador.
- Es perfecto para el desarrollo web: el anfitrión accede a la VM por una IP fija (por ejemplo, `192.168.56.10`) para abrir la web o conectarse por SSH. Si además se necesita Internet en la VM, se combina con un segundo adaptador en NAT.

```mermaid
flowchart TB
    INT((Internet))
    LAN[Red local<br/>router 192.168.1.1]
    HOST[Anfitrión<br/>192.168.1.20<br/>vboxnet 192.168.56.1]
    INT --- LAN --- HOST
    HOST -. NAT .- VMA[VM A<br/>10.0.2.15]
    LAN -- Puente --- VMB[VM B<br/>192.168.1.30]
    HOST -- Solo anfitrión --- VMC[VM C<br/>192.168.56.10]
    VMD[VM D<br/>10.10.10.1] -- Red interna intnet --- VME[VM E<br/>10.10.10.2]
```

| Modo | VM → Internet | VM ↔ VM | Anfitrión → VM | Red local → VM |
|---|---|---|---|---|
| **NAT** | Sí | No | Solo con redirección de puertos | Solo con redirección de puertos |
| **Red NAT** | Sí | Sí | Solo con redirección de puertos | Solo con redirección de puertos |
| **Adaptador puente** | Sí | Sí | Sí | Sí |
| **Red interna** | No | Sí (misma red) | No | No |
| **Solo anfitrión** | No | Sí | Sí | No |

!!! tip "Combinación recomendada para desarrollo web"

    - **Adaptador 1 en NAT:** la VM tiene Internet para instalar paquetes y actualizaciones.
    - **Adaptador 2 en solo anfitrión:** desde tu equipo accedes a la VM por una IP fija, sin exponerla a la red del aula o de casa.

#### 6.2. Redirección de puertos

En los modos **NAT** y **red NAT**, la VM está detrás de un router virtual y no se puede acceder a ella desde fuera. La **redirección de puertos** (*port forwarding*) soluciona esto: VirtualBox escucha en un puerto del anfitrión y reenvía el tráfico a un puerto de la VM.

Por ejemplo, para acceder por SSH y por HTTP a una VM en NAT:

| Nombre | Protocolo | IP anfitrión | Puerto anfitrión | IP invitado | Puerto invitado |
|---|---|---|---|---|---|
| ssh | TCP | 127.0.0.1 | 2222 | (vacío) | 22 |
| web | TCP | 127.0.0.1 | 8080 | (vacío) | 80 |

Se configura en **Configuración > Red > Adaptador 1 > Avanzado > Reenvío de puertos**. Con las reglas anteriores:

- `ssh -p 2222 usuario@127.0.0.1` abre una sesión SSH en la VM.
- `http://localhost:8080` en el navegador del anfitrión muestra la web servida por Apache en la VM.

También se puede hacer desde la terminal con `VBoxManage`, la herramienta de línea de comandos de VirtualBox (con la VM apagada):

```bash
VBoxManage modifyvm "ubuntu-server-lamp" --natpf1 "ssh,tcp,127.0.0.1,2222,,22"
VBoxManage modifyvm "ubuntu-server-lamp" --natpf1 "web,tcp,127.0.0.1,8080,,80"
```

!!! warning "Puertos del anfitrión"

    En el anfitrión, usa puertos superiores a `1024` (como `2222` u `8080`) para no necesitar permisos de administrador ni chocar con servicios que ya estén en uso. Si dejas vacía la IP del anfitrión o pones `0.0.0.0`, cualquier equipo de tu red podrá acceder a ese puerto; con `127.0.0.1` solo podrás hacerlo tú.

#### 6.3. Comunicar varias máquinas virtuales entre sí

Para que dos o más VM se comuniquen, deben estar conectadas a **la misma red virtual**. Las opciones son:

- **Red NAT:** si además necesitan Internet y no hace falta acceder desde el anfitrión.
- **Solo anfitrión:** si el anfitrión también tiene que acceder a ellas.
- **Red interna:** si deben estar totalmente aisladas.
- **Adaptador puente:** si deben comportarse como equipos de la red local.

Un caso típico es separar el servidor web y el servidor de bases de datos en dos VM:

```mermaid
flowchart LR
    H[Anfitrión<br/>192.168.56.1] -- HTTP --> W[VM web<br/>Apache + PHP<br/>192.168.56.10]
    W -- MySQL 3306 --> B[VM bd<br/>MariaDB<br/>192.168.56.11]
```

En un invitado Ubuntu Server, la IP estática del segundo adaptador se configura con **Netplan**. Primero se comprueba el nombre de las interfaces con `ip a` (en VirtualBox suelen ser `enp0s3` para el adaptador 1 y `enp0s8` para el adaptador 2) y se crea un fichero como `/etc/netplan/60-solo-anfitrion.yaml`:

```yaml
network:
  version: 2
  ethernets:
    enp0s8:
      dhcp4: false
      addresses:
        - 192.168.56.10/24
```

Y se aplican los cambios:

```bash
sudo chmod 600 /etc/netplan/60-solo-anfitrion.yaml
sudo netplan apply
ip a show enp0s8
```

Para comprobar la conexión, desde una VM se hace `ping` a la IP de la otra:

```bash
ping -c 4 192.168.56.11
```

!!! warning "Si el ping no responde"

    - Comprueba que ambas VM usan el **mismo modo de red** y, en red interna o red NAT, el **mismo nombre de red**.
    - Revisa que las IP estén en la **misma subred** (por ejemplo, ambas en `192.168.56.0/24`).
    - En invitados Windows, el cortafuegos bloquea el `ping` (ICMP) por defecto en las redes públicas.
    - Si has **clonado** una VM, asegúrate de que no tienen la misma dirección MAC ni la misma IP estática.

La práctica de red entre dos VM se desarrolla en la [práctica 2](../practicas/SI-U08.-Practica002.md).

---

### 7. Gestión de máquinas virtuales

#### 7.1. Instantáneas (snapshots)

> Una **instantánea** (*snapshot*) guarda el estado completo de una VM en un momento dado: el contenido de sus discos, su configuración y, si está encendida, también su memoria. Permite volver a ese estado en cualquier momento.

Son muy útiles antes de hacer cambios arriesgados: actualizar el sistema, instalar un servicio nuevo o tocar la configuración de red.

Funcionamiento interno: al tomar una instantánea, VirtualBox **congela** el disco actual y empieza a guardar los cambios posteriores en un **disco diferencial**. Al restaurar, descarta esos cambios y vuelve al disco congelado.

```mermaid
flowchart LR
    S0[Estado actual] --> A[Snapshot 1<br/>Sistema recién instalado]
    A --> B[Snapshot 2<br/>LAMP instalado]
    B --> C[Estado actual<br/>probando cambios]
    A --> D[Rama alternativa<br/>tras restaurar Snapshot 1]
```

Se gestionan desde la vista **Instantáneas** de cada VM en VirtualBox Manager (botón con el icono de lista junto al nombre de la VM), o con `VBoxManage`:

```bash
VBoxManage snapshot "ubuntu-server-lamp" take "lamp-instalado" --description "Apache, MariaDB y PHP funcionando"
VBoxManage snapshot "ubuntu-server-lamp" list
VBoxManage snapshot "ubuntu-server-lamp" restore "lamp-instalado"
VBoxManage snapshot "ubuntu-server-lamp" delete "lamp-instalado"
```

Para restaurar una instantánea la VM debe estar **apagada** o con el estado guardado.

!!! warning "Una instantánea no es una copia de seguridad"

    Las instantáneas dependen del disco original: si ese fichero se daña o se borra, se pierden también todas las instantáneas. Además, cuantas más se acumulan, más espacio ocupan y más se resiente el rendimiento. Úsalas como **punto de retorno temporal** y haz las copias de seguridad reales con la exportación (apartado 7.3) o copiando los datos importantes fuera de la VM.

#### 7.2. Clonación

**Clonar** una VM crea una nueva máquina a partir de otra. Es la forma rápida de tener varias VM iguales sin repetir la instalación. Se hace con clic derecho sobre la VM, **Clonar**, y hay dos tipos:

- **Clon completo:** copia todos los discos. La nueva VM es totalmente independiente de la original, pero ocupa el mismo espacio.
- **Clon enlazado:** la nueva VM usa los discos de la original como base (a partir de una instantánea) y solo guarda sus propios cambios. Se crea al instante y ocupa muy poco, pero **depende de la original**: si se borra la original, el clon deja de funcionar.

| Clon completo | Clon enlazado |
|---|---|
| Independiente | Depende de la VM original |
| Ocupa lo mismo que la original | Ocupa muy poco al principio |
| Tarda en crearse | Se crea en segundos |
| Recomendado para copias duraderas | Recomendado para pruebas rápidas en el mismo equipo |

Durante la clonación hay que fijarse en la **política de direcciones MAC**. Lo correcto, en general, es **generar nuevas direcciones MAC para todos los adaptadores**: si dos VM tienen la misma MAC en la misma red, habrá conflictos.

!!! tip "Después de clonar un Linux"

    Aunque la MAC cambie, el clon conserva el mismo **nombre de equipo**, las mismas **IP estáticas** y el mismo identificador de máquina (`/etc/machine-id`). Cambia el nombre con `sudo hostnamectl set-hostname nuevo-nombre` y revisa la configuración de Netplan para que no haya dos equipos con la misma IP. Si los dos clones obtienen la misma IP por DHCP, regenera el identificador:

    ```bash
    sudo rm /etc/machine-id
    sudo systemd-machine-id-setup
    sudo reboot
    ```

#### 7.3. Exportar e importar (OVA/OVF)

Para llevar una VM a otro equipo, entregarla a un compañero o guardarla como copia de seguridad, se exporta en el formato estándar **OVF** (*Open Virtualization Format*):

- **OVF:** un conjunto de ficheros: un `.ovf` (XML con la descripción del hardware), los discos (normalmente en `.vmdk`) y un fichero `.mf` con sumas de verificación.
- **OVA** (*Open Virtualization Archive*): los mismos ficheros empaquetados en **un único archivo** `.ova`. Es el formato más cómodo para compartir.

Al ser un estándar, una VM exportada desde VirtualBox se puede importar, en la mayoría de casos, en VMware y en otros hipervisores (a veces con pequeños ajustes).

**Exportar:** apaga la VM y ve a **Archivo > Exportar servicio virtualizado**. Elige la VM, el formato (*Open Virtualization Format 1.0* o *2.0*), el fichero de destino y la política de MAC. Desde la terminal:

```bash
VBoxManage export "ubuntu-server-lamp" -o ubuntu-server-lamp.ova
```

**Importar:** ve a **Archivo > Importar servicio virtualizado**, selecciona el `.ova` y revisa la configuración propuesta (nombre, RAM, CPU, carpeta de destino y política de MAC) antes de pulsar **Terminar**. Desde la terminal:

```bash
VBoxManage import ubuntu-server-lamp.ova
```

!!! note "Appliances ya preparados"

    Muchos proyectos distribuyen sus programas como **appliance**: una VM ya instalada y configurada en formato OVA. Basta con importarla para tener funcionando, por ejemplo, un servidor web o una aplicación de pruebas de seguridad. Descárgalos solo de fuentes oficiales.

#### 7.4. Carpetas compartidas y portapapeles

Requieren tener instaladas las **Guest Additions** en el invitado.

**Portapapeles compartido y arrastrar y soltar**

En **Configuración > General > Avanzado** se activan:

- **Compartir portapapeles:** para copiar y pegar texto entre anfitrión e invitado. Puede ser *Anfitrión a invitado*, *Invitado a anfitrión* o *Bidireccional*.
- **Arrastrar y soltar:** para arrastrar ficheros entre la ventana de la VM y el escritorio del anfitrión (funciona mejor en invitados con entorno gráfico).

**Carpetas compartidas**

Permiten que una carpeta del anfitrión sea accesible desde el invitado. Es muy práctico para editar el código con el editor del anfitrión y servirlo desde la VM.

1. Ve a **Configuración > Carpetas compartidas** y añade una nueva.
2. Indica la **ruta de la carpeta** en el anfitrión, un **nombre** (por ejemplo, `proyectos`) y marca:
   
    - **Automontar:** para que se monte sola al arrancar.
    - **Punto de montaje:** opcional; por ejemplo, `/home/usuario/proyectos` en Linux o una letra de unidad en Windows.
    - **Hacer permanente:** para que no se pierda al apagar la VM.
    
3. En un invitado **Linux**, la carpeta se monta por defecto en `/media/sf_proyectos` y solo pueden usarla los miembros del grupo `vboxsf`:

    ```bash
    sudo usermod -aG vboxsf $USER
    # Cierra la sesión y vuelve a entrar
    ls /media/sf_proyectos
    ```

    También se puede montar a mano en cualquier ruta:

    ```bash
    sudo mkdir -p /var/www/proyectos
    sudo mount -t vboxsf proyectos /var/www/proyectos
    ```

4. En un invitado **Windows**, la carpeta aparece como unidad de red en el explorador (`\\VBOXSVR\proyectos`).

!!! warning "Seguridad de las carpetas compartidas"

    Todo lo que haya en una carpeta compartida es accesible desde la VM. No compartas carpetas con información personal y comparte solo lo imprescindible, sobre todo si la VM ejecuta software que no conoces.

---

### 8. Virtualización en el desarrollo web

#### 8.1. Montar un servidor de pruebas (LAMP/LEMP) en una VM

Las aplicaciones web se suelen desplegar en servidores Linux. Montar en una VM un servidor igual que el de producción te permite probar tu aplicación en un entorno realista y aprender a administrarlo.

Las pilas más conocidas son:

- **LAMP:** **L**inux + **A**pache + **M**ySQL o MariaDB + **P**HP.
- **LEMP:** **L**inux + **N**ginx (se pronuncia *engine-x*, de ahí la «E») + **M**ySQL o MariaDB + **P**HP (a través de PHP-FPM).

```mermaid
flowchart LR
    N[Navegador del anfitrión] -- HTTP --> WS[Servidor web<br/>Apache o Nginx]
    WS -- ficheros .php --> PHP[PHP<br/>mod_php o PHP-FPM]
    PHP -- consultas SQL --> DB[(MariaDB / MySQL)]
    WS -- ficheros estáticos --> F[/var/www/html/]
```

**Instalar LAMP en Ubuntu Server**

```bash
sudo apt update
sudo apt install -y apache2 mariadb-server php libapache2-mod-php php-mysql
sudo systemctl enable --now apache2 mariadb
sudo mysql_secure_installation
```

Comprueba que PHP funciona creando un fichero de prueba:

```bash
echo "<?php phpinfo();" | sudo tee /var/www/html/info.php
```

Abre en el navegador del anfitrión `http://192.168.56.10/info.php` (si usas un adaptador solo anfitrión) o `http://localhost:8080/info.php` (si usas NAT con redirección de puertos). Cuando lo compruebes, **borra el fichero**, porque muestra información sensible del servidor:

```bash
sudo rm /var/www/html/info.php
```

**Instalar LEMP en Ubuntu Server**

```bash
sudo apt update
sudo apt install -y nginx mariadb-server php-fpm php-mysql
sudo systemctl enable --now nginx mariadb
```

En LEMP, Nginx no ejecuta PHP por sí mismo: hay que indicarle en la configuración del sitio (`/etc/nginx/sites-available/default`) que envíe los ficheros `.php` a PHP-FPM, descomentando el bloque `location ~ \.php$` y ajustando la ruta del *socket* a la versión de PHP instalada. Después se comprueba la sintaxis y se recarga:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

!!! tip "Haz una instantánea"

    Cuando tengas el servidor funcionando, toma una instantánea (por ejemplo, `lamp-limpio`). Si más adelante rompes la configuración, podrás volver a un servidor que funciona en segundos.

#### 8.2. Acceso por SSH desde el anfitrión

En un servidor real no hay pantalla: se administra a distancia mediante **SSH** (*Secure Shell*). Trabajar así con tu VM es la mejor preparación, y además es más cómodo que la ventana de VirtualBox: puedes copiar y pegar, usar tu terminal habitual y abrir varias sesiones.

1. Instala y activa el servidor SSH en la VM (Ubuntu Server ofrece instalarlo durante la instalación):

    ```bash
    sudo apt install -y openssh-server
    sudo systemctl enable --now ssh
    ```

2. Conéctate desde la terminal del anfitrión (en Windows, PowerShell ya incluye el cliente `ssh`):

    ```bash
    # Con adaptador solo anfitrión
    ssh usuario@192.168.56.10

    # Con NAT y redirección del puerto 2222 al 22
    ssh -p 2222 usuario@127.0.0.1
    ```

3. Para no escribir la contraseña cada vez, crea un par de **claves SSH** en el anfitrión y copia la clave pública a la VM:

    ```bash
    ssh-keygen -t ed25519
    ssh-copy-id usuario@192.168.56.10
    ```

    En Windows, donde no existe `ssh-copy-id`, se puede copiar la clave con PowerShell:

    ```powershell
    type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh usuario@192.168.56.10 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
    ```

4. Para copiar ficheros entre el anfitrión y la VM se usa `scp`:

    ```bash
    scp -r ./mi-web usuario@192.168.56.10:/home/usuario/
    ```

!!! tip "Editar el código de la VM desde tu editor"

    La extensión **Remote - SSH** de Visual Studio Code permite abrir carpetas de la VM y editar los ficheros como si estuvieran en tu equipo, usando la terminal integrada sobre la propia VM. El uso avanzado de SSH (fichero `~/.ssh/config`, seguridad del servidor) se estudia en la UD07.

#### 8.3. Introducción a Vagrant (opcional)

Crear y configurar una VM a mano lleva tiempo y cada persona puede acabar con un entorno ligeramente distinto. **Vagrant**, de HashiCorp, automatiza este proceso: describe la VM en un fichero de texto llamado `Vagrantfile` y la crea con un solo comando, usando VirtualBox (u otro hipervisor) por debajo.

> **Vagrant** es una herramienta para crear entornos de desarrollo virtualizados **reproducibles**: cualquier persona del equipo obtiene exactamente la misma VM a partir del mismo `Vagrantfile`.

Conceptos básicos:

- **Box:** una imagen base de VM ya preparada (por ejemplo, `bento/ubuntu-24.04`), que se descarga del catálogo público de Vagrant.
- **Vagrantfile:** fichero, escrito en Ruby, que describe la VM: box, red, recursos, carpetas compartidas y aprovisionamiento.
- **Provider:** el hipervisor que ejecuta la VM (VirtualBox por defecto).
- **Provisioning (aprovisionamiento):** instrucciones que se ejecutan al crear la VM para instalar y configurar software automáticamente.

Ejemplo de `Vagrantfile` que crea un servidor LAMP:

```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "bento/ubuntu-24.04"
  config.vm.hostname = "lamp"
  config.vm.network "private_network", ip: "192.168.56.20"
  config.vm.network "forwarded_port", guest: 80, host: 8080
  config.vm.synced_folder "./www", "/var/www/html"

  config.vm.provider "virtualbox" do |vb|
    vb.name = "vagrant-lamp"
    vb.memory = 1024
    vb.cpus = 1
  end

  config.vm.provision "shell", inline: <<-SHELL
    apt-get update
    apt-get install -y apache2 mariadb-server php libapache2-mod-php php-mysql
  SHELL
end
```

Comandos principales:

| Comando | Función |
|---|---|
| `vagrant init bento/ubuntu-24.04` | Crea un `Vagrantfile` básico en la carpeta actual |
| `vagrant up` | Descarga la box si hace falta, crea la VM y la aprovisiona |
| `vagrant ssh` | Abre una sesión SSH en la VM sin configurar nada |
| `vagrant halt` | Apaga la VM |
| `vagrant reload --provision` | Reinicia la VM aplicando los cambios del `Vagrantfile` |
| `vagrant status` | Muestra el estado de la VM |
| `vagrant destroy` | Borra la VM (el `Vagrantfile` se conserva) |

```mermaid
flowchart LR
    V[Vagrantfile<br/>en el repositorio] -- vagrant up --> B[Descarga la box]
    B --> C[Crea la VM<br/>en VirtualBox]
    C --> P[Aprovisiona:<br/>instala Apache, PHP...]
    P --> L[Servidor listo<br/>vagrant ssh]
```

!!! note "Vagrant frente a Docker"

    Vagrant crea **máquinas virtuales completas** y es útil cuando necesitas un sistema operativo entero (por ejemplo, para practicar la administración del servidor). Para empaquetar y desplegar solo la aplicación, hoy es más habitual usar **contenedores** con Docker y Docker Compose ([Anexo 1](../../A1/index.md)).

---

### 9. Prácticas

Las prácticas de esta unidad ponen en juego todo lo anterior:

1. [Práctica 1: Instalar Ubuntu Server y Windows en VirtualBox](../practicas/SI-U08.-Practica001.md). Creación de dos VM, instalación de los sistemas operativos desde ISO y de las Guest Additions.
2. [Práctica 2: Red entre dos máquinas virtuales](../practicas/SI-U08.-Practica002.md). Configuración de una red solo anfitrión con IP estáticas, comprobación de la conectividad y acceso por SSH y HTTP.
3. [Práctica 3: Snapshots y recuperación ante un fallo](../practicas/SI-U08.-Practica003.md). Uso de instantáneas para proteger un servidor LAMP, provocar un fallo y recuperarlo.

---

### 10. Resumen final

- La virtualización permite ejecutar varios sistemas operativos aislados en un mismo equipo físico; el **hipervisor** reparte los recursos del **anfitrión** entre los **invitados**.
- Los hipervisores de **tipo 1** (ESXi, Proxmox, Hyper-V) se instalan sobre el hardware y se usan en servidores; los de **tipo 2** (VirtualBox, VMware Workstation) se instalan sobre un sistema operativo y se usan en puestos de trabajo. Los **contenedores** comparten el núcleo del anfitrión y son mucho más ligeros, pero no virtualizan un sistema completo.
- Para virtualizar hay que tener activas en la UEFI las extensiones **Intel VT-x** o **AMD-V** y repartir con cuidado la RAM, las vCPU y el disco, dejando siempre margen al anfitrión.
- En VirtualBox, una VM se define por su hardware virtual y sus discos (VDI, VMDK, VHD, dinámicos o fijos), y su conectividad depende del **modo de red**: NAT, red NAT, puente, red interna o solo anfitrión.
- Las **instantáneas**, los **clones** y la exportación **OVA** facilitan probar, replicar y compartir VM, y un servidor LAMP o LEMP en una VM, administrado por **SSH** o creado con **Vagrant**, es un entorno de pruebas realista para el desarrollo web.

---

### 11. Referencias

- [Manual de usuario de Oracle VirtualBox](https://www.virtualbox.org/manual/)
- [Descargas de VirtualBox](https://www.virtualbox.org/wiki/Downloads)
- [Documentación de Microsoft sobre Hyper-V (en español)](https://learn.microsoft.com/es-es/windows-server/virtualization/hyper-v/hyper-v-overview)
- [Documentación de Proxmox VE](https://pve.proxmox.com/pve-docs/)
- [Documentación de Netplan](https://netplan.readthedocs.io/)
- [Documentación oficial de Ubuntu Server](https://ubuntu.com/server/docs)
- [Documentación de Vagrant](https://developer.hashicorp.com/vagrant/docs)

**Fecha de actualización:** 30/11/2026
