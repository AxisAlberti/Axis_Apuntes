---
title: "UD 08 - P1: Instalar Ubuntu Server y Windows en VirtualBox"
description: "Práctica guiada para crear dos máquinas virtuales e instalar Ubuntu Server y Windows desde una ISO"
summary: "Creación de máquinas virtuales, instalación de sistemas operativos y de las Guest Additions"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-11-30
icon: "material/file-document-edit"
permalink: /si/u08/p1
categories:
    - "SIS"
tags:
    - "practica"
    - "virtualbox"
    - "ubuntu server"
    - "windows"
---

## Objetivo

Crear en VirtualBox dos máquinas virtuales, una con **Ubuntu Server** y otra con **Windows**, instalando cada sistema operativo desde su imagen ISO y dejando ambas listas para trabajar con las **Guest Additions**.

## Qué vas a practicar

- Comprobar que la virtualización está activa en el procesador.
- Crear máquinas virtuales ajustando memoria, procesadores y disco.
- Instalar un sistema operativo desde una ISO, sin instalación desatendida.
- Instalar las Guest Additions en Linux y en Windows.

## Requisitos

- Equipo con al menos 8 GB de RAM (recomendable 16 GB) y unos 100 GB libres en disco, preferiblemente SSD.
- VirtualBox y su Extension Pack instalados (misma versión).
- ISO de **Ubuntu Server LTS**, descargada de [ubuntu.com/download/server](https://ubuntu.com/download/server).
- ISO de **Windows 10 u 11**, descargada de la [web oficial de Microsoft](https://www.microsoft.com/es-es/software-download). Puedes instalarla sin clave de producto para esta práctica.

## 1. Comprobar la virtualización

1. Comprueba en tu equipo que la virtualización está habilitada (Administrador de tareas en Windows o `lscpu` en Linux).
2. Si no lo está, actívala en la UEFI (**Intel VT-x** o **AMD-V**) y vuelve a comprobarlo.

**Entrega:** captura donde se vea que la virtualización está habilitada.

## 2. Crear la máquina virtual de Ubuntu Server

1. En VirtualBox Manager, pulsa **Nueva** y configura:
   
    - **Nombre:** `ubuntu-server-tunombre`.
    - **Imagen ISO:** la ISO de Ubuntu Server.
    - Marca **Omitir instalación desatendida**.
    - **Memoria:** 2048 MB.
    - **Procesadores:** 2.
    - **Disco:** VDI de 25 GB con reserva dinámica.
    
2. Antes de arrancar, revisa en **Configuración > Red** que el **adaptador 1** está en **NAT**.

**Entrega:** captura del resumen de la configuración de la VM.

## 3. Instalar Ubuntu Server

1. Inicia la VM. En el menú de arranque, elige **Try or Install Ubuntu Server**.
2. Selecciona el idioma **Español** y la distribución de teclado **Spanish**.
3. Elige la instalación estándar de **Ubuntu Server**.
4. Deja la red con la configuración automática (DHCP) que ofrece el instalador.
5. En el almacenamiento, usa **todo el disco** con la configuración por defecto (recuerda que es el disco virtual).
6. Crea tu usuario: nombre, nombre del servidor (`ubuntu-server-tunombre`), usuario y contraseña.
7. Cuando aparezca la opción, marca **Install OpenSSH server**. No instales ningún paquete adicional (*snaps*).
8. Al terminar, pulsa **Reboot Now**. Si se pide, pulsa `Intro` para que se expulse la ISO.
9. Inicia sesión y actualiza el sistema:

    ```bash
    sudo apt update && sudo apt upgrade -y
    ```

**Entrega:** captura con la salida de los comandos `hostnamectl` e `ip a`.

## 4. Instalar las Guest Additions en Ubuntu Server

1. Instala las herramientas de compilación:

    ```bash
    sudo apt install -y build-essential dkms linux-headers-$(uname -r)
    ```

2. Ve a **Dispositivos > Insertar imagen de CD de las Guest Additions** y ejecuta:

    ```bash
    sudo mount /dev/cdrom /mnt
    sudo /mnt/VBoxLinuxAdditions.run
    sudo reboot
    ```

3. Comprueba que el módulo está cargado:

    ```bash
    lsmod | grep vbox
    ```

**Entrega:** captura de la salida de `lsmod | grep vbox`.

## 5. Crear la máquina virtual de Windows

1. Pulsa **Nueva** y configura:
   
    - **Nombre:** `windows-tunombre`.
    - **Imagen ISO:** la ISO de Windows.
    - Marca **Omitir instalación desatendida**.
    - **Memoria:** 4096 MB.
    - **Procesadores:** 2.
    - **Habilitar EFI:** marcado.
    - **Disco:** VDI de 64 GB con reserva dinámica.
    
2. Si instalas **Windows 11**, comprueba en **Configuración > Sistema** que el **TPM** está en la versión **2.0** y que el **arranque seguro** (*Secure Boot*) está activado.

## 6. Instalar Windows

1. Inicia la VM y pulsa una tecla cuando aparezca el mensaje *Press any key to boot from CD or DVD*.
2. Elige idioma, formato de hora y teclado en español.
3. Pulsa **Instalar ahora** y, cuando se pida la clave, elige **No tengo clave de producto**.
4. Selecciona la edición (por ejemplo, **Windows 11 Pro**) y acepta la licencia.
5. Elige la instalación **Personalizada** y selecciona el disco virtual sin asignar.
6. Completa la configuración inicial: región, teclado, nombre del equipo (`windows-tunombre`) y cuenta de usuario.
7. Desactiva las opciones de privacidad que no sean necesarias.

**Entrega:** captura del escritorio de Windows con la ventana **Configuración > Sistema > Información** abierta.

## 7. Instalar las Guest Additions en Windows

1. Ve a **Dispositivos > Insertar imagen de CD de las Guest Additions**.
2. En el explorador de archivos de la VM, abre la unidad de CD y ejecuta `VBoxWindowsAdditions.exe`.
3. Acepta las opciones por defecto y reinicia.
4. Cambia el tamaño de la ventana de la VM y comprueba que la resolución se ajusta sola.
5. Activa en **Configuración > General > Avanzado** el **portapapeles compartido bidireccional** y comprueba que puedes copiar texto del anfitrión a la VM.

**Entrega:** captura de la VM de Windows a pantalla completa con el **Administrador de dispositivos** abierto, donde se vea el adaptador de pantalla de VirtualBox.

## Preguntas

1. ¿Qué diferencia hay entre el **anfitrión** y el **invitado** en esta práctica?
2. ¿Por qué has necesitado mucha más RAM y disco para Windows que para Ubuntu Server?
3. ¿Cuánto ocupa ahora el fichero `.vdi` de cada VM en tu disco? ¿Por qué no ocupa el tamaño máximo que indicaste?
4. ¿Qué mejoras has notado al instalar las Guest Additions?

**Fecha de actualización:** 30/11/2026
