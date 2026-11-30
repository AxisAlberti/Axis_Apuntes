---
title: "A2 - 2.1 Cloud computing"
description: Fundamentos de la computación en la nube y despliegue de aplicaciones web en proveedores cloud
summary: Modelos de servicio y despliegue, proveedores, servicios básicos, seguridad, costes, despliegue de aplicaciones web y primeros pasos en DevOps
authors:
    - Jose Manuel Gonzalez Castillo
date: 2026-11-30
icon: "material/file-document-outline"
permalink: /si/a2/2-1-cloud-computing
categories:
    - "ANE"
tags:
    - "cloud"
    - "aws"
    - "azure"
    - "despliegue"
    - "devops"
---

## A2.1. Cloud computing

Hoy casi ninguna aplicación web se ejecuta en un servidor guardado en la oficina de la empresa. Lo habitual es desplegarla **en la nube**: en servidores de un proveedor como Amazon, Microsoft o Google, que se alquilan en minutos y se pagan por uso. Como desarrollador web, necesitas saber qué ofrece la nube, cómo elegir el servicio adecuado, cómo proteger tu aplicación y, sobre todo, cómo **no llevarte un susto en la factura**.

Este anexo se apoya en los contenidos de la [U07 - Sistemas operativos](../../u07/teoria/SI-U07.1.-Sistemas-operativos.md) (servidores, SSH, virtualización) y del [Anexo 1 - Docker](../../A1/teoria/A1-1-Docker.md) (contenedores).

**Objetivos de aprendizaje**

- Explicar qué es la computación en la nube, sus características, ventajas y riesgos.
- Diferenciar los modelos de servicio (IaaS, PaaS, SaaS, FaaS) y de despliegue (pública, privada, híbrida, multicloud).
- Conocer los principales proveedores y sus servicios básicos de cómputo, almacenamiento, bases de datos y red.
- Aplicar medidas básicas de seguridad, identidad y protección de datos.
- Estimar y controlar los costes de un proyecto en la nube.
- Desplegar una aplicación web de varias formas y automatizar el proceso con herramientas DevOps.

---

### 1. Introducción

#### 1.1. Qué es la computación en la nube

> La **computación en la nube** (*cloud computing*) es la entrega de recursos informáticos (servidores, almacenamiento, bases de datos, redes, software) **a través de Internet**, **bajo demanda** y con **pago por uso**.

En lugar de comprar un servidor, instalarlo, mantenerlo y renovarlo, se **alquila** la capacidad que se necesita al proveedor durante el tiempo que se necesita. El proveedor se encarga de los centros de datos, la electricidad, la refrigeración, el hardware y su sustitución.

Una forma sencilla de entenderlo es compararlo con la electricidad: nadie construye su propia central para encender la luz; se conecta a la red y paga lo que consume.

```mermaid
flowchart LR
    subgraph Local[Infraestructura propia - on-premises]
        A1[Comprar servidores] --> A2[Instalar y configurar] --> A3[Mantener y renovar]
    end
    subgraph Nube[Computación en la nube]
        B1[Elegir el servicio] --> B2[Crear en minutos] --> B3[Pagar por uso y eliminar al terminar]
    end
```

#### 1.2. Características: bajo demanda, elasticidad y pago por uso

El NIST (Instituto Nacional de Estándares y Tecnología de EE. UU.) define cinco características esenciales de la nube:

| Característica | Qué significa | Ejemplo |
|---|---|---|
| **Autoservicio bajo demanda** | El cliente obtiene recursos por sí mismo, sin hablar con nadie del proveedor | Crear un servidor desde la consola web en dos minutos |
| **Acceso amplio a la red** | Los servicios están disponibles por Internet desde cualquier dispositivo | Administrar la base de datos desde el portátil o el móvil |
| **Agrupación de recursos** | El proveedor comparte su hardware entre muchos clientes de forma aislada | Tu máquina virtual comparte servidor físico con las de otras empresas |
| **Elasticidad rápida** | Los recursos aumentan o disminuyen según la demanda, incluso automáticamente | Una tienda online pasa de 2 a 10 servidores durante el Black Friday y vuelve a 2 después |
| **Servicio medido** | El consumo se mide y se factura con precisión | Se paga por horas de servidor, GB almacenados o número de peticiones |

Dos conceptos relacionados con la elasticidad:

- **Escalado vertical:** dar más potencia a un servidor (más CPU o RAM). Es sencillo, pero tiene un límite y suele requerir reiniciar.
- **Escalado horizontal:** añadir más servidores iguales y repartir la carga entre ellos. Es la forma típica de escalar en la nube.

#### 1.3. Ventajas, inconvenientes y riesgos

**Ventajas:**

- **Sin inversión inicial:** se pasa de comprar equipos (gasto de capital, CAPEX) a pagar una cuota por uso (gasto operativo, OPEX).
- **Rapidez:** un entorno completo se crea en minutos, ideal para probar ideas.
- **Escalabilidad:** la aplicación puede crecer sin cambiar de infraestructura.
- **Alcance global:** se puede desplegar cerca de los usuarios en cualquier continente.
- **Alta disponibilidad y copias:** el proveedor ofrece redundancia, copias de seguridad y recuperación ante desastres.
- **Servicios avanzados:** bases de datos gestionadas, inteligencia artificial, colas de mensajes… sin tener que instalarlos.

**Inconvenientes y riesgos:**

| Riesgo | Descripción | Cómo mitigarlo |
|---|---|---|
| **Dependencia del proveedor** (*vendor lock-in*) | Usar servicios muy específicos de un proveedor dificulta cambiar a otro | Usar estándares abiertos (contenedores, PostgreSQL, Terraform) y documentar la arquitectura |
| **Costes inesperados** | Un recurso olvidado, un error de configuración o un ataque pueden disparar la factura | Alertas de presupuesto, etiquetado de recursos y revisión periódica |
| **Dependencia de Internet** | Sin conexión no hay acceso a los servicios | Conexiones redundantes y diseño tolerante a fallos |
| **Caídas del proveedor** | Aunque son poco frecuentes, una incidencia en una región puede dejar sin servicio a miles de webs | Desplegar en varias zonas de disponibilidad |
| **Seguridad y privacidad** | Los datos están en manos de un tercero, a veces en otro país | Cifrado, control de accesos, elección de región y cumplimiento del RGPD |
| **Configuración incorrecta** | La mayoría de las brechas en la nube se deben a errores del cliente, no del proveedor | Mínimo privilegio, revisiones de seguridad y no publicar datos por error |

!!! warning "La nube no es gratis ni «automáticamente segura»"

    El proveedor protege su infraestructura, pero **la configuración de tus servicios y la seguridad de tu aplicación son responsabilidad tuya**. Un almacenamiento configurado como público por error o una clave de acceso subida a GitHub son fallos frecuentes y graves.

