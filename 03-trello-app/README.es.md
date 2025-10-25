# Tablero de Tareas Trello con Asistente de Chat IA

Una aplicación de tablero de tareas Next.js con un asistente de chat IA integrado impulsado por Vercel AI SDK. Esto demuestra cómo integrar capacidades de IA directamente en una aplicación web usando respuestas de transmisión y llamadas a herramientas.

## Características

- 📋 Tablero Kanban visual (Backlog → En Progreso → Hecho)
- 🤖 Asistente de chat IA integrado con gestión de tareas en lenguaje natural
- 🔄 Respuestas de IA en tiempo real con transmisión
- 💾 Base de datos SQLite para persistencia
- 👥 Asignación de miembros del equipo con coincidencia de habilidades
- 🛠️ Llamadas a herramientas de IA para operaciones de tareas

## Inicio Rápido

### 1. Configurar Clave API de OpenAI

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
OPENAI_API_KEY=tu_clave_api_de_openai_aqui
```

Obtén tu clave API desde [OpenAI Platform](https://platform.openai.com/api-keys).

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Ejecutar la Aplicación

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver el tablero de tareas.

## Cómo Usar

### Gestión Manual de Tareas

- Haz clic en **"Create Task"** para agregar nuevas tareas manualmente
- **Arrastra y suelta** tareas entre columnas
- Haz clic en cualquier tarea para **editar** sus detalles
- Usa **"Clear All"** para eliminar todas las tareas

### Asistente de Chat IA

El panel de chat integrado a la derecha te permite gestionar tareas usando lenguaje natural:

**Comandos de ejemplo:**
- "List all team members"
- "Create a task to implement user authentication"
- "Show me all current tasks"
- "Assign the authentication task to the backend developer"
- "Move task X to in-progress"
- "Break down the shopping cart feature into smaller tasks"

El asistente de IA tiene acceso a estas herramientas:
- Crear, editar y mover tareas
- Asignar miembros del equipo según sus habilidades
- Establecer complejidad de tareas
- Listar tareas y miembros del equipo
- Crear múltiples tareas relacionadas a la vez

## Cómo Funciona

### Arquitectura

```
┌─────────────────┐         ┌──────────────┐         ┌─────────────┐
│   Chat UI       │ ◄─────► │  Next.js API │ ◄─────► │  SQLite DB  │
│  (AI SDK React) │         │  Route       │         │  (tasks.db) │
└─────────────────┘         │  (AI SDK)    │         └─────────────┘
                            └──────────────┘                ▲
                                    │                       │
                                    │                       │
                                    ▼                       │
                            ┌──────────────┐                │
                            │  OpenAI API  │                │
                            │  (GPT-4)     │                │
                            └──────────────┘                │
                                                            │
┌─────────────────┐                                         │
│   Board UI      │ ◄───────────────────────────────────────┘
│   (polling)     │         (Comparte la misma base de datos)
└─────────────────┘
```

### Sincronización en Tiempo Real

- **Chat IA**: Usa respuestas de transmisión con llamadas a herramientas vía AI SDK
- **UI del Tablero**: Consulta la base de datos cada 2 segundos para actualizaciones
- **Estado Compartido**: Ambas interfaces actualizan la misma base de datos SQLite

### Implementación de Herramientas IA

La aplicación usa la característica de llamadas a herramientas del Vercel AI SDK para dar al asistente de IA acceso a operaciones de gestión de tareas. Las herramientas se definen usando esquemas Zod y se ejecutan del lado del servidor.

## Estructura del Proyecto

```
trello-app/
├── app/                    # Directorio de aplicación Next.js
│   ├── api/
│   │   ├── chat/          # Endpoint de transmisión de chat IA
│   │   └── tasks/         # Endpoints CRUD de tareas
│   └── page.tsx           # UI principal del tablero con chat
├── components/            # Componentes React
│   ├── ChatBox.tsx        # Interfaz de chat IA
│   ├── Column.tsx         # Columna Kanban
│   ├── TaskCard.tsx       # Tarjeta de tarea individual
│   └── TaskModal.tsx      # Modal de edición de tareas
├── lib/                   # Lógica de negocio
│   ├── taskStore.ts       # Interfaz de base de datos SQLite
│   ├── taskActions.ts     # Operaciones de tareas
│   └── tools.ts           # Definiciones de herramientas IA (esquemas Zod)
├── data/
│   └── users.ts           # Datos de miembros del equipo
├── types/                 # Tipos TypeScript
└── tasks.db              # Base de datos SQLite (auto-creada)
```

### Tecnologías Clave

- **Vercel AI SDK**: Respuestas de chat en transmisión y llamadas a herramientas
- **OpenAI GPT-4**: Comprensión de lenguaje natural
- **Next.js 15**: Framework React con App Router
- **SQLite**: Base de datos ligera para persistencia de tareas
- **Zod**: Validación de esquemas para herramientas IA y datos
- **Tailwind CSS 4**: Estilos

## Variables de Entorno

```bash
OPENAI_API_KEY=tu_clave_api_de_openai_aqui
```

**Requerido**: Debes configurar esto para usar el asistente de chat IA.

## Notas de Desarrollo

### Base de Datos

El archivo de base de datos (`tasks.db`) se crea automáticamente en la raíz del proyecto cuando ejecutas la aplicación por primera vez.

### Llamadas a Herramientas IA

Las herramientas se definen en `lib/tools.ts` usando esquemas Zod. El AI SDK automáticamente:
1. Envía definiciones de herramientas a OpenAI
2. Analiza llamadas a herramientas desde la respuesta de IA
3. Ejecuta las herramientas del lado del servidor
4. Envía resultados de vuelta a la IA

### Polling vs Tiempo Real

Esta demo usa polling (cada 2 segundos) por simplicidad. En producción, podrías querer usar:
- WebSockets
- Server-Sent Events (SSE)
- React Server Components con transmisión

## Scripts

- `npm run dev` - Iniciar servidor de desarrollo (puerto 3000)
- `npm run build` - Construir para producción
- `npm run start` - Iniciar servidor de producción

## Proyectos Relacionados

- **trello-app-mcp**: Versión de servidor MCP sin chat integrado
  - Usa Model Context Protocol en lugar de IA integrada
  - Funciona con Claude Desktop
  - Soporta transportes stdio y HTTP

## Licencia

MIT
