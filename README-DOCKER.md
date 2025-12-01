# 🐳 Configuración Docker - Movie App

Esta aplicación está configurada para ejecutarse fácilmente con Docker Compose.

## 🚀 Inicio Rápido

### Prerrequisitos
- Docker Desktop instalado y ejecutándose
- Docker Compose (incluido en Docker Desktop)

### Ejecutar la aplicación

```bash
docker-compose up --build
```

Este comando:
- ✅ Construye las imágenes de Docker para frontend y backend
- ✅ Inicia ambos servicios automáticamente
- ✅ Configura la red interna para comunicación entre servicios
- ✅ Crea un volumen persistente para la base de datos

### Ejecutar en segundo plano

```bash
docker-compose up -d --build
```

### Detener los servicios

```bash
docker-compose down
```

### Ver logs

```bash
# Todos los logs
docker-compose logs

# Solo frontend
docker-compose logs movieapp-frontend

# Solo backend
docker-compose logs movieapp-api

# Logs en tiempo real
docker-compose logs -f
```

## 🌐 Acceso a la Aplicación

Una vez iniciados los contenedores:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Swagger UI**: http://localhost:5000/swagger

## 📁 Estructura de Servicios

- **movieapp-frontend**: Aplicación React con Vite, servida con Nginx
- **movieapp-api**: API .NET 8.0 con SQLite

## 💾 Persistencia de Datos

La base de datos SQLite se almacena en un volumen Docker llamado `movieapp-db`, por lo que los datos persisten entre reinicios de los contenedores.

## 🔧 Comandos Útiles

### Reconstruir solo un servicio
```bash
docker-compose build movieapp-api
docker-compose build movieapp-frontend
```

### Reiniciar un servicio
```bash
docker-compose restart movieapp-api
docker-compose restart movieapp-frontend
```

### Eliminar todo (incluyendo volúmenes)
```bash
docker-compose down -v
```

## 🐛 Solución de Problemas

### Puerto ya en uso
Si los puertos 3000 o 5000 están ocupados, puedes cambiarlos en `docker-compose.yml`:
```yaml
ports:
  - "3001:80"  # Cambiar 3000 por 3001
```

### Reconstruir desde cero
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

