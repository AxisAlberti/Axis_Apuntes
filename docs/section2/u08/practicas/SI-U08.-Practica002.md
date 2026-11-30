---
title: "UD 08 - P2: Red entre dos máquinas virtuales"
description: "Práctica guiada para conectar dos máquinas virtuales en una red solo anfitrión con IP estáticas"
summary: "Configuración de adaptadores de red, IP estáticas con Netplan, conectividad, SSH y servidor web de prueba"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-11-30
icon: "material/file-document-edit"
permalink: /si/u08/p2
categories:
    - "SIS"
tags:
    - "practica"
    - "virtualbox"
    - "redes"
    - "ssh"
---

## Objetivo

Conectar dos máquinas virtuales Ubuntu Server entre sí y con el anfitrión mediante una red **solo anfitrión** con IP estáticas, manteniendo el acceso a Internet por **NAT**, y comprobar la comunicación con `ping`, SSH y un servidor web.

## Qué vas a practicar

- Configurar dos adaptadores de red en una VM (NAT y solo anfitrión).
- Clonar una VM generando nuevas direcciones MAC.
- Asignar IP estáticas con Netplan.
- Comprobar la conectividad entre VM y desde el anfitrión.
- Acceder por SSH y por HTTP desde el anfitrión.

## Requisitos

- La VM de Ubuntu Server de la [práctica 1](SI-U08.-Practica001.md), apagada.
- Terminal en el anfitrión con cliente `ssh` (PowerShell en Windows o la terminal en Linux y macOS).

## Esquema de la red

```mermaid
flowchart LR
    INT((Internet)) --- NAT[NAT de VirtualBox]
    NAT --- W[web<br/>enp0s3: NAT<br/>enp0s8: 192.168.56.10]
    NAT --- B[bd<br/>enp0s3: NAT<br/>enp0s8: 192.168.56.11]
    H[Anfitrión<br/>192.168.56.1] --- SA{{Red solo anfitrión<br/>192.168.56.0/24}}
    SA --- W
    SA --- B
```

## 1. Revisar la red solo anfitrión

1. En VirtualBox Manager, ve a **Archivo > Herramientas > Administrador de red** y abre la pestaña **Redes solo anfitrión**.
2. Comprueba que existe una red (normalmente `vboxnet0` o *VirtualBox Host-Only Ethernet Adapter*) con la IP `192.168.56.1/24`. Si no existe, créala.
3. Anota el rango del servidor DHCP de esa red. Las IP estáticas que vas a usar no deben coincidir con él; si coinciden, desactiva el servidor DHCP de esta red.

**Entrega:** captura de la configuración de la red solo anfitrión.

## 2. Preparar la primera VM

1. Renombra la VM de la práctica 1 como `web` (o clónala para no modificarla).
2. En **Configuración > Red**:
   
    - **Adaptador 1:** NAT.
    - **Adaptador 2:** habilítalo y elige **Adaptador solo anfitrión**, con la red del paso anterior.
    
3. Antes de seguir, toma una **instantánea** llamada `antes-de-la-red`.

## 3. Clonar la segunda VM

1. Haz clic derecho sobre `web` y elige **Clonar**.
2. Nombre: `bd`. **Política de direcciones MAC:** *Generar nuevas direcciones MAC para todos los adaptadores de red*.
3. Tipo de clon: **Clon completo**.
4. Arranca `bd` y cambia el nombre del equipo:

    ```bash
    sudo hostnamectl set-hostname bd
    ```

5. Regenera el identificador de máquina para que el DHCP de NAT no le dé la misma configuración que a `web`:

    ```bash
    sudo rm /etc/machine-id
    sudo systemd-machine-id-setup
    sudo reboot
    ```

**Entrega:** captura con las direcciones MAC de los adaptadores de ambas VM, donde se vea que son distintas.

## 4. Asignar IP estáticas con Netplan

1. En cada VM, identifica el nombre del segundo adaptador:

    ```bash
    ip a
    ```

2. En `web`, crea el fichero `/etc/netplan/60-solo-anfitrion.yaml`:

    ```yaml
    network:
      version: 2
      ethernets:
        enp0s8:
          dhcp4: false
          addresses:
            - 192.168.56.10/24
    ```

3. Aplica la configuración:

    ```bash
    sudo chmod 600 /etc/netplan/60-solo-anfitrion.yaml
    sudo netplan apply
    ip a show enp0s8
    ```

4. Repite los pasos en `bd` con la IP `192.168.56.11/24`.

**Entrega:** captura de `ip a show enp0s8` en cada VM.

## 5. Comprobar la conectividad

1. Desde `web`, haz `ping` a `bd` y a Internet:

    ```bash
    ping -c 4 192.168.56.11
    ping -c 4 ubuntu.com
    ```

2. Desde `bd`, haz `ping` a `web`.
3. Desde el **anfitrión**, haz `ping` a las dos VM.
4. Para poder usar nombres en lugar de IP, añade en el fichero `/etc/hosts` de cada VM:

    ```text
    192.168.56.10  web
    192.168.56.11  bd
    ```

    Comprueba que funciona con `ping -c 2 bd` desde `web`.

**Entrega:** capturas de los `ping` entre VM, desde el anfitrión y hacia Internet.

## 6. Acceso por SSH desde el anfitrión

1. Desde la terminal del anfitrión, conéctate a cada VM:

    ```bash
    ssh usuario@192.168.56.10
    ssh usuario@192.168.56.11
    ```

2. Crea un par de claves en el anfitrión (si no tienes ya uno) y cópialo a `web`, para entrar sin contraseña:

    ```bash
    ssh-keygen -t ed25519
    ssh-copy-id usuario@192.168.56.10
    ```

3. Desde `web`, conéctate por SSH a `bd` usando su nombre: `ssh usuario@bd`.

**Entrega:** captura de una sesión SSH abierta desde el anfitrión en `web` sin pedir contraseña.

## 7. Servidor web de prueba

1. En `web`, instala Apache y crea una página:

    ```bash
    sudo apt install -y apache2
    echo "<h1>Servidor web de tunombre</h1>" | sudo tee /var/www/html/index.html
    ```

2. Abre en el navegador del anfitrión `http://192.168.56.10`.
3. Desde `bd`, comprueba que también accedes a la web:

    ```bash
    curl http://web
    ```

**Entrega:** captura del navegador del anfitrión mostrando la página.

## 8. Ampliación: redirección de puertos

1. Apaga `bd` y cambia su **adaptador 2** a **No conectado**, de forma que solo tenga NAT.
2. Añade en el adaptador 1 una regla de **reenvío de puertos**: TCP, IP anfitrión `127.0.0.1`, puerto anfitrión `2222`, puerto invitado `22`.
3. Arranca `bd` y conéctate desde el anfitrión con `ssh -p 2222 usuario@127.0.0.1`.

**Entrega:** captura de la regla de reenvío y de la sesión SSH.

## Preguntas

1. ¿Por qué cada VM necesita dos adaptadores en esta práctica? ¿Qué aporta cada uno?
2. ¿Qué habría pasado si hubieras clonado `bd` sin generar nuevas direcciones MAC?
3. Si cambias los dos adaptadores 2 a **Red interna**, ¿podrían seguir comunicándose las VM? ¿Y el anfitrión con ellas?
4. ¿En qué situación usarías el **adaptador puente** en lugar de la red solo anfitrión? ¿Qué riesgo tiene?

**Fecha de actualización:** 30/11/2026
