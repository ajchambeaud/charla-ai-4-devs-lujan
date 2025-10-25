# UI Planificador Scrum

SPA React + Vite para el tablero de tareas del Planificador Scrum.

## Características

- Tablero de 4 columnas: Backlog, Sprint, En Progreso, Hecho
- Tareas ordenadas por prioridad (número bajo = mayor prioridad, aparece primero)
- Soporte de subtareas con referencia a tarea padre
- Arrastrar y soltar tareas entre columnas
- Crear, editar y eliminar tareas
- Auto-sincronización con backend (consulta cada 2 segundos)
- UI limpia y mínima con Tailwind CSS

## Instalación

```bash
npm install
```

## Ejecutar la UI

¡Asegúrate de que la API REST esté ejecutándose en `http://localhost:3000` primero!

Modo desarrollo:
```bash
npm run dev
```

La UI estará disponible en `http://localhost:5173`

Construir para producción:
```bash
npm run build
npm run preview
```

## Características de Tareas

- **Prioridad**: Las tareas se ordenan por prioridad (1-5, donde 1 es la prioridad más alta)
- **Complejidad**: Indicador visual para complejidad de tarea (1-8)
- **Subtareas**: Cuando una tarea tiene subtareas, solo se muestran las subtareas con referencia al padre
- **Usuarios Asignados**: Muestra iniciales de usuario con especialidad y experiencia al pasar el cursor
- **Arrastrar y Soltar**: Mueve tareas entre columnas arrastrando

## Arquitectura

- **React 18** con TypeScript
- **Vite** para desarrollo rápido y construcción
- **Tailwind CSS** para estilos
- **Sin librería de gestión de estado** - usa hooks de React
- **Proxy de API REST** configurado a `http://localhost:3000`
