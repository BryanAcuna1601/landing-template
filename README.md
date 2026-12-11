# Landing Page — Plantilla React + Vite

Landing page construida con **React** y **Vite**, centralizada desde `src/data/siteConfig.js`, con formulario de contacto conectado de forma independiente a **Web3Forms** (envío de correo) y **Google Sheets** mediante **Google Apps Script** (registro de contactos).

## Características principales

- Configuración rápida de marca, textos, servicios, testimonios, preguntas frecuentes, datos de contacto, WhatsApp y pie de página desde `src/data/siteConfig.js`.
- Formulario de contacto con protección anti-spam (*honeypot* con `botcheck`), envío paralelo a Web3Forms y Google Sheets, y confirmación de estado al usuario.
- Variables de entorno con prefijo `VITE_*` listas para desarrollo local y despliegue en **Vercel**.

## Requisitos previos

- **Node.js** (versión LTS recomendada)
- Cuenta y clave de acceso en [Web3Forms](https://web3forms.com/)
- Hoja de cálculo en Google Sheets y proyecto en [Google Apps Script](https://script.google.com/)
- Cuenta en [Vercel](https://vercel.com/) (opcional para despliegue)

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto (puedes tomar como base `.env.example`) y configura las mismas variables en **Vercel > Settings > Environment Variables**. Escribe cada valor en **texto plano una sola vez**, sin comillas, corchetes `[...]` ni paréntesis `(...)`:

```env
VITE_WEB3FORMS_ACCESS_KEY=tu_access_key_aqui
VITE_GOOGLE_SHEET_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec
VITE_SITE_URL=https://tu-dominio-o-vercel-url.app
```

- `VITE_WEB3FORMS_ACCESS_KEY`: clave pública de Web3Forms utilizada por `sendToEmail` para enviar los correos del formulario.
- `VITE_GOOGLE_SHEET_URL`: URL de aplicación web terminada en `/exec` publicada en Google Apps Script, utilizada por `sendToSheet` para registrar datos en la hoja (por ejemplo, `Contactos`).
- `VITE_SITE_URL`: URL base pública del sitio (sin `/` al final), útil para futuras configuraciones de SEO, etiquetas canónicas, metadatos o dominios.

> Cada vez que agregues o modifiques variables de entorno en Vercel, lanza un **Redeploy** en **Production** para que Vite las inyecte en el nuevo *build*.

## Configuración de Google Sheets y Google Apps Script

1. Crea tu hoja de cálculo en Google Sheets y asegúrate de tener definida la pestaña destino (por ejemplo, `Contactos`).
2. Entra a **Extensiones > Apps Script** y programa la función `doPost(e)` para recibir el cuerpo JSON enviado por el formulario y registrar los campos en la hoja.
3. Haz clic en **Implementar > Nueva implementación**, selecciona el tipo **Aplicación web**, ajusta **Ejecutar como** y **Quién tiene acceso** según tus necesidades y copia la URL generada que termina en `/exec`.
4. Pega esa URL en `VITE_GOOGLE_SHEET_URL` (en `.env` local y en Vercel).
5. Si modificas el código en Apps Script más adelante, ve a **Implementar > Administrar implementaciones**, edita la implementación activa y publica una **Nueva versión** para que los cambios entren en vigor.

## Estructura del proyecto

- `src/data/siteConfig.js`: configuración general del sitio y lectura de variables `VITE_*` (`accessKey` y `sheetUrl`).
- `src/components/.../Contact.jsx` (o tu componente de contacto): interfaz del formulario, validación, *honeypot* y funciones independientes de envío (`sendToEmail` y `sendToSheet`).
- `.env.example`: plantilla de ejemplo para las variables de entorno (sin secretos ni URLs reales).

## Instalación y comandos

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar el build de producción
npm run preview
```

## Buenas prácticas

- Nunca subas tu archivo `.env` real con claves o URLs de producción al repositorio; mantén `.env` ignorado en `.gitignore` y usa `.env.example` como referencia.
- Recuerda que las variables con prefijo `VITE_*` quedan incluidas en el código del cliente durante el *build*, por lo que no deben usarse para secretos privados.