# API REST Planificador Scrum

Una API REST mínima para gestión de tareas scrum construida con NestJS y SQLite.

## Características

- Operaciones CRUD para tareas
- Campos de tareas: descripción, complejidad (1-8), prioridad (1-5), padre (para subtareas), estado, usuario asignado
- Estados de tareas: backlog, sprint, en progreso, hecho
- Base de datos SQLite para persistencia
- Usuarios predefinidos para asignación

## Instalación

```bash
npm install
```

## Ejecutar la API

Modo desarrollo con auto-recarga:
```bash
npm run dev
```

Modo producción:
```bash
npm run build
npm run start:prod
```

La API estará disponible en `http://localhost:3000`

## Endpoints de la API

### Tareas

**Obtener todas las tareas**
```
GET /tasks
```

**Obtener tarea por ID**
```
GET /tasks/:id
```

**Crear tarea**
```
POST /tasks
Content-Type: application/json

{
  "description": "Implementar autenticación de usuario",
  "complexity": 5,
  "priority": 3,
  "status": "backlog",
  "assignedUserId": "1",
  "parentId": null
}
```

**Actualizar tarea**
```
PUT /tasks/:id
Content-Type: application/json

{
  "status": "in progress",
  "assignedUserId": "2"
}
```

**Eliminar tarea**
```
DELETE /tasks/:id
```

### Usuarios

**Obtener todos los usuarios**
```
GET /users
```

## Modelos de Datos

### Tarea (Task)
- `id` (string) - UUID auto-generado
- `description` (string, requerido) - Descripción de la tarea
- `complexity` (number, 1-8, opcional) - Complejidad de la tarea
- `priority` (number, 1-5, opcional) - Prioridad de la tarea
- `parentId` (string, opcional) - ID de tarea padre para subtareas
- `status` (string) - Uno de: backlog, sprint, in progress, done
- `assignedUserId` (string, opcional) - ID del usuario asignado

### Usuario (User)
- `id` (string)
- `name` (string)
- `initials` (string)
- `years_experience` (number) - Años de experiencia profesional
- `specialty` (array) - Especialidades: frontend, backend, fullstack, devops

## Usuarios Predefinidos

La API incluye 5 usuarios predefinidos:
- Alice Johnson (AJ) - 5 años - Frontend, Fullstack
- Bob Smith (BS) - 8 años - Backend, DevOps
- Carol Davis (CD) - 3 años - Frontend
- David Martinez (DM) - 10 años - Fullstack, DevOps
- Emma Wilson (EW) - 6 años - Backend, Fullstack

## Base de Datos

Archivo de base de datos SQLite: `tasks.db` (auto-creado en la primera ejecución)
