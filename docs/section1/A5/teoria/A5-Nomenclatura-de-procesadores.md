---
title: "A5 - Nomenclatura de procesadores"
description: "Cómo interpretar el nombre de los procesadores Intel Core y AMD Ryzen: familia, gama, generación, modelo y sufijo"
summary: "Descomponer el nombre de un procesador para conocer su gama, generación y características"
authors:
    - Jose Manuel Gonzalez Castillo
date: 2025-10-01
icon: "material/file-document-outline"
permalink: /mm/a5/13-1-nomenclatura-de-procesadores
categories:
    - "ANE"
tags:
    - "nomenclatura"
    - "intel"
    - "amd"
    - "sufijos"
---

# A5 - Nomenclatura de procesadores Intel y AMD

Cuando se observa el nombre de un procesador (por ejemplo, *Intel Core i7-12700K* o *AMD Ryzen 5 5600X*), puede parecer una combinación de letras y números sin sentido. Sin embargo, **la nomenclatura no es aleatoria**: cada parte del nombre aporta información técnica.

Este anexo amplía el apartado de nomenclatura de la [unidad 8](../../u08/teoria/U-8-Microprocesadores.md).

## Objetivos de aprendizaje

- Identificar las partes del nombre de un procesador Intel o AMD.
- Interpretar la generación, la gama y el sufijo.
- Reconocer los sufijos más habituales y su impacto real.
- Reconocer los esquemas de nombres actuales (Intel Core Ultra y AMD Ryzen de nuevas series).
- Evitar errores de compra y de compatibilidad por confundir modelos parecidos.

---

## 1. Qué información da el nombre

Tanto Intel como AMD usan un sistema que permite identificar:

- La **familia** del procesador.
- El **segmento o gama** de rendimiento.
- La **generación**, que indica su antigüedad y tecnología.
- El **modelo concreto** dentro de la generación.
- El **sufijo**, que señala características especiales (consumo, gráficos integrados, overclock…).

Comprender la nomenclatura permite elegir según el uso, comparar de forma objetiva, evitar incompatibilidades con la placa y detectar errores en equipos ya montados.

### 1.1. Términos clave

| Término | Qué indica | Explicación |
|---|---|---|
| **Fabricante** | Quién diseña la CPU | Normalmente Intel o AMD, cada uno con su propia nomenclatura. |
| **Familia** | Línea de producto | Core, Core Ultra, Ryzen, etc. |
| **Segmento o gama** | Nivel de rendimiento | i3 / i5 / i7 / i9 o Ryzen 3 / 5 / 7 / 9. A mayor número, mayor capacidad general. |
| **Generación** | Antigüedad tecnológica | Las más recientes suelen ser más eficientes y compatibles con tecnologías actuales. |
| **Modelo o SKU** | Variante concreta | Distingue procesadores de la misma gama y generación (frecuencias, caché, consumo). |
| **Sufijo** | Características especiales | Letras finales: overclock, gráficos integrados, bajo consumo, uso móvil… |

!!! note "Familia no es lo mismo que microarquitectura"
    "Ryzen" es una **familia** comercial. Los diseños internos se llaman **microarquitecturas** (en AMD, Zen 2, Zen 3, Zen 4, Zen 5…; en Intel, Alder Lake, Raptor Lake, Arrow Lake…). Una misma generación comercial puede mezclar microarquitecturas distintas, por eso conviene mirar siempre la ficha del fabricante.

---

## 2. Nomenclatura de procesadores Intel

### 2.1. Intel Core (i3, i5, i7, i9)

Ejemplo: **Intel Core i7-12700K**.

<figure markdown="1">
  ![Desglose del nombre Intel Core i7-12700K: familia y gama, generación, SKU y sufijo](assets/nomenclatura_intel.svg)
  <figcaption>Desglose de un nombre Intel Core. Esquema propio.</figcaption>
</figure>

- **Intel Core**: fabricante y familia.
- **i7**: segmento de rendimiento (i3, i5, i7, i9).
- **12**: generación (en las generaciones con dos cifras se escribe 10, 11, 12, 13, 14; antes de la 10.ª era un solo dígito, como en el i7-9700K).
- **700**: SKU o modelo dentro de la generación.
- **K**: sufijo.

