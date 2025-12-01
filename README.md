# 🎬 Movie App - Prueba Técnica Fullstack

Aplicación web fullstack para buscar películas usando la API de OMDb y gestionar películas favoritas por usuario.

## 📋 Tecnologías Utilizadas

### Backend
- **.NET 8.0** - Framework principal
- **ASP.NET Core Web API** - API REST
- **Entity Framework Core** - ORM para acceso a datos
- **SQLite** - Base de datos
- **JWT Bearer Authentication** - Autenticación de usuarios
- **BCrypt.Net** - Hash de contraseñas
- **Swagger/OpenAPI** - Documentación de API

### Frontend
- **React 18** - Biblioteca de UI
- **React Router DOM** - Enrutamiento
- **Axios** - Cliente HTTP
- **Vite** - Build tool y dev server
- **CSS3** - Estilos personalizados

## 🚀 Pasos para Ejecutar la Solución

### Prerrequisitos

1. **.NET 8.0 SDK** - [Descargar aquí](https://dotnet.microsoft.com/download/dotnet/8.0)
2. **Node.js 18+** - [Descargar aquí](https://nodejs.org/)
3. **OMDb API Key** - Registrarse en [https://developer.imdb.com/documentation/](https://developer.imdb.com/documentation/)

## 🐳 Ejecución con Docker (Recomendado)

La forma más fácil de ejecutar la aplicación es usando Docker Compose, que levanta ambos servicios (frontend y backend) automáticamente.

### Prerrequisitos para Docker

1. **Docker Desktop** - [Descargar aquí](https://www.docker.com/products/docker-desktop/)
2. **OMDb API Key** - Necesaria para configurar el backend

### Pasos para Ejecutar con Docker

1. **Configurar la API Key de OMDb:**
   - Abrir el archivo `MovieApp.Api/appsettings.json`
   - Reemplazar `YOUR_OMDB_API_KEY_HERE` con tu API key real:
     ```json
     "OmdbApi": {
       "BaseUrl": "http://www.omdbapi.com/",
       "ApiKey": "tu_api_key_aqui"
     }
     ```

2. **Iniciar Docker Desktop** (asegúrate de que esté completamente iniciado)

3. **Construir y ejecutar los contenedores:**
   ```bash
   docker-compose up --build
   ```

   Este comando:
   - Construye las imágenes de Docker para frontend y backend
   - Inicia ambos servicios automáticamente
   - Configura la red interna para comunicación entre servicios
   - Crea un volumen persistente para la base de datos

4. **Acceder a la aplicación:**
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:5000
   - **Swagger UI**: http://localhost:5000/swagger

### Comandos Útiles de Docker

```bash
# Ejecutar en segundo plano
docker-compose up -d --build

# Ver logs
docker-compose logs

# Ver logs de un servicio específico
docker-compose logs movieapp-api
docker-compose logs movieapp-frontend

# Detener los servicios
docker-compose down

# Detener y eliminar volúmenes (elimina la base de datos)
docker-compose down -v

# Reconstruir un servicio específico
docker-compose build movieapp-api
docker-compose build movieapp-frontend
```

### Ventajas de usar Docker

- ✅ No necesitas instalar .NET SDK ni Node.js localmente
- ✅ Configuración automática de la red entre servicios
- ✅ Base de datos persistente en un volumen Docker
- ✅ Entorno consistente entre diferentes máquinas
- ✅ Fácil limpieza: `docker-compose down` elimina todo

## 💻 Ejecución Manual (Sin Docker)

Si prefieres ejecutar los proyectos manualmente sin Docker:

### Configuración del Backend

1. **Navegar al directorio del backend:**
   ```bash
   cd MovieApp.Api
   ```

2. **Configurar la API Key de OMDb:**
   - Abrir el archivo `appsettings.json`
   - Reemplazar `YOUR_OMDB_API_KEY_HERE` con tu API key real:
   ```json
   "OmdbApi": {
     "BaseUrl": "http://www.omdbapi.com/",
     "ApiKey": "tu_api_key_aqui"
   }
   ```

3. **Restaurar dependencias:**
   ```bash
   dotnet restore
   ```

4. **Ejecutar la aplicación:**
   ```bash
   dotnet run
   ```

   El backend estará disponible en: `http://localhost:5000`
   Swagger UI estará disponible en: `http://localhost:5000/swagger`

### Configuración del Frontend

1. **Navegar al directorio del frontend:**
   ```bash
   cd movie-app-frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar la aplicación:**
   ```bash
   npm run dev
   ```

   El frontend estará disponible en: `http://localhost:3000`

## 📁 Estructura del Proyecto

```
.
├── MovieApp.Api/                 # Backend - ASP.NET Core Web API
│   ├── Controllers/              # Controladores de la API
│   │   ├── AuthController.cs     # Autenticación (registro/login)
│   │   ├── MoviesController.cs   # Búsqueda de películas
│   │   └── FavoritesController.cs # Gestión de favoritos
│   ├── Data/                     # Contexto de base de datos
│   │   └── MovieDbContext.cs
│   ├── Models/                   # Modelos y DTOs
│   │   ├── User.cs
│   │   ├── FavoriteMovie.cs
│   │   └── DTOs/
│   ├── Services/                 # Servicios de negocio
│   │   ├── AuthService.cs        # Lógica de autenticación
│   │   ├── MovieService.cs       # Integración con OMDb API
│   │   └── FavoriteService.cs    # Gestión de favoritos
│   ├── Program.cs                # Configuración de la aplicación
│   └── appsettings.json          # Configuración
│
└── movie-app-frontend/           # Frontend - React
    ├── src/
    │   ├── components/           # Componentes reutilizables
    │   │   └── Layout.jsx        # Layout principal con navegación
    │   ├── contexts/             # Context API
    │   │   └── AuthContext.jsx   # Contexto de autenticación
    │   ├── pages/                # Páginas de la aplicación
    │   │   ├── Login.jsx         # Página de inicio de sesión
    │   │   ├── Register.jsx     # Página de registro
    │   │   ├── MovieSearch.jsx  # Búsqueda de películas
    │   │   └── Favorites.jsx     # Lista de favoritos
    │   ├── services/             # Servicios
    │   │   └── api.js            # Cliente HTTP
    │   └── App.jsx               # Componente principal
    └── package.json
```

## 🔑 Funcionalidades

### Backend API

#### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

#### Películas
- `GET /api/movies/search?title={titulo}` - Buscar películas (requiere autenticación)

#### Favoritos
- `GET /api/favorites` - Obtener lista de favoritos del usuario autenticado
- `POST /api/favorites` - Agregar película a favoritos
- `DELETE /api/favorites/{imdbId}` - Eliminar película de favoritos
- `GET /api/favorites/check/{imdbId}` - Verificar si una película es favorita

### Frontend

- **Registro/Login**: Autenticación de usuarios con JWT
- **Búsqueda de Películas**: Campo de búsqueda que consulta la API de OMDb a través del backend
- **Gestión de Favoritos**: Agregar/eliminar películas favoritas
- **Lista de Favoritos**: Visualización de todas las películas favoritas del usuario

## 🏗️ Arquitectura y Decisiones de Diseño

### Backend

1. **Arquitectura en Capas**: Separación clara entre Controllers, Services y Data Access
2. **Principios SOLID**:
   - **Single Responsibility**: Cada servicio tiene una responsabilidad única
   - **Dependency Inversion**: Uso de interfaces para servicios
   - **Open/Closed**: Fácil extensión mediante interfaces
3. **Seguridad**:
   - Contraseñas hasheadas con BCrypt
   - Autenticación JWT con expiración de 24 horas
   - Validación de datos en endpoints
4. **Base de Datos**: SQLite para simplicidad en desarrollo, fácil migración a SQL Server/PostgreSQL

### Frontend

1. **Context API**: Para gestión de estado de autenticación
2. **React Router**: Navegación protegida con rutas privadas
3. **Axios**: Cliente HTTP con interceptores para tokens JWT
4. **Componentes Funcionales**: Uso de hooks modernos de React
5. **Diseño Responsive**: CSS Grid y Flexbox para adaptabilidad

## 🔒 Seguridad

- Las contraseñas se almacenan con hash BCrypt (nunca en texto plano)
- Tokens JWT con expiración
- Validación de entrada en backend
- CORS configurado para el frontend
- La API key de OMDb se mantiene en el backend (nunca expuesta al frontend)

## 📝 Notas Importantes

1. **API Key de OMDb**: Es necesario obtener una API key gratuita en [developer.imdb.com](https://developer.imdb.com/documentation/) y configurarla en `appsettings.json`
2. **Base de Datos**: La base de datos SQLite se crea automáticamente al ejecutar la aplicación
3. **Puertos**: 
   - Backend: `http://localhost:5000`
   - Frontend: `http://localhost:3000`
4. **Token JWT**: Se almacena en localStorage del navegador

## 🚧 Posibles Mejoras Futuras

1. **Backend**:
   - Migraciones de Entity Framework para mejor control de esquema
   - Validación más robusta con FluentValidation
   - Logging estructurado con Serilog
   - Caché de resultados de búsqueda
   - Paginación en búsquedas
   - Rate limiting para prevenir abuso de API
   - Unit tests y integration tests

2. **Frontend**:
   - Manejo de estado global con Redux o Zustand
   - Optimistic UI updates
   - Infinite scroll para resultados
   - Búsqueda con debounce
   - Mejores mensajes de error
   - Loading skeletons
   - Tests con Jest y React Testing Library

3. **General**:
   - CI/CD pipeline
   - Despliegue en cloud (Azure, AWS, etc.)
   - Monitoreo y alertas
   - Documentación API más detallada

## 📄 Licencia

Este proyecto fue creado como parte de una prueba técnica.

## 👤 Juan Camilo Muñoz Giraldo

Desarrollado siguiendo los requisitos de la prueba técnica fullstack.

