# Sistema de Gestión Académica - Frontend

Aplicación web desarrollada en React con TypeScript para la gestión de alumnos, materias y notas.

## Tecnologías

- React 18
- TypeScript
- Axios
- React Router
- CSS3

## Variables de Entorno

La aplicación utiliza las siguientes variables de entorno:

```
REACT_APP_API_URL=http://localhost:8080
```

Puede modificar el archivo `.env` para cambiar la URL del backend.

## Requisitos Previos

- Node.js 18+ y npm
- Docker (para despliegue con contenedor)
- Backend ejecutándose en `http://localhost:8080`

## Ejecución con Docker (Requerido para la prueba técnica)

```bash
# 1. Construir la imagen
docker build -t students-frontend .

# 2. Ejecutar el contenedor
docker run -p 3000:80 -e REACT_APP_API_URL=http://host.docker.internal:8080 students-frontend
```

La aplicación estará disponible en `http://localhost:3000`

**Nota:** Se usa `host.docker.internal:8080` para que el contenedor Docker pueda acceder al backend que corre localmente en la máquina.

### Alternativa con docker-compose

```bash
# 1. Levantar el servicio
docker-compose up -d

# 2. Verificar que el contenedor esté corriendo
docker-compose ps
```

## Ejecución Local (Desarrollo)

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar la aplicación
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## Detener la Aplicación Docker

```bash
# Con docker-compose
docker-compose down

# Con docker run
docker stop <container-id>
```

## Funcionalidades

### Gestión de Alumnos
- ✅ Listar alumnos activos
- ✅ Crear nuevo alumno
- ✅ Editar alumno existente
- ✅ Eliminar alumno (desactivación lógica)

### Gestión de Materias
- ✅ Listar materias activas
- ✅ Crear nueva materia
- ✅ Editar materia existente
- ✅ Eliminar materia (desactivación lógica)

### Gestión de Notas
- ✅ Registrar nota para un alumno en una materia
- ✅ Listar notas por alumno
- ✅ Selección de alumnos y materias (incluye inactivos para consulta histórica)

## Estructura del Proyecto

```
src/
├── components/
│   ├── Common/          # Componentes reutilizables (Toast, Loading, EmptyState)
│   ├── Grades/          # Gestión de notas
│   ├── Layout/          # Navbar
│   ├── Students/        # Gestión de alumnos
│   └── Subjects/        # Gestión de materias
├── services/            # Servicios API (Axios)
├── styles/              # Estilos globales
└── types/               # Tipos TypeScript
```


## Notas Técnicas

- La aplicación usa desactivación lógica (soft delete) para alumnos y materias
- Las notas históricas se mantienen incluso si el alumno o materia están inactivos
- La conexión con el backend se configura mediante variables de entorno
- El proyecto está optimizado para producción con build de React