---

### 2. Modelos de servicio

#### 2.1. IaaS, PaaS y SaaS

Los servicios en la nube se clasifican según **cuánto gestiona el proveedor** y cuánto el cliente:

```mermaid
flowchart TB
    subgraph OP[Local]
        direction TB
        o1[Aplicación]:::cli --> o2[Datos]:::cli --> o3[Entorno de ejecución]:::cli --> o4[Sistema operativo]:::cli --> o5[Virtualización]:::cli --> o6[Servidores, red y almacenamiento]:::cli
    end
    subgraph IA[IaaS]
        direction TB
        i1[Aplicación]:::cli --> i2[Datos]:::cli --> i3[Entorno de ejecución]:::cli --> i4[Sistema operativo]:::cli --> i5[Virtualización]:::pro --> i6[Servidores, red y almacenamiento]:::pro
    end
    subgraph PA[PaaS]
        direction TB
        p1[Aplicación]:::cli --> p2[Datos]:::cli --> p3[Entorno de ejecución]:::pro --> p4[Sistema operativo]:::pro --> p5[Virtualización]:::pro --> p6[Servidores, red y almacenamiento]:::pro
    end
    subgraph SA[SaaS]
        direction TB
        s1[Aplicación]:::pro --> s2[Datos]:::pro --> s3[Entorno de ejecución]:::pro --> s4[Sistema operativo]:::pro --> s5[Virtualización]:::pro --> s6[Servidores, red y almacenamiento]:::pro
    end
    classDef cli fill:#bbdefb,stroke:#1565c0,color:#0d47a1
    classDef pro fill:#c8e6c9,stroke:#2e7d32,color:#1b5e20
```

En azul, lo que gestiona el cliente; en verde, lo que gestiona el proveedor.

| Modelo | Qué te da el proveedor | Qué gestionas tú | Ejemplos | Ejemplo de uso |
|---|---|---|---|---|
| **IaaS** (infraestructura como servicio) | Máquinas virtuales, discos y redes | Sistema operativo, actualizaciones, software, aplicación y datos | AWS EC2, Azure Virtual Machines, Google Compute Engine, DigitalOcean Droplets | Montar tu propio servidor Ubuntu con Nginx, Node.js y PostgreSQL |
| **PaaS** (plataforma como servicio) | Plataforma lista para ejecutar código | Tu código, su configuración y tus datos | Azure App Service, AWS Elastic Beanstalk, Google App Engine, Render, Heroku | Subir tu API de Node.js y que la plataforma la ejecute y escale |
| **SaaS** (software como servicio) | Aplicación completa lista para usar | Solo los datos y la configuración de usuario | Gmail, Microsoft 365, GitHub, Slack, Salesforce | Usar GitHub para tus repositorios sin instalar ningún servidor |

Una comparación clásica es la de la pizza: **IaaS** es comprar los ingredientes y cocinar en tu horno alquilado; **PaaS** es pedir la pizza a domicilio y poner tú la mesa; **SaaS** es comer en la pizzería.

Cuanto más se sube de IaaS a SaaS, **menos control** tienes, pero también **menos trabajo de administración** y menos posibilidades de equivocarte en la configuración.

#### 2.2. FaaS / serverless

**FaaS** (*Function as a Service*, función como servicio) va un paso más allá de PaaS: no se despliega una aplicación completa, sino **funciones** pequeñas que se ejecutan solo cuando ocurre un **evento**: una petición HTTP, la subida de un archivo, un mensaje en una cola o una hora programada.

Se le llama **serverless** («sin servidor»): los servidores existen, pero el desarrollador nunca los ve ni los gestiona.

```mermaid
flowchart LR
    E1[Petición HTTP] --> F
    E2[Archivo subido] --> F
    E3[Tarea programada] --> F
    F[Función<br/>se ejecuta solo cuando hay evento] --> R[(Base de datos<br/>o almacenamiento)]
```

Ejemplos: **AWS Lambda**, **Azure Functions**, **Google Cloud Run functions**, **Vercel Functions** y **Netlify Functions**.

Una función en JavaScript tiene este aspecto:

```javascript
// Función que responde a una petición HTTP con un saludo en JSON
export default async function handler(request) {
  const url = new URL(request.url);
  const nombre = url.searchParams.get("nombre") ?? "mundo";
  return Response.json({ mensaje: `Hola, ${nombre}` });
}
```

| Ventajas | Inconvenientes |
|---|---|
| Se paga solo por las ejecuciones; si no hay tráfico, el coste es casi cero | **Arranque en frío** (*cold start*): la primera petición tras un tiempo sin uso es más lenta |
| Escala automáticamente de cero a miles de ejecuciones | Límites de tiempo de ejecución y de memoria por función |
| Sin servidores que actualizar | Más difícil de depurar y de probar en local |
| Ideal para API sencillas, webhooks, tareas programadas y procesamiento de archivos | Mayor dependencia del proveedor |

#### 2.3. Responsabilidad compartida

En la nube, la seguridad se reparte entre el proveedor y el cliente según el **modelo de responsabilidad compartida**:

- **El proveedor es responsable de la seguridad «de» la nube:** centros de datos, hardware, red física y la capa de virtualización.
- **El cliente es responsable de la seguridad «en» la nube:** sus datos, sus usuarios y permisos, la configuración de sus servicios y su aplicación.

| Elemento | IaaS | PaaS | SaaS |
|---|---|---|---|
| Datos y cuentas de usuario | Cliente | Cliente | Cliente |
| Aplicación y su código | Cliente | Cliente | Proveedor |
| Sistema operativo y parches | Cliente | Proveedor | Proveedor |
| Red y firewall de la instancia | Cliente | Compartida | Proveedor |
| Hardware y centro de datos | Proveedor | Proveedor | Proveedor |

!!! note "Siempre eres responsable de tus datos"

    Sea cual sea el modelo, **los datos, quién accede a ellos y cómo se configuran los permisos** son siempre responsabilidad del cliente. Si alguien entra con tu contraseña, el proveedor no lo considera un fallo suyo.

---

### 3. Modelos de despliegue

#### 3.1. Nube pública, privada, híbrida y multicloud

