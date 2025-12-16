# 🔐 Guía de Configuración de Firebase Authentication

Esta guía te llevará paso a paso para configurar Firebase Authentication en tu portafolio de gráficos.

## 📋 Requisitos Previos

- Una cuenta de Google (Gmail)
- Navegador web actualizado
- Acceso a internet

---

## 🚀 Paso 1: Crear Proyecto en Firebase

1. **Ir a Firebase Console**
   - Abre tu navegador y ve a: https://console.firebase.google.com/
   - Inicia sesión con tu cuenta de Google

2. **Crear Nuevo Proyecto**
   - Click en **"Agregar proyecto"** o **"Add project"**
   - Nombre del proyecto: `portafolio-graficos` (o el nombre que prefieras)
   - Click en **"Continuar"**

3. **Configurar Google Analytics** (Opcional)
   - Puedes desactivar Google Analytics si no lo necesitas
   - Click en **"Crear proyecto"**
   - Espera unos segundos mientras se crea el proyecto

4. **Acceder al Proyecto**
   - Una vez creado, click en **"Continuar"**
   - Serás redirigido al dashboard del proyecto

---

## 🔑 Paso 2: Habilitar Autenticación con Email/Contraseña

1. **Ir a Authentication**
   - En el menú lateral izquierdo, busca y click en **"Authentication"**
   - Si es la primera vez, click en **"Get started"** o **"Comenzar"**

2. **Habilitar Email/Password**
   - Ve a la pestaña **"Sign-in method"** o **"Método de inicio de sesión"**
   - En la lista de proveedores, busca **"Email/Password"**
   - Click en **"Email/Password"**
   - Activa el switch de **"Enable"** o **"Habilitar"**
   - **NO actives** "Email link (passwordless sign-in)" por ahora
   - Click en **"Save"** o **"Guardar"**

---

## 🌐 Paso 3: Registrar tu Aplicación Web

1. **Agregar App Web**
   - En el dashboard principal, busca el ícono **"</>"** (Web)
   - Click en el ícono web para agregar una aplicación web

2. **Configurar la App**
   - Nombre de la app: `Portafolio Web` (o el nombre que prefieras)
   - **NO marques** "Also set up Firebase Hosting" por ahora
   - Click en **"Register app"** o **"Registrar app"**