### 2.2. Intel Core Ultra y nombres nuevos

Desde 2023, Intel usa **Core Ultra** en sus portátiles y en los equipos de sobremesa más recientes, con la gama **5, 7 o 9**, una cifra de serie y un modelo. Por ejemplo, "Core Ultra 7 155H" o "Core Ultra 9 285K". Además, algunos modelos de gama de entrada se presentan como **Core 5** o **Core 7**, sin la "i".

!!! tip "Interpretar un nombre nuevo"
    Con estos nombres ya no se habla de "generación 12, 13, 14", sino de **series**. Ante la duda, consulta la ficha del procesador en el sitio oficial del fabricante.

### 2.3. Sufijos Intel más habituales

| Sufijo | Significado | Características | Tipo de equipo |
|---|---|---|---|
| *(sin sufijo)* | Modelo estándar | Rendimiento equilibrado | Sobremesa general |
| **K** | Desbloqueado | Permite *overclock* | Juegos, entusiastas |
| **KF** | K sin GPU integrada | *Overclock*, requiere gráfica dedicada | Juegos con gráfica dedicada |
| **KS** | Edición especial | Frecuencias muy altas | Entusiastas |
| **F** | Sin GPU integrada | Requiere gráfica dedicada | Sobremesa con gráfica |
| **T** | Bajo consumo | Menor frecuencia y TDP | Equipos eficientes |
| **U** | Muy bajo consumo | Máxima eficiencia | Portátiles |
| **P** | Consumo medio | Equilibrio rendimiento y consumo | Portátiles |
| **H** | Alto rendimiento móvil | Más potencia que U y P | Portátiles potentes |
| **HX** | Máximo rendimiento móvil | Alto rendimiento y consumo | Portátiles gaming |
| **Y** | Consumo ultrabajo | Pensado para equipos muy finos | Portátiles muy ligeros |
| **G1, G4, G7** | Nivel de gráficos integrados | Indica la potencia de la GPU en algunas generaciones móviles | Portátiles |

!!! note "Sufijos que ya no se usan en la gama actual"
    **X** y **XE** pertenecían a la serie *Core X* (*Extreme Edition*) para plataformas de alto rendimiento. Hoy ya no forman parte de la gama principal.

<figure markdown="1">
  ![Parte superior de un procesador Intel Core i7-6700K con la tapa metálica y su serigrafía](assets/core_i7_6700k.jpg)
  <figcaption>Intel Core i7-6700K (6.ª generación): el sufijo K indica que está desbloqueado. Autor: Eric Gaba, CC BY-SA 4.0.</figcaption>
</figure>

---

## 3. Nomenclatura de procesadores AMD

### 3.1. AMD Ryzen para sobremesa

Ejemplo: **AMD Ryzen 5 5600X**.

<figure markdown="1">
  ![Desglose del nombre AMD Ryzen 5 5600X: familia y gama, generación, nivel, modelo y sufijo](assets/nomenclatura_amd.svg)
  <figcaption>Desglose de un nombre AMD Ryzen. Esquema propio.</figcaption>
</figure>

- **AMD Ryzen**: fabricante y familia.
- **5**: segmento de rendimiento (Ryzen 3, 5, 7, 9).
- **5600X**: el primer dígito (**5**) indica la **serie o generación** (serie 5000); el siguiente (**6**) indica el nivel de rendimiento dentro de la gama; los dos últimos (**00**) identifican la variante.
- **X**: sufijo.

En las series recientes, como la 7000 y la 9000, se sigue el mismo esquema (por ejemplo, Ryzen 7 7800X3D o Ryzen 9 9950X).

### 3.2. Ryzen en portátiles

En los portátiles se usan modelos como "Ryzen 7 7840HS". En general, el primer dígito indica el **año o serie**, el segundo la **gama**, el tercero la **arquitectura** (Zen) y el último una variante. Los sufijos (U, HS, H, HX) indican el consumo y el rendimiento. Algunos modelos recientes incluyen una NPU y se presentan como "Ryzen AI".

### 3.3. Sufijos AMD Ryzen más habituales