| Modelo | Descripción | Ventajas | Inconvenientes | Ejemplo |
|---|---|---|---|---|
| **Pública** | Infraestructura del proveedor compartida por muchos clientes y accesible por Internet | Sin inversión, escalable, pago por uso | Menos control; datos en un tercero | Una startup que despliega su web en AWS |
| **Privada** | Infraestructura cloud dedicada a una sola organización, en sus instalaciones o en las de un proveedor | Máximo control y personalización | Cara; requiere personal especializado | Un banco con su propia nube basada en OpenStack o VMware |
| **Híbrida** | Combina nube privada o servidores propios con nube pública, conectadas entre sí | Datos sensibles en casa y el resto en la nube; escalar a la nube en picos | Más compleja de gestionar | Un hospital que guarda los historiales en local y usa la nube para su web |
| **Multicloud** | Uso de servicios de varios proveedores públicos a la vez | Evita depender de uno solo; se elige lo mejor de cada uno | Mayor complejidad y costes de transferencia de datos | Base de datos en Azure, análisis de datos en Google Cloud y web en Vercel |

```mermaid
flowchart LR
    subgraph Hibrida[Nube híbrida]
        P[Centro de datos propio<br/>datos sensibles] <-->|VPN o conexión dedicada| Q[Nube pública<br/>web y picos de carga]
    end
```

#### 3.2. Regiones y zonas de disponibilidad

Los grandes proveedores tienen centros de datos repartidos por todo el mundo y los organizan así:

- **Región:** zona geográfica con varios centros de datos (por ejemplo, *Europa (España)*, *Europa (Irlanda)* o *Este de EE. UU.*). Cada región es independiente de las demás.
- **Zona de disponibilidad (AZ):** uno o varios centros de datos dentro de una región, con su propia alimentación eléctrica, refrigeración y red. Las zonas de una región están separadas varios kilómetros, pero conectadas con enlaces de muy baja latencia.
- **Ubicaciones perimetrales (*edge*):** puntos de presencia de la red de distribución de contenidos (**CDN**) que acercan los archivos estáticos a los usuarios.

```mermaid
flowchart TB
    subgraph R[Región Europa - España]
        subgraph A[Zona de disponibilidad A]
            S1[Servidor web 1]
        end
        subgraph B[Zona de disponibilidad B]
            S2[Servidor web 2]
        end
        subgraph C[Zona de disponibilidad C]
            DB[(Réplica de la<br/>base de datos)]
        end
    end
    U[Usuarios] --> LB[Balanceador de carga] --> S1
    LB --> S2
```

Los tres grandes proveedores tienen región en España (AWS en Aragón y Azure y Google Cloud en Madrid). Criterios para elegir región:

1. **Latencia:** cuanto más cerca de los usuarios, más rápida responde la aplicación.
2. **Legislación:** con datos personales de ciudadanos europeos, es recomendable una región de la Unión Europea (ver apartado 6.3).
3. **Precio:** el mismo servicio puede costar distinto según la región.
4. **Servicios disponibles:** no todas las regiones ofrecen todos los servicios.

> **Alta disponibilidad:** si la aplicación se despliega en **varias zonas** de una región, seguirá funcionando aunque falle un centro de datos completo.

---

### 4. Principales proveedores

#### 4.1. AWS, Microsoft Azure y Google Cloud

Tres proveedores, conocidos como los *hiperescaladores*, concentran la mayor parte del mercado mundial:

| Proveedor | Puntos fuertes | Perfil típico de cliente |
|---|---|---|
| **Amazon Web Services (AWS)** | El pionero (desde 2006) y el líder del mercado; el catálogo de servicios más amplio | Startups, comercio electrónico, empresas de todos los tamaños |
| **Microsoft Azure** | Integración con Windows Server, Active Directory (Entra ID), Microsoft 365 y .NET; servicios de IA | Empresas que ya usan productos de Microsoft, administración pública |
| **Google Cloud (GCP)** | Análisis de datos (BigQuery), Kubernetes (creado por Google) e inteligencia artificial | Empresas orientadas a datos, contenedores y aprendizaje automático |

Los nombres cambian, pero los servicios son equivalentes:

| Necesidad | AWS | Azure | Google Cloud |
|---|---|---|---|
| Máquinas virtuales | EC2 | Virtual Machines | Compute Engine |
| Almacenamiento de objetos | S3 | Blob Storage | Cloud Storage |
| Base de datos relacional gestionada | RDS, Aurora | Azure SQL Database, Azure Database for PostgreSQL/MySQL | Cloud SQL |
| Base de datos NoSQL | DynamoDB | Cosmos DB | Firestore |
| Funciones serverless | Lambda | Azure Functions | Cloud Run functions |
| Plataforma para aplicaciones web (PaaS) | Elastic Beanstalk, App Runner | App Service | App Engine, Cloud Run |
| Contenedores gestionados | ECS, Fargate, EKS | Container Apps, AKS | Cloud Run, GKE |
| Red privada virtual | VPC | Virtual Network (VNet) | VPC |
| DNS | Route 53 | Azure DNS | Cloud DNS |
| Identidad y permisos | IAM | Microsoft Entra ID y RBAC | Cloud IAM |
| CDN | CloudFront | Azure Front Door | Cloud CDN |

Otros proveedores relevantes son **Oracle Cloud**, **IBM Cloud**, **Alibaba Cloud** y proveedores europeos como **OVHcloud**, **Hetzner** o **Scaleway**, interesantes por precio y por mantener los datos en Europa.

#### 4.2. Alternativas para desarrolladores: Vercel, Netlify, Render y DigitalOcean

Para proyectos personales, prototipos y aplicaciones pequeñas o medianas, hay plataformas mucho más sencillas que los hiperescaladores:

| Plataforma | Tipo | Especialidad | Ideal para |
|---|---|---|---|
| **Vercel** | PaaS / serverless | Frontend y frameworks como Next.js, con funciones serverless | Webs en React/Next.js, despliegue automático desde Git |
| **Netlify** | PaaS / serverless | Sitios estáticos y *Jamstack*, formularios y funciones | Webs estáticas, documentación, portfolios |
| **Render** | PaaS | Servicios web, bases de datos PostgreSQL, tareas en segundo plano | API en Node.js, Python o PHP con base de datos |
| **DigitalOcean** | IaaS y PaaS | Máquinas virtuales sencillas (*Droplets*), App Platform y bases de datos gestionadas | Aprender a administrar un servidor con precios previsibles |
| **GitHub Pages** | Alojamiento estático | Webs estáticas servidas desde un repositorio | Documentación y portfolios (como esta misma web de apuntes) |

!!! tip "¿Qué elijo para mi proyecto?"

    - Web estática o frontend: **GitHub Pages**, **Netlify** o **Vercel**.
    - API con base de datos: **Render** o el PaaS de un hiperescalador.
    - Aprender administración de sistemas: una **máquina virtual** en DigitalOcean, AWS o Azure.
    - Proyecto profesional con requisitos de empresa: **AWS**, **Azure** o **Google Cloud**.

#### 4.3. Capas gratuitas y cuentas para estudiantes

Casi todos los proveedores ofrecen formas de empezar sin pagar:

- **Créditos de bienvenida:** saldo gratuito para gastar durante un tiempo limitado al crear la cuenta.
- **Capa gratuita (*free tier*):** servicios con un uso gratuito limitado, a veces de forma permanente («*always free*») y a veces solo durante un periodo.
- **Planes gratuitos de las plataformas para desarrolladores:** Vercel, Netlify, Render y GitHub Pages tienen planes gratuitos con límites de uso, suficientes para proyectos de clase.

Programas específicos para estudiantes:

| Programa | Qué ofrece |
|---|---|
| **Azure for Students** | Crédito gratuito y servicios gratuitos **sin tarjeta de crédito**, verificando la cuenta de correo del centro educativo |
| **GitHub Student Developer Pack** | Acceso gratuito a GitHub Pro y a ofertas de muchos servicios (créditos en DigitalOcean, dominios, herramientas…) |
| **AWS Educate / AWS Academy** | Formación y laboratorios con entornos de práctica, a menudo a través del centro educativo |
| **Google Cloud para la educación** | Créditos para centros educativos y cursos |

!!! warning "Antes de crear una cuenta"

    - Las condiciones de las capas gratuitas **cambian con frecuencia**: consulta siempre la página oficial del proveedor.
    - Muchos proveedores piden una **tarjeta de crédito** aunque uses la capa gratuita. Si superas los límites, **te cobrarán**.
    - Configura **alertas de presupuesto** el primer día (apartado 7.2) y **elimina los recursos** cuando termines las prácticas.

---

### 5. Servicios básicos

#### 5.1. Cómputo: máquinas virtuales en la nube (EC2, Azure VM)

Una **instancia** es una máquina virtual en la nube. Al crearla se eligen:

- **Imagen:** el sistema operativo de partida (Ubuntu Server, Debian, Windows Server, Amazon Linux…). En AWS se llama **AMI**.
- **Tipo o tamaño:** la combinación de CPU y RAM. Por ejemplo, en AWS `t3.micro` (2 vCPU y 1 GiB de RAM) y en Azure `B1s` (1 vCPU y 1 GiB). Hay familias de uso general, optimizadas para cálculo, para memoria o con GPU.
- **Almacenamiento:** el disco del sistema y discos adicionales.
- **Red:** la red virtual, la subred y si tendrá **IP pública**.
- **Acceso:** el **par de claves SSH** (Linux) o la contraseña de administrador (Windows).
- **Grupo de seguridad:** las reglas de firewall (apartado 6.2).

Estados y facturación:

| Estado | ¿Se paga la instancia? | ¿Se paga el disco? |
|---|---|---|
| En ejecución | Sí | Sí |
| Detenida | No | **Sí** |
| Terminada (eliminada) | No | No (si el disco se borra con ella) |

!!! tip "Detener no es eliminar"

    Una instancia **detenida** no cobra por CPU, pero su disco y su IP pública reservada pueden seguir costando dinero. Cuando termines una práctica, **termina** la instancia y comprueba que no quedan discos ni IP sin usar.

Las instancias se pueden agrupar en **grupos de escalado automático** (*Auto Scaling Groups* en AWS, *Virtual Machine Scale Sets* en Azure) que añaden o quitan máquinas según la carga, por ejemplo cuando la CPU media supera el 70 %.

#### 5.2. Almacenamiento: objetos, bloques y archivos (S3, Blob)

| Tipo | Cómo funciona | Servicios | Uso típico |
|---|---|---|---|
| **Objetos** | Archivos (objetos) con metadatos, guardados en **contenedores** o *buckets* y accesibles por HTTP mediante una URL o una API | Amazon S3, Azure Blob Storage, Google Cloud Storage | Imágenes y archivos subidos por los usuarios, webs estáticas, copias de seguridad |
| **Bloques** | Discos virtuales que se conectan a una máquina virtual, como un disco duro | Amazon EBS, Azure Managed Disks, Persistent Disk | Disco del sistema operativo y de las bases de datos de una VM |
| **Archivos** | Sistema de archivos compartido en red (NFS o SMB) por varias máquinas | Amazon EFS, Azure Files, Filestore | Carpetas compartidas entre varios servidores |

El **almacenamiento de objetos** es el más usado en aplicaciones web. En lugar de guardar en el disco del servidor las fotos que suben los usuarios, se guardan en un *bucket* y la aplicación guarda en la base de datos solo su URL. Así, cualquier servidor puede acceder a ellas y escalar es más sencillo.

Los objetos se pueden guardar en distintos **niveles** o **clases** según la frecuencia de acceso:

| Nivel | Coste de almacenamiento | Coste de acceso | Uso |
|---|---|---|---|
| Frecuente (*hot*, *Standard*) | Más alto | Bajo | Archivos que se consultan a menudo |
| Poco frecuente (*cool*, *Infrequent Access*) | Medio | Medio | Copias de seguridad recientes |
| Archivo (*archive*, *Glacier*) | Muy bajo | Alto y con espera para recuperar | Copias históricas que casi nunca se consultan |

```bash
# Ejemplos con la CLI de AWS
aws s3 mb s3://mi-bucket-de-clase-2026        # Crear un bucket (el nombre debe ser único en todo el mundo)
aws s3 cp foto.jpg s3://mi-bucket-de-clase-2026/
aws s3 ls s3://mi-bucket-de-clase-2026/
aws s3 sync ./dist s3://mi-bucket-de-clase-2026/   # Sincronizar una carpeta
```

!!! warning "Buckets públicos"

    Por defecto, los *buckets* son **privados**. Hacerlos públicos «para que funcione» expone todo su contenido. Para compartir un archivo concreto durante un tiempo limitado se usan **URL prefirmadas** (AWS) o **tokens SAS** (Azure).

#### 5.3. Bases de datos gestionadas (SQL y NoSQL)

Instalar una base de datos en una VM obliga a encargarse de las actualizaciones, las copias de seguridad, la replicación y la monitorización. Una **base de datos gestionada** (*DBaaS*) delega todo eso en el proveedor:

- Copias de seguridad automáticas y restauración a un momento concreto.
- Actualizaciones y parches aplicados por el proveedor.
- Réplicas en varias zonas para alta disponibilidad.
- Escalado de la capacidad con unos clics.

| Tipo | Motores habituales | Servicios gestionados | Cuándo usarla |
|---|---|---|---|
| **Relacional (SQL)** | PostgreSQL, MySQL, MariaDB, SQL Server | Amazon RDS y Aurora, Azure SQL Database, Azure Database for PostgreSQL, Cloud SQL | Datos estructurados con relaciones: usuarios, pedidos, facturas |
| **Documental (NoSQL)** | MongoDB y compatibles | MongoDB Atlas, Azure Cosmos DB, Firestore | Datos flexibles en formato JSON: catálogos, perfiles, contenidos |
| **Clave-valor y caché** | Redis, Valkey | Amazon ElastiCache, Azure Cache for Redis, Memorystore | Sesiones, caché y contadores muy rápidos |
| **Clave-valor a gran escala** | Propietario | Amazon DynamoDB | Millones de peticiones con latencia muy baja |

