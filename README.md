# 🌐 Portafolio de Gráficos - Visualización de Datos

Sitio web profesional para mostrar visualizaciones de datos interactivas y gráficos.

## 📊 Gráficos Incluidos

### Mapa de Perú - Casos Atendidos por Departamento
- **Tipo:** Mapa Choropleth Interactivo
- **Tecnología:** Plotly.js
- **Datos:** 24 departamentos del Perú
- **Características:**
  - Tooltips interactivos
  - 6 rangos de colores
  - Descarga como imagen de alta resolución
  - Responsive design

## 🚀 Ver Localmente

### Opción 1: Servidor Python (Recomendado)

```powershell
# Navegar al directorio del portafolio
cd "C:\Users\rober\OneDrive\Escritorio\APPs\Graficos\GraficoMapsPeru\PortfolioGraficos"

# Iniciar servidor local
python -m http.server 8080

# Abrir en el navegador
# http://localhost:8080
```

### Opción 2: Otros Servidores

```powershell
# Con Node.js (si tienes instalado)
npx http-server -p 8080

# Con PHP (si tienes instalado)
php -S localhost:8080
```

## 🔐 Autenticación

El portafolio está protegido con Firebase Authentication para controlar el acceso.

### Configuración Inicial

1. **Sigue la guía de configuración**: [FIREBASE_SETUP.md](FIREBASE_SETUP.md)
2. Crea tu proyecto en Firebase Console
3. Configura las credenciales en `js/firebase-config.js`
4. Crea tu usuario administrador

### Uso

- **Login**: Al acceder al portafolio, serás redirigido a la página de login
- **Logout**: Click en el botón "Cerrar Sesión" en el header
- **Protección**: Todas las páginas requieren autenticación

Para más detalles, consulta la [Guía Completa de Configuración](FIREBASE_SETUP.md).

## 📁 Estructura del Proyecto

```
PortfolioGraficos/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos globales
├── graficos/
│   ├── mapa-peru.html      # Página del mapa de Perú
│   └── mapa-peru/
│       ├── config.js       # Configuración del mapa
│       ├── mapa.js         # Lógica del mapa
│       ├── estilos.css     # Estilos del mapa
│       └── peru_departamentos.geojson  # Datos geográficos
└── README.md               # Este archivo
```

## 🎨 Características del Diseño

- ✨ Diseño moderno y profesional
- 📱 Completamente responsive
- 🎭 Animaciones suaves
- 🌈 Paleta de colores cuidadosamente seleccionada
- ⚡ Optimizado para rendimiento

## 🌍 Desplegar en GitHub Pages

### Paso 1: Crear Repositorio en GitHub

1. Ve a [github.com](https://github.com) y crea una cuenta (si no tienes)
2. Crea un nuevo repositorio (botón "New repository")
3. Nombre sugerido: `portafolio-graficos`
4. Marca como "Public"
5. Click en "Create repository"

### Paso 2: Subir Archivos

```powershell
# Inicializar Git en el directorio del portafolio
cd "C:\Users\rober\OneDrive\Escritorio\APPs\Graficos\GraficoMapsPeru\PortfolioGraficos"
git init

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Initial commit: Portfolio website"

# Conectar con GitHub (reemplaza TU-USUARIO con tu nombre de usuario)
git remote add origin https://github.com/TU-USUARIO/portafolio-graficos.git

# Subir archivos
git branch -M main
git push -u origin main
```

### Paso 3: Activar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Click en "Settings" (Configuración)
3. En el menú lateral, click en "Pages"
4. En "Source", selecciona "main" branch
5. Click en "Save"
6. ¡Espera 1-2 minutos y tu sitio estará en línea!

Tu sitio estará disponible en: `https://TU-USUARIO.github.io/portafolio-graficos/`

## ➕ Agregar Nuevos Gráficos

### 1. Crear el Gráfico

Crea tu nuevo gráfico en la carpeta `graficos/`:

```
graficos/
└── nuevo-grafico/
    ├── index.html
    ├── script.js
    └── styles.css
```

### 2. Actualizar la Galería

Edita `index.html` y agrega una nueva card en la sección `.graphics-grid`:

```html
<article class="graphic-card">
    <div class="card-image">
        <div class="card-overlay">
            <a href="graficos/nuevo-grafico/index.html" class="card-link">
                <svg>...</svg>
                Ver Gráfico
            </a>
        </div>
        <div class="card-preview">
            <!-- Tu preview aquí -->
        </div>
    </div>
    <div class="card-content">
        <div class="card-tags">
            <span class="tag">Tipo de Gráfico</span>
        </div>
        <h3 class="card-title">Título del Gráfico</h3>
        <p class="card-description">Descripción breve</p>
    </div>
</article>
```

### 3. Agregar Botón de Regreso

En tu nuevo gráfico, agrega el botón para volver:

```html
<a href="../../index.html" class="back-button">
    <svg>...</svg>
    Volver al Portafolio
</a>
```

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura
- **CSS3** - Estilos y animaciones
- **JavaScript** - Interactividad
- **Plotly.js** - Visualizaciones de datos
- **Google Fonts** - Tipografía (Inter)

## 📝 Notas Importantes

- ⚠️ **NO abras** `index.html` directamente haciendo doble clic
- ✅ **SÍ usa** un servidor local (Python, Node.js, etc.)
- 🔒 Los archivos GeoJSON requieren servidor por políticas CORS
- 🌐 En producción (GitHub Pages) funcionará sin servidor local

## 📧 Contacto

Para personalizar la información de contacto, edita la sección `#contacto` en `index.html`.

---

**¡Tu portafolio está listo para ser compartido con el mundo! 🚀**