3. **Copiar Configuración**
   - Verás un código JavaScript con tu configuración
   - Se verá algo así:

   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyC1234567890abcdefghijklmnopqrstuv",
     authDomain: "portafolio-graficos-12345.firebaseapp.com",
     projectId: "portafolio-graficos-12345",
     storageBucket: "portafolio-graficos-12345.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef1234567890abcdef"
   };
   ```

   - **¡IMPORTANTE!** Copia TODO este objeto `firebaseConfig`
   - Click en **"Continue to console"**

---

## 📝 Paso 4: Actualizar tu Archivo de Configuración

1. **Abrir el archivo de configuración**
   - Abre el archivo: `js/firebase-config.js`

2. **Reemplazar la configuración**
   - Reemplaza el contenido del archivo con tu configuración real
   - Ejemplo:

   ```javascript
   // Firebase Configuration
   export const firebaseConfig = {
       apiKey: "TU_API_KEY_AQUI",
       authDomain: "tu-proyecto.firebaseapp.com",
       projectId: "tu-proyecto",
       storageBucket: "tu-proyecto.appspot.com",
       messagingSenderId: "123456789012",
       appId: "1:123456789012:web:abcdef1234567890"
   };
   ```

3. **Guardar el archivo**
   - Guarda los cambios en `js/firebase-config.js`

---

## 👤 Paso 5: Crear tu Usuario Administrador

1. **Ir a Authentication > Users**
   - En Firebase Console, ve a **Authentication**
   - Click en la pestaña **"Users"** o **"Usuarios"**

2. **Agregar Usuario**
   - Click en **"Add user"** o **"Agregar usuario"**
   - Ingresa tu correo electrónico (ejemplo: `tu@email.com`)
   - Ingresa una contraseña segura (mínimo 6 caracteres)
   - Click en **"Add user"** o **"Agregar usuario"**

3. **Verificar Usuario**
   - Deberías ver tu usuario en la lista
   - Estado: Habilitado (Enabled)

---

## 🌍 Paso 6: Configurar Dominios Autorizados

### Para Desarrollo Local:

1. **Ir a Authentication > Settings**
   - Click en la pestaña **"Settings"** o **"Configuración"**
   - Busca **"Authorized domains"** o **"Dominios autorizados"**

2. **Verificar localhost**
   - `localhost` debería estar ya autorizado por defecto
   - Si no está, agrégalo manualmente

### Para GitHub Pages (Cuando despliegues):

1. **Agregar tu dominio de GitHub Pages**
   - Click en **"Add domain"** o **"Agregar dominio"**
   - Ingresa: `TU-USUARIO.github.io`
   - Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub
   - Click en **"Add"** o **"Agregar"**

   Ejemplo: Si tu usuario es `juanperez`, agrega: `juanperez.github.io`

---

## ✅ Paso 7: Probar la Autenticación

1. **Iniciar servidor local**
   ```powershell
   cd "C:\Users\rober\OneDrive\Escritorio\APPs\Graficos\GraficoMapsPeru\PortfolioGraficos"
   python -m http.server 8080
   ```

2. **Abrir en el navegador**
   - Ve a: http://localhost:8080
   - Deberías ser redirigido automáticamente a `login.html`

3. **Iniciar sesión**
   - Ingresa el correo y contraseña que creaste en el Paso 5
   - Click en **"Iniciar Sesión"**
   - Si todo está correcto, serás redirigido al portafolio

4. **Probar protección de rutas**
   - Navega por el portafolio
   - Intenta acceder a un gráfico
   - Todo debería funcionar correctamente

5. **Probar logout**
   - Click en el botón **"Cerrar Sesión"** en el header
   - Deberías ser redirigido al login

---

## 🔒 Seguridad: Proteger tus Credenciales

### ⚠️ IMPORTANTE: NO subas tu configuración real a GitHub

1. **Crear archivo de configuración local**
   - Crea una copia de `firebase-config.js` llamada `firebase-config.local.js`
   - Este archivo contendrá tus credenciales reales

2. **Actualizar .gitignore**
   - Asegúrate de que `.gitignore` incluya:
   ```
   js/firebase-config.local.js
   ```

3. **Usar variables de entorno en producción**
   - Para GitHub Pages, puedes usar GitHub Secrets
   - O crear el archivo de configuración manualmente después del deploy

---

## 🐛 Solución de Problemas

### Error: "Firebase: Error (auth/invalid-api-key)"
- **Solución**: Verifica que copiaste correctamente el `apiKey` de Firebase Console

### Error: "Firebase: Error (auth/invalid-credential)"
- **Solución**: Verifica que el correo y contraseña sean correctos
- Asegúrate de haber creado el usuario en Firebase Console

### Error: "Firebase: Error (auth/unauthorized-domain)"
- **Solución**: Agrega tu dominio a la lista de dominios autorizados en Firebase Console

### La página no redirige al login
- **Solución**: Asegúrate de estar usando un servidor local (no abras el HTML directamente)
- Verifica que `firebase-config.js` tenga la configuración correcta

### Error de CORS
- **Solución**: Usa un servidor local (Python, Node.js, etc.)
- NO abras los archivos HTML directamente desde el explorador

---

## 📚 Recursos Adicionales

- **Documentación de Firebase Auth**: https://firebase.google.com/docs/auth
- **Consola de Firebase**: https://console.firebase.google.com/
- **Soporte de Firebase**: https://firebase.google.com/support

---

## 🎉 ¡Listo!

Tu portafolio ahora está protegido con Firebase Authentication. Solo los usuarios autorizados podrán acceder a tus visualizaciones de datos.

### Próximos Pasos:

1. ✅ Prueba el login localmente
2. ✅ Agrega más usuarios si es necesario (desde Firebase Console)
3. ✅ Despliega a GitHub Pages
4. ✅ Configura el dominio de GitHub Pages en Firebase

---

**¿Necesitas ayuda?** Revisa la sección de Solución de Problemas o consulta la documentación oficial de Firebase.
