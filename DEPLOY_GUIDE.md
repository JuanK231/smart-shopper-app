# Guía de Despliegue: Smart Shopper con Next.js y Netlify

Esta guía te llevará paso a paso para subir tu aplicación a GitHub y desplegarla en Netlify, asegurando que las funciones de IA con Genkit funcionen correctamente.

### **Paso 1: Subir tu Proyecto a GitHub**

Primero, necesitas tener tu código en un repositorio de GitHub.

**1. Crea un Repositorio en GitHub:**
   - Ve a [GitHub](https://github.com) e inicia sesión.
   - Haz clic en el botón "**+**" en la esquina superior derecha y selecciona "**New repository**".
   - Dale un nombre (ej. `smart-shopper-app`).
   - Déjalo como **Público** (Public).
   - **Importante:** No inicialices el repositorio con un `README` o `.gitignore` desde la web, ya que tu proyecto ya los tiene.
   - Haz clic en "**Create repository**".

**2. Verifica tu archivo `.gitignore`:**
   El archivo `.gitignore` de tu proyecto ya está correctamente configurado para excluir `node_modules`, los archivos de build y, lo más importante, el archivo `.env` que contiene tus credenciales. No necesitas hacer ninguna modificación.

**3. Inicializa Git y Sube tu Código:**
   Abre una terminal (Git Bash, CMD, o PowerShell) y navega a la carpeta de tu proyecto.

   - **Navega a la carpeta del proyecto:**
     ```bash
     cd C:\Users\PCprincipal\Downloads\smart-shopper
     ```

   - **Inicializa el repositorio de Git localmente:**
     ```bash
     git init -b main
     ```

   - **Agrega todos los archivos al área de preparación (staging):**
     ```bash
     git add .
     ```

   - **Crea tu primer "commit" (un guardado local de tus cambios):**
     ```bash
     git commit -m "Initial commit: Smart Shopper application"
     ```

   - **Conecta tu repositorio local con el que creaste en GitHub:**
     (Reemplaza `YOUR_USERNAME` y `YOUR_REPOSITORY_NAME` con los tuyos)
     ```bash
     git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
     ```

   - **Sube tu código a GitHub:**
     ```bash
     git push -u origin main
     ```
   ¡Felicidades! Tu código ya está seguro en GitHub.

### **Paso 2: Desplegar en Netlify**

Ahora, vamos a conectar tu repositorio de GitHub a Netlify para el despliegue automático.

**1. Crea una cuenta en Netlify:**
   - Ve a [Netlify](https://www.netlify.com/) y regístrate. La opción más sencilla es usar tu cuenta de GitHub para registrarte.

**2. Importa tu Proyecto desde GitHub:**
   - En tu panel de control de Netlify, haz clic en "**Add new site**" y luego selecciona "**Import an existing project**".
   - Elige **GitHub** como tu proveedor de Git.
   - Autoriza a Netlify para que acceda a tus repositorios.
   - Busca y selecciona el repositorio que acabas de subir (`smart-shopper-app`).

**3. Configura los Ajustes de Despliegue:**
   Netlify detectará automáticamente que es un proyecto Next.js y rellenará la configuración por ti. Verifica que sea la siguiente:
   - **Branch to deploy:** `main`
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`

**4. Añade tus Variables de Entorno (Paso Crítico):**
   Esto es para que tu aplicación pueda usar la API de Gemini en producción de forma segura.
   - Antes de lanzar el despliegue, busca la sección de **Environment variables**.
   - Haz clic en "**Add a variable**" o "**New variable**".
   - Copia la clave y el valor de tu archivo `.env` local:
     - **Key:** `GEMINI_API_KEY`
     - **Value:** `AIzaSyABGk8Bk9C6_WZ33iOO7i9bD5tJlLEYHT4` (tu clave secreta)
   - Haz clic en "**Add variable**" para guardarla.

**5. Lanza el Despliegue:**
   - Haz clic en el botón "**Deploy site**".
   - Netlify comenzará el proceso: clonará tu repositorio, instalará las dependencias, ejecutará el comando de build y pondrá tu sitio en línea.
   - Puedes seguir el progreso en los "Deploy logs".

### **Paso 3: ¡Tu App está en Línea!**

Una vez que el despliegue finalice, Netlify te proporcionará una URL pública (ej: `https://nombre-aleatorio.netlify.app`). Tu aplicación "Smart Shopper" estará funcionando en internet.

**Recordatorio Clave:**
- **No** uses la función de "arrastrar y soltar" de Netlify. Tu aplicación no es estática.
- **Nunca** subas tu archivo `.env` a GitHub. El archivo `.gitignore` ya previene esto.
- El único dato que necesitas "copiar" es el valor de tu `GEMINI_API_KEY` a las variables de entorno de Netlify.