Plataformas como **Render**, **Neon** o **Supabase** ofrecen PostgreSQL gestionado con planes gratuitos, muy útiles para proyectos de clase.

La aplicación se conecta a la base de datos gestionada con una **cadena de conexión** que nunca se escribe en el código, sino en una variable de entorno:

```bash
DATABASE_URL="postgresql://usuario:clave@midb.xxxxxx.eu-south-2.rds.amazonaws.com:5432/tienda"
```

> **Buena práctica:** la base de datos debe estar en una **subred privada**, sin IP pública, y aceptar conexiones solo desde los servidores de la aplicación.

#### 5.4. Redes: VPC, IP pública, DNS y balanceadores

- **VPC** (*Virtual Private Cloud*, en Azure **VNet**): red privada y aislada dentro de la nube del proveedor, con su propio rango de direcciones IP (por ejemplo, `10.0.0.0/16`).
- **Subredes:** divisiones de la VPC. Las **públicas** tienen salida directa a Internet; las **privadas** no son accesibles desde fuera.
- **IP pública:** dirección accesible desde Internet. Puede ser dinámica (cambia al detener la instancia) o **estática/elástica** (reservada para ti).
- **DNS:** traduce el nombre de dominio (`www.mitienda.es`) a la IP del servidor o del balanceador. Se gestiona con Route 53, Azure DNS, Cloud DNS o el proveedor del dominio.
- **Balanceador de carga:** reparte las peticiones entre varios servidores, comprueba cuáles están sanos y suele gestionar el certificado **HTTPS**.
- **CDN:** guarda copias de los archivos estáticos en servidores repartidos por el mundo para que carguen más rápido.

Arquitectura típica de una aplicación web en la nube:

```mermaid
flowchart TB
    U[Usuarios] --> DNS[DNS<br/>www.mitienda.es]
    DNS --> CDN[CDN<br/>imágenes, CSS y JS]
    DNS --> LB[Balanceador de carga<br/>HTTPS]
    subgraph VPC[VPC 10.0.0.0/16]
        subgraph PUB[Subred pública]
            LB
        end
        subgraph PRIV[Subred privada]
            W1[Servidor web 1]
            W2[Servidor web 2]
            DB[(Base de datos<br/>gestionada)]
        end
    end
    LB --> W1
    LB --> W2
    W1 --> DB
    W2 --> DB
    W1 --> S3[(Almacenamiento<br/>de objetos)]
    CDN --> S3
```

---

### 6. Seguridad e identidad

#### 6.1. Usuarios, roles y permisos (IAM)

**IAM** (*Identity and Access Management*) es el servicio que controla **quién** puede hacer **qué** sobre **qué recursos**.

| Concepto | Qué es | Ejemplo |
|---|---|---|
| **Usuario** | Identidad de una persona con sus credenciales | `ana`, desarrolladora del equipo |
| **Grupo** | Conjunto de usuarios con los mismos permisos | `Desarrolladores` |
| **Rol** | Conjunto de permisos que asume temporalmente un servicio o un usuario, **sin contraseñas fijas** | El rol de la VM que le permite leer un *bucket* |
| **Política** | Documento que define los permisos concedidos o denegados | «Permitir leer y escribir en el bucket `fotos-tienda`» |