| Sufijo | Significado | Características | Tipo de equipo |
|---|---|---|---|
| *(sin sufijo)* | Modelo estándar | Equilibrio entre consumo y rendimiento | Sobremesa general |
| **X** | Mayor rendimiento | Frecuencias más altas y mayor TDP | Juegos y rendimiento |
| **XT** | X con ligera mejora | Frecuencias algo superiores a la X | Juegos y rendimiento |
| **X3D** | Caché 3D | Caché L3 ampliada apilando una capa adicional | Juegos avanzados |
| **G** | Gráficos integrados | Incluye GPU Radeon integrada | Ofimática y equipos sin gráfica dedicada |
| **GE** | G de bajo consumo | GPU integrada y menor TDP | Mini-PC y bajo consumo |
| **F** | Sin GPU integrada | Requiere gráfica dedicada | Sobremesa con gráfica |
| **U** | Muy bajo consumo | Eficiencia energética | Portátiles |
| **H / HS** | Alto rendimiento móvil | HS es una versión más eficiente | Portátiles potentes y finos |
| **HX** | Máximo rendimiento móvil | Alto rendimiento y consumo | Portátiles gaming |
| **PRO** | Profesional | Funciones de gestión y seguridad empresarial | Empresas y estaciones de trabajo |

<figure markdown="1">
  ![Fotografía al microscopio de un chip AMD Ryzen 5 3600 con sus bloques internos de colores](assets/ryzen5_3600_die.jpg)
  <figcaption>Chip de un AMD Ryzen 5 3600 (Zen 2) visto al microscopio. Autor: Fritzchens Fritz, CC0.</figcaption>
</figure>

---

## 4. Comparación entre Intel y AMD

- **Intel** usa muchos sufijos para diferenciar consumo, rendimiento y GPU.
- **AMD** usa menos sufijos, pero con significados muy claros (X, G, U, H…).
- En ambos casos:
    - El **segmento** (i5 o Ryzen 5) indica la gama.
    - La **generación o serie** es clave para comparar.
    - El **sufijo** define el uso real del procesador.

!!! warning "Idea clave"
    Dos procesadores con nombres parecidos **pueden ser muy distintos** si cambia el sufijo.

Ejemplos:

- Ryzen 5 5600 **≠** Ryzen 5 5600G (el segundo incluye GPU integrada y se orienta a equipos sin gráfica dedicada).
- Core i5-12400 **≠** Core i5-12400F (el segundo no lleva GPU integrada y exige gráfica dedicada).

---

## 5. Importancia práctica en montaje y mantenimiento

Interpretar bien el nombre permite:

- Evitar incompatibilidades con la placa base (el **socket** depende de la generación).
- Elegir CPU adecuadas al uso real del cliente.
- Ajustar el presupuesto sin sobredimensionar el equipo.
- Detectar errores en configuraciones ya montadas.
- Entender fichas técnicas y catálogos.

Para elegir un procesador según el uso, consulta el [Anexo 4](../../A4/teoria/A4-Guia-para-elegir-procesador.md).

---

## Resumen final

- El nombre de un procesador indica **familia, gama, generación, modelo y sufijo**.
- La **generación** (o serie) y el **sufijo** son las partes que más cambian el resultado.
- En Intel, sufijos como **K, F, U, H** indican *overclock*, ausencia de GPU, bajo consumo o alto rendimiento móvil.
- En AMD, sufijos como **X, G, U, HS** indican rendimiento, GPU integrada o uso móvil; **X3D** señala caché ampliada.
- Los nombres actuales (Core Ultra, Ryzen AI) siguen reglas nuevas: consulta siempre la ficha oficial.

---

## Fuentes, créditos y derechos

Los esquemas SVG son de elaboración propia. Las fotografías pertenecen a sus autores y se incluyen con fines educativos.

| Imagen | Autoría y licencia | Fuente |
|---|---|---|
| Intel Core i7-6700K (vista superior) | Eric Gaba, CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intel_CPU_Core_i7_6700K_Skylake_top.jpg) |
| Chip del AMD Ryzen 5 3600 | Fritzchens Fritz, CC0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zen_2_Matisse_Ryzen-5-3600.jpg) |

Documentación consultada: las páginas oficiales de Intel y AMD sobre nomenclatura de procesadores.

**Fecha de actualización:** 18/12/2026
