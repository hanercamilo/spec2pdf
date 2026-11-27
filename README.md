<div align="center">

![Spec2PDF Studio Logo](favicons/logo-96.png)

# Spec2PDF Studio - Corporate OpenAPI / Swagger to PDF Generator

**Herramienta web profesional para convertir especificaciones Swagger 2.0 y OpenAPI 3.x (JSON o YAML) en documentación PDF corporativa lista para compartir. Construida en Vanilla JavaScript con motor vectorial pdfmake, modo claro/oscuro, branding personalizable y soporte de proxy local.**

[![Demo en Vivo](https://img.shields.io/badge/Demo-Vivo-brightgreen?style=for-the-badge)](https://spec2pdf.milacho.com)
[![GitHub](https://img.shields.io/badge/GitHub-hanercamilo-181717?style=for-the-badge&logo=github)](https://github.com/hanercamilo)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-hanercamilo-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/hanercamilo)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-hanercamilo-FFDD00?style=for-the-badge&logo=buymeacoffee)](https://buymeacoffee.com/hanercamilo)

</div>

---

## Tabla de Contenidos

- [¿Qué es Spec2PDF Studio?](#qué-es-spec2pdf-studio)
- [Características Principales](#características-principales)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Características Detalladas](#características-detalladas)
- [Ejecución Local con Proxy](#ejecución-local-con-proxy)
- [Casos de Uso](#casos-de-uso)
- [Demo](#demo)

---

## ¿Qué es Spec2PDF Studio?

**Spec2PDF Studio** es una aplicación SPA ligera y sin dependencias de frameworks pensada para equipos de arquitectura y desarrollo que necesitan entregar documentación de APIs en formato PDF con acabado corporativo.

A partir de un archivo `swagger.json`, `openapi.yaml`, una URL o texto pegado directamente, la herramienta resuelve referencias `$ref`, agrupa los endpoints por módulos y genera un PDF vectorial con portada, logo de empresa, tabla de contenido automática, esquemas de seguridad y ejemplos de peticiones y respuestas. Todo el procesamiento ocurre en el navegador para mantener tus especificaciones privadas seguras.

---

## Características Principales

📄 **Motor Vectorial pdfmake** - Genera PDFs descargables con texto seleccionable, tablas con encabezados repetibles y numeración dinámica  
🎨 **Identidad Corporativa** - Personaliza logo (PNG, JPG, WebP o SVG), empresa, etiqueta de clasificación, pie de página y color de marca  
🔗 **Carga Multi-Origen** - Importa desde URL pública, arrastrando un archivo `.json`/`.yaml` o pegando el contenido directamente  
🛡️ **Proxy Local Opcional** - Incluye servidor Node.js sin dependencias para consultar URLs internas sin bloqueos CORS ni errores de SSL autofirmado  
🌗 **Modo Claro y Oscuro** - Interfaz adaptable con persistencia automática de preferencia  
🏷️ **Filtrado por Módulos (Tags)** - Selecciona qué secciones y endpoints incluir en cada entrega  
👁️ **Inspector y Vista Previa PDF** - Explora métricas, distribución de métodos HTTP y previsualiza el PDF antes de descargarlo  
⚙️ **Soporte Swagger 2.0 y OpenAPI 3.x** - Resolución recursiva de `$ref`, `allOf`, `oneOf` y `anyOf` con protección contra ciclos  
🔒 **100% Client-Side** - Tus archivos `swagger.json` se procesan localmente sin enviarse a servidores de terceros  
📱 **Diseño Responsive** - Interfaz limpia optimizada para escritorio, tabletas y pantallas compactas  

---

## Tecnologías Utilizadas

<div align="center">

![Vanilla JavaScript](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![pdfmake](https://img.shields.io/badge/pdfmake-DC2626?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![js-yaml](https://img.shields.io/badge/js--yaml-CB171E?style=flat-square&logo=yaml&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide%20Icons-F56565?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js%20Proxy-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)

</div>

---

## Características Detalladas

### 🔗 Carga Multi-Origen
- **Desde URL**: Carga especificaciones directamente por HTTPS o mediante el proxy local integrado
- **Arrastrar y Soltar**: Soporta archivos `.json`, `.yaml` y `.yml` desde tu equipo
- **Pegar JSON/YAML**: Pestaña directa con formateo automático de JSON y validación inmediata

### 🎨 Identidad Corporativa y Branding
- **Logo de Empresa**: Conversión automática a PNG para incrustar logos PNG, JPG, WebP o SVG en la portada
- **Paleta de Marca**: Presets ejecutivos y selector de color personalizado aplicado a títulos, tablas y acentos
- **Control Documental**: Nombre de organización, etiqueta de clasificación (`CONFIDENCIAL`, `USO INTERNO`, `SOCIOS`, `PÚBLICO`) y pie de página propio

### 📑 Estructura Configurable del PDF
- **Portada Corporativa**: Logo, título de API, versión, especificación, servidor principal, contacto y licencia
- **Tabla de Contenido Automática**: Generada con numeración real de páginas por sección y módulo
- **Servidores y Seguridad**: Tablas dedicadas para entornos base y esquemas de autenticación (JWT, API Key, OAuth2)
- **Payloads Flexibles**: Elige entre vista tabular, ejemplos JSON generados automáticamente o ambos
- **Apéndice de Modelos**: Sección opcional con todos los `components.schemas` / `definitions` documentados

### 🔍 Inspector de API y Vista Previa
- **Resumen Ejecutivo**: Contadores de endpoints activos, módulos, modelos y esquemas de seguridad
- **Buscador Instantáneo**: Filtra endpoints por ruta, resumen o método HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
- **Previsualización Embebida**: Revisa el PDF compilado en vivo antes de descargarlo o abrirlo en una nueva pestaña

---

## Ejecución Local con Proxy

Si necesitas cargar un `swagger.json` alojado en un servidor interno que no expone cabeceras CORS o usa un certificado SSL corporativo, ejecuta el servidor local incluido (requiere Node.js 18+, sin `npm install`):

```bash
node server.mjs
```

1. Abre `http://localhost:3000` en tu navegador.
2. En la pestaña **URL**, activa **Usar proxy local (`/api/proxy`)**.
3. Si el servidor usa un certificado SSL autofirmado, marca **SSL interno** (o inicia con `ALLOW_INSECURE_TLS=1 node server.mjs`).
4. Ingresa la URL de tu `swagger.json` y pulsa **Cargar**.

---

## Casos de Uso

### 🏗️ Arquitectos de Software
- Entrega contratos de API formales para comités de arquitectura y gobierno técnico
- Genera versiones congeladas en PDF por cada release mayor o menor

### 💻 Equipos de Backend e Integración
- Comparte documentación offline con clientes externos, partners y proveedores
- Filtra únicamente los módulos que corresponden a cada integrador

### 📋 Auditorías y Cumplimiento
- Adjunta evidencia documental de endpoints, modelos y esquemas de autenticación con sello de clasificación corporativa

### 🤝 Preventa y Consultoría
- Presenta propuestas técnicas con documentación profesional branded con el logo del cliente o de tu organización

---

## Demo

**Prueba Spec2PDF Studio ahora mismo en:** [https://spec2pdf.milacho.com](https://spec2pdf.milacho.com)

La aplicación está lista para usar directamente desde el navegador sin registro ni instalación. Incluye una API corporativa de ejemplo precargada para probar la generación de PDF al instante.

---

<div align="center">

### 🚀 Document faster. Share cleaner. Build smarter.

**Desarrollado con ❤️ por [hanercamilo](https://github.com/hanercamilo)**

[![GitHub](https://img.shields.io/badge/GitHub-hanercamilo-181717?style=flat-square&logo=github)](https://github.com/hanercamilo) • [![LinkedIn](https://img.shields.io/badge/LinkedIn-hanercamilo-0077B5?style=flat-square&logo=linkedin)](https://linkedin.com/in/hanercamilo) • [![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-hanercamilo-FFDD00?style=flat-square&logo=buymeacoffee)](https://buymeacoffee.com/hanercamilo)

</div>