En AWS, las políticas se escriben en JSON:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::fotos-tienda/*"
    }
  ]
}
```

Buenas prácticas de IAM:

- **Protege la cuenta raíz** (la que creó la cuenta): activa la **autenticación multifactor (MFA)** y no la uses para el trabajo diario.
- Crea **usuarios individuales**: nunca compartas credenciales entre personas.
- Aplica el **principio de mínimo privilegio**: concede solo los permisos necesarios.
- Usa **roles** en lugar de claves de acceso para que las aplicaciones accedan a otros servicios.
- **Nunca subas claves de acceso al repositorio**. Si ocurre, desactívalas inmediatamente: hay programas automáticos que rastrean GitHub buscándolas.
- Revisa periódicamente los permisos y elimina usuarios y claves que no se usen.

#### 6.2. Claves SSH, grupos de seguridad y firewall

**Claves SSH.** Las máquinas virtuales Linux de la nube no usan contraseña: se accede con un **par de claves**. El proveedor guarda la clave pública en la instancia y tú conservas la privada.

```bash
chmod 400 mi-clave.pem                        # La clave privada solo debe poder leerla su propietario
ssh -i mi-clave.pem ubuntu@203.0.113.25       # Conexión a la instancia
```

**Grupos de seguridad** (en Azure, **grupos de seguridad de red, NSG**). Funcionan como un **firewall virtual** asociado a la instancia: por defecto bloquean todo el tráfico entrante y solo dejan pasar lo que indiquen sus reglas.

| Tipo | Protocolo | Puerto | Origen | Motivo |
|---|---|---|---|---|
| SSH | TCP | 22 | **Tu IP** (por ejemplo, `81.0.0.10/32`) | Administración |
| HTTP | TCP | 80 | `0.0.0.0/0` (cualquiera) | Web (redirige a HTTPS) |
| HTTPS | TCP | 443 | `0.0.0.0/0` (cualquiera) | Web segura |
| PostgreSQL | TCP | 5432 | Grupo de seguridad de los servidores web | Solo la aplicación accede a la base de datos |

!!! warning "Nunca abras SSH ni la base de datos a todo Internet"

    Una regla con origen `0.0.0.0/0` en el puerto 22 o en el de la base de datos recibe intentos de acceso automáticos a los pocos minutos de crear la instancia. Limita el origen a tu IP o a la red de tus servidores.

Los grupos de seguridad son **con estado** (*stateful*): si se permite una conexión entrante, la respuesta sale automáticamente. Dentro de la VM se puede añadir una segunda capa con el firewall del sistema (`ufw` en Ubuntu, Firewall de Windows).

#### 6.3. Protección de datos y RGPD

Si tu aplicación trata **datos personales** de personas de la Unión Europea (nombre, correo, dirección IP, ubicación…), debe cumplir el **Reglamento General de Protección de Datos (RGPD)** y, en España, la **Ley Orgánica 3/2018 (LOPDGDD)**.

En la nube, esto implica:

- **Responsable y encargado del tratamiento:** tu empresa es la **responsable** de los datos; el proveedor cloud actúa como **encargado del tratamiento** y debe firmarse con él un contrato (los grandes proveedores lo incluyen en sus condiciones).
- **Ubicación de los datos:** las transferencias de datos fuera del Espacio Económico Europeo deben tener garantías legales. Elegir una **región europea** simplifica el cumplimiento.
- **Privacidad desde el diseño:** recoger solo los datos necesarios, durante el tiempo necesario.
- **Seguridad:** cifrado **en tránsito** (HTTPS/TLS) y **en reposo** (discos, bases de datos y *buckets* cifrados), control de accesos y registro de actividad.
- **Derechos de los usuarios:** la aplicación debe permitir el acceso, la rectificación, la supresión y la portabilidad de sus datos.
- **Brechas de seguridad:** deben notificarse a la **Agencia Española de Protección de Datos (AEPD)** en un máximo de 72 horas cuando supongan un riesgo para las personas.
- **Copias de seguridad:** protegen frente a la pérdida de datos, que también es una brecha de seguridad.

!!! note "Herramientas de la AEPD"

    La AEPD publica guías y herramientas gratuitas, como **Facilita RGPD**, que ayudan a pequeñas empresas y desarrolladores a cumplir la normativa.

---

### 7. Costes

#### 7.1. Modelos de precio y calculadoras

| Modelo | Cómo funciona | Ahorro aproximado | Cuándo usarlo |
|---|---|---|---|
| **Bajo demanda** (*on-demand*, pago por uso) | Se paga por segundo u hora de uso, sin compromiso | — | Pruebas, cargas imprevisibles, proyectos cortos |
| **Reservado o con plan de ahorro** | Compromiso de uso durante 1 o 3 años | Importante respecto al bajo demanda | Servidores que funcionan siempre |
| **Instancias de oferta** (*spot*) | Capacidad sobrante del proveedor, muy barata, pero que puede retirarse con poco aviso | Muy alto | Tareas que se pueden interrumpir: procesamiento por lotes, pruebas |
| **Por petición o ejecución** | Se paga por número de peticiones y tiempo de ejecución | — | Funciones serverless, API con poco tráfico |

¿Qué se factura normalmente?

- **Cómputo:** tiempo de ejecución de máquinas virtuales, contenedores o funciones.
- **Almacenamiento:** GB guardados al mes y número de operaciones.
- **Transferencia de datos:** la **entrada** de datos suele ser gratuita, pero la **salida** hacia Internet (*egress*) se paga y puede ser un coste importante.
- **Servicios gestionados:** bases de datos, balanceadores, IP públicas, DNS…

Antes de desplegar, se estima el coste con las **calculadoras oficiales**:

- [AWS Pricing Calculator](https://calculator.aws/)
- [Calculadora de precios de Azure](https://azure.microsoft.com/es-es/pricing/calculator/)
- [Google Cloud Pricing Calculator](https://cloud.google.com/products/calculator)

**Ejemplo de estimación** para una aplicación pequeña: una VM pequeña encendida todo el mes, una base de datos gestionada pequeña, 20 GB de almacenamiento de objetos y 50 GB de transferencia de salida. Introduciendo estos datos en la calculadora del proveedor y la región elegidos se obtiene el coste mensual aproximado; es un buen ejercicio comparar el resultado entre proveedores y regiones.

#### 7.2. Alertas de presupuesto y buenas prácticas

Las **alertas de presupuesto** envían un aviso por correo cuando el gasto real o previsto supera una cantidad. Se configuran en **AWS Budgets**, **Microsoft Cost Management** (Azure) o en la sección **Facturación → Presupuestos y alertas** de Google Cloud.

Para una cuenta de prácticas, una configuración razonable es un presupuesto mensual muy bajo con avisos al 50 %, al 80 % y al 100 %.

!!! warning "Una alerta no detiene el gasto"

    Las alertas de presupuesto **avisan**, pero **no apagan** los recursos automáticamente. Si recibes el aviso, entra en la consola y elimina lo que no uses.

Buenas prácticas para controlar los costes:

1. Configurar alertas de presupuesto **el primer día**.
2. **Etiquetar** los recursos (`proyecto=tienda`, `entorno=pruebas`, `propietario=ana`) para saber qué genera cada gasto.
3. Elegir el **tamaño adecuado** (*rightsizing*): empezar pequeño y crecer si hace falta.
4. **Apagar** los entornos de desarrollo y pruebas fuera del horario de trabajo.
5. **Eliminar** los recursos huérfanos: discos sin máquina, IP sin usar, instantáneas antiguas, balanceadores olvidados.
6. Usar servicios **gestionados o serverless** cuando el tráfico es bajo o irregular.
7. Revisar la **factura** y el panel de costes cada semana.
8. Crear la infraestructura con **código** (apartado 9.2) para poder destruirla y recrearla con un comando.

---

### 8. Despliegue de aplicaciones web en la nube

Hay muchas formas de publicar una aplicación web. La elección depende del tipo de aplicación y de cuánto control se necesite:

```mermaid
flowchart TD
    A{¿Tu web tiene backend?} -- No, solo HTML, CSS y JS --> B[Web estática<br/>GitHub Pages, Netlify, Vercel, S3 + CDN]
    A -- Sí --> C{¿Quieres administrar el servidor?}
    C -- Sí --> D[Máquina virtual - IaaS<br/>EC2, Azure VM, Droplet]
    C -- No --> E{¿Está en contenedores?}
    E -- No --> F[PaaS desde Git<br/>Render, App Service, Vercel]
    E -- Sí --> G[Contenedores gestionados<br/>Cloud Run, Azure Container Apps, ECS]
```

#### 8.1. Desplegar una web estática

Una **web estática** solo contiene HTML, CSS, JavaScript e imágenes (también las generadas por frameworks como React, Vue o Astro tras ejecutar `npm run build`, o por generadores como MkDocs). Es la forma más barata y sencilla de publicar: no hay servidor que mantener.

**Opción A: Netlify o Vercel desde Git**

1. Subir el proyecto a un repositorio de GitHub.
2. Crear una cuenta en Netlify o Vercel e importar el repositorio.
3. Indicar el **comando de construcción** (por ejemplo, `npm run build`) y la **carpeta de publicación** (`dist` o `build`).
4. La plataforma construye y publica la web con HTTPS en una URL propia. Cada `git push` vuelve a publicarla automáticamente, y cada *pull request* genera una URL de vista previa.

**Opción B: GitHub Pages**

Ideal para documentación y portfolios. Esta misma web de apuntes está hecha con MkDocs y se publica en GitHub Pages con un solo comando:

```bash
mkdocs gh-deploy --force
```

**Opción C: almacenamiento de objetos + CDN**

En un proveedor como AWS, se sube la carpeta compilada a un *bucket* de S3 y se sirve a través de la CDN CloudFront, que añade HTTPS y velocidad:

```bash
npm run build
aws s3 sync ./dist s3://www-mitienda-es --delete
```

#### 8.2. Desplegar una aplicación en una VM en la nube

Este método da el **máximo control** y es la mejor forma de aprender cómo funciona un servidor de verdad. Ejemplo: una API en Node.js detrás de Nginx en Ubuntu Server.

```mermaid
flowchart LR
    U[Navegador] -->|HTTPS 443| N[Nginx<br/>proxy inverso y certificado]
    N -->|HTTP localhost:3000| A[Aplicación Node.js<br/>servicio systemd]
    A --> D[(Base de datos)]
```

**1. Crear la instancia** con Ubuntu Server, un par de claves SSH y un grupo de seguridad que permita el puerto 22 desde tu IP y los puertos 80 y 443 desde cualquier origen.

**2. Conectarse y preparar el servidor:**

```bash
ssh -i mi-clave.pem ubuntu@203.0.113.25
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx git
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
```

**3. Descargar la aplicación y configurar sus variables de entorno:**

```bash
sudo mkdir -p /opt/api && sudo chown ubuntu:ubuntu /opt/api
git clone https://github.com/usuario/mi-api.git /opt/api
cd /opt/api && npm ci --omit=dev
nano /opt/api/.env            # PORT=3000, DATABASE_URL=..., nunca en el repositorio
```

**4. Ejecutarla como servicio** para que arranque sola y se reinicie si falla. Fichero `/etc/systemd/system/api.service`:

```ini
[Unit]
Description=API Node.js
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/opt/api
EnvironmentFile=/opt/api/.env
ExecStart=/usr/bin/node server.js
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now api
systemctl status api
```

**5. Configurar Nginx como proxy inverso.** Fichero `/etc/nginx/sites-available/api`:

```nginx
server {
    listen 80;
    server_name api.mitienda.es;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/api /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

**6. Apuntar el dominio y activar HTTPS.** Se crea en el DNS un registro `A` de `api.mitienda.es` hacia la IP pública de la instancia y se obtiene un certificado gratuito de **Let's Encrypt**:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d api.mitienda.es
```

!!! note "Lo que ahora es responsabilidad tuya"

    En una VM eres el administrador: actualizaciones de seguridad del sistema, copias de seguridad, monitorización, renovación de certificados (certbot la automatiza) y escalado. Es exactamente lo que un PaaS hace por ti.

#### 8.3. PaaS: despliegue desde un repositorio Git

Con un **PaaS** basta con conectar el repositorio: la plataforma detecta el lenguaje, instala las dependencias, construye la aplicación, la ejecuta y le da una URL con HTTPS.

Ejemplo con **Render** para una API de Node.js:

1. Subir el código a GitHub. El `package.json` debe tener un script `start` y la aplicación debe escuchar en el puerto que indique la variable de entorno `PORT`:

    ```javascript
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`API escuchando en ${port}`));
    ```

2. En Render, crear un **Web Service** a partir del repositorio.
3. Indicar el comando de construcción (`npm ci`) y el de inicio (`npm start`).
4. Añadir las **variables de entorno** (por ejemplo, `DATABASE_URL`) en el panel, nunca en el código.
5. Desplegar. Cada `git push` a la rama principal genera un nuevo despliegue automático.

El mismo flujo existe en **Azure App Service**, **AWS Elastic Beanstalk**, **Google App Engine**, **Heroku** o **DigitalOcean App Platform**.

| Ventajas del PaaS | Limitaciones |
|---|---|
| Despliegue en minutos sin administrar servidores | Menos control sobre el sistema operativo y el software instalado |
| HTTPS, escalado y registros incluidos | En los planes gratuitos, el servicio puede «dormirse» tras un tiempo sin tráfico y tardar en responder la primera vez |
| Despliegue automático con cada `git push` | Coste mayor que una VM a igualdad de recursos |

> **Aplicación «twelve-factor»:** para funcionar bien en un PaaS, la aplicación debe leer la configuración de **variables de entorno**, no guardar archivos en el disco local (usar almacenamiento de objetos), escribir sus registros en la salida estándar y poder ejecutarse en varias copias a la vez.

#### 8.4. Contenedores en la nube

Si la aplicación ya está empaquetada en una **imagen Docker** (ver el [Anexo 1 - Docker](../../A1/teoria/A1-1-Docker.md)), se puede ejecutar en la nube **exactamente igual que en tu equipo**. Es la forma más portable de desplegar: la misma imagen funciona en cualquier proveedor.

```mermaid
flowchart LR
    A[Código + Dockerfile] -->|docker build| B[Imagen]
    B -->|docker push| C[(Registro de imágenes<br/>Docker Hub, ECR, ACR, GHCR)]
    C --> D[Servicio de contenedores<br/>Cloud Run, Container Apps, ECS]
    D --> E[URL pública con HTTPS]
```

Pasos generales:

```bash
docker build -t mi-api:1.0 .
docker tag mi-api:1.0 ghcr.io/usuario/mi-api:1.0
docker push ghcr.io/usuario/mi-api:1.0
```

Después, el servicio de contenedores del proveedor descarga la imagen del registro y la ejecuta. Por ejemplo, en Google Cloud Run:

```bash
gcloud run deploy mi-api --image=ghcr.io/usuario/mi-api:1.0 --region=europe-southwest1 --allow-unauthenticated
```

Opciones según la complejidad:

| Nivel | Servicios | Uso |
|---|---|---|
| **Contenedores serverless** | Google Cloud Run, Azure Container Apps, AWS App Runner | Ejecutar uno o varios contenedores sin gestionar servidores; escalan a cero |
| **Orquestadores gestionados sencillos** | AWS ECS con Fargate | Varios servicios en contenedores con más control |
| **Kubernetes gestionado** | Amazon EKS, Azure AKS, Google GKE | Arquitecturas grandes de microservicios; requiere formación específica |

---

### 9. Automatización e introducción a DevOps

**DevOps** es una cultura y un conjunto de prácticas que unen el desarrollo (*Dev*) y la operación de sistemas (*Ops*) para publicar software **con más frecuencia y menos errores**. Sus herramientas clave son la automatización desde la línea de comandos, la **infraestructura como código** y la **integración y entrega continuas (CI/CD)**.

#### 9.1. CLI de los proveedores

Todo lo que se hace en la consola web se puede hacer desde la **línea de comandos**, lo que permite automatizarlo en scripts:

| Proveedor | CLI | Configuración inicial | Ejemplo |
|---|---|---|---|
| AWS | `aws` | `aws configure` | `aws ec2 describe-instances --region eu-south-2` |
| Azure | `az` | `az login` | `az vm list -o table` |
| Google Cloud | `gcloud` | `gcloud init` | `gcloud compute instances list` |

Ejemplo en Azure: crear un grupo de recursos y una máquina virtual Ubuntu con claves SSH, y borrarlo todo al terminar:

```bash
az login
az group create --name rg-practica --location spaincentral
az vm create --resource-group rg-practica --name vm-web \
    --image Ubuntu2204 --size Standard_B1s \
    --admin-username alumno --generate-ssh-keys
az vm open-port --resource-group rg-practica --name vm-web --port 80
az group delete --name rg-practica --yes --no-wait     # Elimina todos los recursos del grupo
```

!!! tip "Grupos de recursos para las prácticas"

    En Azure, crea todos los recursos de una práctica dentro de un mismo **grupo de recursos**. Al terminar, borrar el grupo elimina todo de una vez y evitas olvidar recursos que generan costes.

#### 9.2. Infraestructura como código (introducción a Terraform)

La **infraestructura como código** (*IaC*) consiste en describir los servidores, redes, bases de datos y permisos en **ficheros de texto** en lugar de crearlos a mano en la consola.

Ventajas:

- **Reproducible:** el mismo código crea entornos idénticos (desarrollo, pruebas y producción).
- **Versionable:** los cambios de infraestructura se guardan en Git y se revisan como el código.
- **Documentada:** el código describe exactamente qué existe.
- **Reversible:** se puede destruir y recrear todo con un comando.

**Terraform** (y su alternativa de código abierto **OpenTofu**) es la herramienta de IaC más extendida y funciona con todos los proveedores. Se escribe en un lenguaje declarativo llamado **HCL**: se indica **qué** se quiere, no cómo crearlo.

Ejemplo `main.tf` que crea un *bucket* en AWS:

```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "eu-south-2"   # Europa (España)
}

resource "aws_s3_bucket" "fotos" {
  bucket = "fotos-tienda-clase-2026"

  tags = {
    proyecto = "tienda"
    entorno  = "pruebas"
  }
}
```

Flujo de trabajo:

```mermaid
flowchart LR
    A[Escribir .tf] --> B[terraform init<br/>descarga el proveedor]
    B --> C[terraform plan<br/>muestra qué va a cambiar]
    C --> D[terraform apply<br/>crea o modifica]
    D --> E[terraform destroy<br/>elimina todo]
```

```bash
terraform init
terraform plan
terraform apply
terraform destroy
```

Terraform guarda en un fichero de **estado** (`terraform.tfstate`) lo que ha creado. Este fichero puede contener datos sensibles: **no se sube al repositorio** y, en equipos de trabajo, se guarda en un almacenamiento remoto compartido.

#### 9.3. CI/CD con GitHub Actions

- **Integración continua (CI):** cada vez que se sube código, se **compila y se ejecutan las pruebas** automáticamente para detectar errores cuanto antes.
- **Entrega o despliegue continuo (CD):** si las pruebas pasan, la aplicación se **publica automáticamente** en el entorno de pruebas o de producción.

```mermaid
flowchart LR
    A[git push] --> B[Instalar dependencias]
    B --> C[Pruebas y análisis]
    C -->|fallan| X[Aviso al equipo<br/>no se despliega]
    C -->|pasan| D[Construir]
    D --> E[Desplegar en la nube]
```

**GitHub Actions** ejecuta estos procesos (*workflows*) en servidores de GitHub. Se definen en ficheros YAML dentro de la carpeta `.github/workflows/` del repositorio.

Ejemplo: probar y publicar una web hecha con Vite en GitHub Pages cada vez que se sube código a `main`:

```yaml
# .github/workflows/deploy.yml
name: Pruebas y despliegue

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - uses: actions/deploy-pages@v4
```

Conceptos clave:

| Concepto | Significado |
|---|---|
| `on` | Evento que lanza el workflow: `push`, `pull_request`, una hora programada… |
| `jobs` | Trabajos que se ejecutan; con `needs` se indica el orden |
| `runs-on` | Sistema operativo de la máquina que ejecuta el trabajo |
| `steps` | Pasos: acciones reutilizables (`uses`) o comandos (`run`) |
| **Secrets** | Contraseñas y claves guardadas cifradas en *Settings → Secrets and variables → Actions*, que se usan como `${{ secrets.NOMBRE }}` |

!!! warning "Credenciales en CI/CD"

    Las claves para desplegar en la nube se guardan **siempre** como *secrets* del repositorio, nunca en el fichero YAML. Mejor aún, los grandes proveedores permiten que GitHub Actions se autentique con **OIDC**, sin guardar ninguna clave permanente.

---

### 10. Resumen final

- La nube ofrece recursos informáticos por Internet, bajo demanda, elásticos y con pago por uso; aporta rapidez y escalabilidad, pero conlleva riesgos de dependencia del proveedor, costes inesperados y errores de configuración.
- Los modelos IaaS, PaaS, SaaS y FaaS reparten de forma distinta el trabajo y la responsabilidad entre proveedor y cliente; los datos y los permisos son siempre responsabilidad del cliente.
- AWS, Azure y Google Cloud ofrecen servicios equivalentes de cómputo, almacenamiento, bases de datos y red organizados en regiones y zonas de disponibilidad; Vercel, Netlify, Render o DigitalOcean simplifican el despliegue para desarrolladores.
- La seguridad se basa en IAM con mínimo privilegio y MFA, claves SSH, grupos de seguridad restrictivos, cifrado y cumplimiento del RGPD; los costes se controlan con calculadoras, alertas de presupuesto, etiquetas y eliminando lo que no se usa.
- Una aplicación web se puede desplegar como web estática, en una VM, en un PaaS o en contenedores, y su infraestructura y despliegue se automatizan con la CLI, Terraform y CI/CD con GitHub Actions.

---

### 11. Referencias

- [Definición de cloud computing del NIST (SP 800-145)](https://csrc.nist.gov/pubs/sp/800/145/final)
- [Documentación de AWS (en español)](https://docs.aws.amazon.com/es_es/)
- [Documentación de Microsoft Azure (en español)](https://learn.microsoft.com/es-es/azure/)
- [Documentación de Google Cloud (en español)](https://cloud.google.com/docs?hl=es)
- [Modelo de responsabilidad compartida de AWS](https://aws.amazon.com/es/compliance/shared-responsibility-model/)
- [Azure for Students](https://azure.microsoft.com/es-es/free/students/)
- [GitHub Student Developer Pack](https://education.github.com/pack)
- [Documentación de Terraform](https://developer.hashicorp.com/terraform/docs)
- [Documentación de GitHub Actions (en español)](https://docs.github.com/es/actions)
- [The Twelve-Factor App (en español)](https://12factor.net/es/)
- [Agencia Española de Protección de Datos: guías y herramientas](https://www.aepd.es/guias-y-herramientas)

**Fecha de actualización:** 30/11/2026
