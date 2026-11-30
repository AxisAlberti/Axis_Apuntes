---
title: "UD 08 - P3: Snapshots y recuperación ante un fallo"
description: "Práctica guiada para proteger un servidor LAMP con instantáneas, provocar fallos y recuperarlo"
summary: "Instantáneas, restauración, ramas de instantáneas y exportación OVA como copia de seguridad"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-11-30
icon: "material/file-document-edit"
permalink: /si/u08/p3
categories:
    - "SIS"
tags:
    - "practica"
    - "virtualbox"
    - "snapshots"
    - "lamp"
---

## Objetivo

Usar las **instantáneas** de VirtualBox para proteger un servidor LAMP, provocar varios fallos (una configuración rota y un borrado accidental) y recuperar el servidor en pocos segundos. Al final, exportar la VM en formato **OVA** como copia de seguridad real.

## Qué vas a practicar

- Instalar una pila LAMP en Ubuntu Server.
- Tomar, restaurar y borrar instantáneas desde la interfaz gráfica y con `VBoxManage`.
- Entender el árbol de instantáneas y el estado actual de la VM.
- Exportar e importar una VM en formato OVA.

## Requisitos

- La VM `web` de la [práctica 2](SI-U08.-Practica002.md), con acceso a Internet y adaptador solo anfitrión (`192.168.56.10`).
- Unos 10 GB libres en el disco del anfitrión para las instantáneas y la exportación.

## 1. Instalar el servidor LAMP

1. Conéctate por SSH a `web` desde el anfitrión e instala la pila LAMP:

    ```bash
    sudo apt update
    sudo apt install -y apache2 mariadb-server php libapache2-mod-php php-mysql
    sudo systemctl enable --now apache2 mariadb
    ```

2. Crea una página PHP de prueba que conecte con la base de datos. Primero crea la base de datos y un usuario:

    ```bash
    sudo mysql -e "CREATE DATABASE tienda; CREATE USER 'web'@'localhost' IDENTIFIED BY 'web1234'; GRANT ALL ON tienda.* TO 'web'@'localhost';"
    ```

3. Crea el fichero `/var/www/html/index.php`:

    ```php
    <?php
    $db = new mysqli("localhost", "web", "web1234", "tienda");
    echo $db->connect_error ? "Error de conexión" : "<h1>LAMP de tunombre funcionando</h1>";
    ```

4. Borra la página por defecto y comprueba en el navegador del anfitrión `http://192.168.56.10`:

    ```bash
    sudo rm /var/www/html/index.html
    ```

**Entrega:** captura del navegador mostrando el mensaje de la página PHP.

## 2. Tomar la primera instantánea

1. Con la VM encendida, abre la vista **Instantáneas** de `web` en VirtualBox Manager y pulsa **Tomar**.
2. Nombre: `lamp-funcionando`. Descripción: `Apache, MariaDB y PHP instalados y probados`.
3. Observa el árbol: debajo de la instantánea aparece **Estado actual**.

**Entrega:** captura del árbol de instantáneas.

## 3. Fallo 1: configuración rota

1. Edita la configuración de Apache e introduce un error a propósito:

    ```bash
    echo "DirectivaQueNoExiste on" | sudo tee -a /etc/apache2/apache2.conf
    sudo systemctl restart apache2
    ```

2. Comprueba que el servicio ha fallado y que la web ya no carga:

    ```bash
    systemctl status apache2 --no-pager
    sudo apache2ctl configtest
    ```

3. Apaga la VM, selecciona la instantánea `lamp-funcionando` y pulsa **Restaurar**. Cuando VirtualBox lo pregunte, **no** crees una instantánea del estado actual.
4. Arranca la VM y comprueba que la web vuelve a funcionar.

**Entrega:** captura del error de `configtest` y captura de la web funcionando tras la restauración.

## 4. Fallo 2: borrado accidental

1. Toma una instantánea llamada `antes-de-borrar` con `VBoxManage` desde la terminal del anfitrión:

    ```bash
    VBoxManage snapshot "web" take "antes-de-borrar" --live
    ```

2. En la VM, simula un borrado accidental de la web y de la base de datos:

    ```bash
    sudo rm -rf /var/www/html/*
    sudo mysql -e "DROP DATABASE tienda;"
    ```

3. Comprueba que la web no funciona.
4. Apaga la VM y restaura la instantánea desde la terminal del anfitrión:

    ```bash
    VBoxManage controlvm "web" poweroff
    VBoxManage snapshot "web" restore "antes-de-borrar"
    VBoxManage startvm "web" --type headless
    ```

5. Comprueba que la web y la base de datos vuelven a estar disponibles.

**Entrega:** captura de la secuencia de comandos y del resultado.

## 5. Ramas de instantáneas

1. Restaura `lamp-funcionando` e instala un paquete de prueba, por ejemplo `sudo apt install -y cowsay`.
2. Toma una instantánea llamada `rama-cowsay`.
3. Observa en el árbol que ahora hay **dos ramas** que parten de `lamp-funcionando`.
4. Lista las instantáneas desde el anfitrión:

    ```bash
    VBoxManage snapshot "web" list
    ```

5. Borra la instantánea `rama-cowsay` y explica qué ocurre con el estado actual.

**Entrega:** captura del árbol con las dos ramas y de la salida de `snapshot list`.

## 6. Copia de seguridad real con OVA

1. Apaga la VM y expórtala desde **Archivo > Exportar servicio virtualizado**, en formato OVF 2.0, con el nombre `web-tunombre.ova`. También puedes hacerlo con:

    ```bash
    VBoxManage export "web" -o web-tunombre.ova
    ```

2. Comprueba el tamaño del fichero `.ova` generado.
3. Impórtalo con el nombre `web-restaurada`, eligiendo **generar nuevas direcciones MAC**:

    ```bash
    VBoxManage import web-tunombre.ova --vsys 0 --vmname "web-restaurada"
    ```

4. Arranca la VM importada (con `web` apagada, para que no coincidan las IP) y comprueba que el servidor LAMP funciona.

**Entrega:** captura de la VM importada en VirtualBox Manager y de la web funcionando.

## Preguntas

1. ¿Qué diferencia hay entre restaurar una instantánea y borrarla?
2. ¿Por qué una instantánea **no** sustituye a una copia de seguridad? ¿Qué ventaja tiene el fichero OVA en ese sentido?
3. ¿Qué incluye una instantánea tomada con la VM encendida que no incluye una tomada con la VM apagada?
4. ¿Qué inconvenientes tiene acumular muchas instantáneas en una VM?

**Fecha de actualización:** 30/11/2026
