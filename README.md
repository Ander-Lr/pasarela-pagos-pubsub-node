# Pasarela de Pagos - Integración con PayPal y PayPhone

## Descripción

Este proyecto es una aplicación web y API REST desarrollada en Node.js y Express. Integra pasarelas de pago (PayPal y PayPhone) en sus entornos de prueba (Sandbox). 

Además, implementa el patrón arquitectónico Publicador/Suscriptor (Pub/Sub) utilizando la clase `EventEmitter` nativa de Node.js. Esto permite manejar de forma asíncrona y desacoplada los distintos eventos del ciclo de vida de un pago.

## Características Principales

* **Integración con PayPal (Sandbox):** Creación y captura de órdenes de pago.
* **Integración con PayPhone (Sandbox):** Preparación de transacciones y generación de links de cobro.
* **Patrón Pub/Sub:** Manejo de eventos de dominio (como `payment.created`, `payment.approved`, `payment.failed`, etc.). Las rutas actúan como publicadores y el worker como consumidor/listener para ejecutar acciones (ej. auditoría o logs).
* **Cliente Web (Frontend):** Interfaz gráfica estática (HTML/CSS/JS) para interactuar fácilmente con los endpoints de la API.

## Requisitos Previos

* Node.js v14 o superior.
* npm (Node Package Manager).
* Credenciales de desarrollo (Sandbox) para PayPal y PayPhone.

## Instalación y Configuración

1. **Instalar las dependencias del proyecto:**
   Abre una terminal en la raíz del proyecto y ejecuta:
   ```bash
   npm install
   ```

2. **Configurar las variables de entorno:**
   Copia el archivo `.env.example` y renómbralo a `.env`:
   ```bash
   cp .env.example .env
   ```
   Abre el archivo `.env` e ingresa tus credenciales de Sandbox para PayPal y PayPhone, así como el puerto donde se ejecutará el servidor.

## Uso

Para iniciar el servidor en entorno de desarrollo, ejecuta:

```bash
npm run dev
```
*(Si no tienes configurado el script `dev`, puedes usar `node src/server.js` o `node server.js` dependiendo de la configuración de tu `package.json`)*.

El servidor estará escuchando por defecto en `http://localhost:3000`. Puedes abrir esta dirección en tu navegador web para interactuar con la interfaz principal de la aplicación y realizar pruebas de pago en los entornos Sandbox. Al realizar los pagos, podrás ver en la consola del servidor los logs generados por el publicador y el consumidor de eventos.

## Estructura del Proyecto

```text
pasarela-mensajes-node
├─ .env.example
├─ package.json
├─ public/                 # Archivos estáticos del frontend
│  ├─ app.js
│  ├─ index.html
│  └─ styles.css
└─ src/                    # Código fuente del backend
   ├─ config/              # Configuración global y variables de entorno
   │  └─ env.js
   ├─ events/              # Implementación del patrón Pub/Sub
   │  ├─ payment.bus.js    # Publicador (Emisor de eventos)
   │  └─ payment.worker.js # Consumidor (Listener de eventos)
   ├─ routes/              # Definición de endpoints de la API
   │  ├─ paypal.routes.js
   │  └─ payphone.routes.js
   ├─ services/            # Lógica de negocio e interacción con APIs de terceros
   │  ├─ paypal.service.js
   │  └─ payphone.service.js
   └─ server.js            # Punto de entrada de la aplicación
```