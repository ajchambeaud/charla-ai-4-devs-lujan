# Planificador Scrum

Un sistema completo de gestión de tareas scrum con API REST, UI React y Sistema de Planificación Multi-Agente.

## Estructura del Proyecto

```
scrum-planner/
├── rest-api/          # API REST NestJS con SQLite
├── ui/                # SPA React + Vite
└── scrum-agent/       # Sistema de Planificación Multi-Agente (CrewAI)
```

## Inicio Rápido

### 1. Iniciar la API REST

```bash
cd rest-api
npm install
npm run dev
```

La API se ejecutará en `http://localhost:3000`

### 2. Iniciar la UI

En una terminal separada:

```bash
cd ui
npm install
npm run dev
```

La UI se ejecutará en `http://localhost:5173`

### 3. Abrir en el navegador

Navega a `http://localhost:5173` y ¡comienza a gestionar tareas!

### 4. (Opcional) Ejecutar el Sistema Multi-Agente

Automatiza la planificación de sprint con agentes de IA:

```bash
cd scrum-agent
pipenv install
cp .env.example .env
# Agrega tu OPENAI_API_KEY a .env
pipenv run python main.py
```

¡Observa 5 agentes especializados planificar tu sprint automáticamente!

## Características

### Sistema Principal
- **Tablero de 4 columnas**: Backlog → Sprint → En Progreso → Hecho
- **Ordenamiento de tareas**: Tareas ordenadas por prioridad (1-5, donde 1 es la más alta)
- **Subtareas**: Crear relaciones padre-hijo entre tareas
- **Seguimiento de complejidad**: Estimar complejidad de tareas (1-8, Fibonacci)
- **Asignación de usuarios**: Asignar tareas a miembros del equipo con diferentes especialidades
- **Arrastrar y soltar**: Mover tareas entre columnas
- **Sincronización en tiempo real**: La UI consulta el backend cada 2 segundos
- **Almacenamiento persistente**: Base de datos SQLite

### Sistema Multi-Agente (¡NUEVO!)
- **Planificación autónoma**: Agentes de IA planifican tu sprint completo
- **5 agentes especializados**: Product Owner, Creador de Tareas, Analizador, Divisor, Gestor Scrum
- **Pipeline secuencial**: Observa a los agentes trabajar juntos paso a paso
- **Asignación inteligente**: Tareas emparejadas con habilidades y experiencia de desarrolladores
- **Demo educativa**: Aprende cómo funcionan los sistemas multi-agente

## Documentación

- [Documentación de API REST](./rest-api/README.md)
- [Documentación de UI](./ui/README.md)
- [Documentación del Sistema Multi-Agente](./scrum-agent/README.md)

## Stack Tecnológico

### Backend
- NestJS
- SQLite con better-sqlite3
- TypeScript

### Frontend
- React 18
- Vite
- Tailwind CSS
- TypeScript

### Agentes IA
- Python 3.10+
- CrewAI (Orquestación multi-agente)
- OpenAI API (LLM provider)
- Patrón de Pipeline Secuencial
