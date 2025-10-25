# Tablero de Tareas Trello con Servidor MCP

Una aplicación de tablero de tareas Next.js con integración de servidor Model Context Protocol (MCP). Demuestra cómo construir servidores MCP que funcionan tanto con Claude Desktop (transporte stdio) como con clientes web (transporte de transmisión HTTP).

## Características

- 📋 Tablero Kanban visual (Backlog → En Progreso → Hecho)
- 🔄 Sincronización en tiempo real entre UI y clientes MCP
- 🛠️ Gestión de tareas vía herramientas MCP
- 💾 Base de datos SQLite para persistencia
- 👥 Asignación de miembros del equipo con coincidencia de habilidades
- 🔌 Múltiples opciones de transporte (stdio y transmisión HTTP)

## Inicio Rápido

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Ejecutar la Aplicación Web

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver el tablero de tareas.

Puedes crear tareas manualmente, arrastrarlas entre columnas y gestionar el tablero a través de la UI.

## Usando el Servidor MCP

El servidor MCP puede accederse de dos maneras. Elige la opción que se ajuste a tu caso de uso:

### Opción 1: Claude Desktop (Transporte Stdio) - Recomendado

Esta es la configuración de demostración principal usando Claude Desktop con transporte stdio.

#### Configuración

Agrega esta configuración a tu archivo de configuración de Claude Desktop:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "trello-task-board": {
      "command": "/ruta/absoluta/a/trello-app-mcp/run-mcp.sh"
    }
  }
}
```

Reemplaza `/ruta/absoluta/a/trello-app-mcp` con la ruta actual a este directorio.

#### Comenzar a Usar

1. **Reinicia Claude Desktop** para cargar el servidor MCP
2. **Abre la aplicación web** en [http://localhost:3000](http://localhost:3000)
3. **Pregúntale a Claude** para gestionar tus tareas:
   - "List all team members"
   - "Create a task to implement user authentication"
   - "Show me all current tasks"
   - "Assign the authentication task to the backend developer"
   - "Move task X to in-progress"
   - "Break down the shopping cart feature into smaller tasks"
4. **Observa la magia**: ¡Los cambios aparecen en la UI web dentro de 2 segundos!

### Opción 2: Transporte de Transmisión HTTP (Para Clientes Web)

Este transporte alternativo permite clientes basados en web o acceso remoto al servidor MCP.

#### Iniciar el Servidor HTTP

```bash
npm run mcp:http
```

Esto inicia un servidor HTTP en `http://localhost:3001` con:
- **POST /mcp** - Endpoint del protocolo MCP con transmisión HTTP
- **GET /health** - Endpoint de verificación de salud

#### Probar con MCP Inspector

El MCP Inspector es la herramienta oficial de Anthropic para probar y depurar servidores MCP.

**Pasos:**

1. **Inicia el servidor HTTP MCP** (Terminal 1):
   ```bash
   npm run mcp:http
   ```

   Deberías ver:
   ```
   [HTTP] Trello Task Board MCP Server listening on http://localhost:3001
   [HTTP] MCP endpoint: POST http://localhost:3001/mcp
   [HTTP] Health check: GET http://localhost:3001/health
   ```

2. **Inicia la aplicación web** (Terminal 2):
   ```bash
   npm run dev
   ```

3. **Lanza MCP Inspector** (Terminal 3):
   ```bash
   npx @modelcontextprotocol/inspector
   ```

4. **Configura el Inspector**:
   - Selecciona **"HTTP"** como el tipo de transporte
   - Ingresa URL: `http://localhost:3001/mcp`
   - Haz clic en **"Connect"**

5. **Prueba las herramientas**:
   - Navega las herramientas disponibles en la UI del Inspector
   - Prueba `listUsers` para ver miembros del equipo
   - Prueba `createTask` con parámetros:
     ```json
     {
       "description": "Prueba desde Inspector",
       "complexity": 7,
       "status": "backlog"
     }
     ```
   - Revisa la aplicación web - ¡la nueva tarea debería aparecer dentro de 2 segundos!

6. **Verificación rápida de salud** (opcional):
   ```bash
   curl http://localhost:3001/health
   ```

#### Comparación de Transportes

| Característica | Transporte Stdio | Transporte de Transmisión HTTP |
|----------------|-----------------|-------------------------------|
| **Caso de uso** | Claude Desktop, herramientas CLI locales | Clientes web, acceso remoto |
| **Comando** | `npm run mcp` | `npm run mcp:http` |
| **Puerto** | N/A | 3001 (configurable) |
| **Protocolo** | JSON-RPC sobre stdin/stdout | JSON-RPC sobre transmisión HTTP |
| **CORS** | N/A | Habilitado para clientes web |
| **Prioridad de demo** | Principal | Referencia/Alternativa |

## Cómo Funciona

### Arquitectura

```
┌─────────────────┐         ┌──────────────┐         ┌─────────────┐
│  Claude Desktop │ ◄─────► │  MCP Server  │ ◄─────► │  SQLite DB  │
│   (stdio MCP)   │         │  (stdio o    │         │  (tasks.db) │
└─────────────────┘         │   HTTP)      │         └─────────────┘
                            └──────────────┘                ▲
                                                            │
┌─────────────────┐                                        │
│   Next.js Web   │ ◄──────────────────────────────────────┘
│   App (polling) │         (Comparte la misma base de datos)
└─────────────────┘
```

### Sincronización en Tiempo Real

La aplicación web consulta la base de datos SQLite cada 2 segundos para actualizaciones. Cuando haces cambios a través de Claude Desktop (vía herramientas MCP) o el MCP Inspector, se escriben inmediatamente en la base de datos y aparecen en la UI dentro de 2 segundos.

Esto demuestra una forma simple pero efectiva de mantener múltiples interfaces sincronizadas a través de un almacén de datos compartido.

### Herramientas MCP Disponibles

El servidor MCP expone estas herramientas:

- **listUsers**: Obtener todos los miembros del equipo disponibles con sus habilidades y experiencia
- **listTasks**: Ver todas las tareas actuales con detalles
- **createTask**: Crear nuevas tareas con descripción, complejidad y asignación
- **editTask**: Actualizar detalles de tareas existentes
- **assignUserToTask**: Asignar miembros del equipo a tareas según sus habilidades
- **assignComplexityToTask**: Establecer complejidad de tarea (escala 1-10)
- **moveTaskToBacklog**: Mover tareas a la columna de backlog
- **moveTaskToInProgress**: Mover tareas a la columna en progreso
- **moveTaskToDone**: Marcar tareas como completas
- **createComprehensiveTasks**: Crear múltiples tareas relacionadas a la vez (para desglosar características)

## Estructura del Proyecto

```
trello-app-mcp/
├── app/                    # Directorio de aplicación Next.js
│   ├── api/               # Rutas de API
│   │   └── tasks/        # Endpoints de gestión de tareas
│   └── page.tsx          # UI principal del tablero
├── components/            # Componentes React
│   ├── Column.tsx
│   ├── TaskCard.tsx
│   └── TaskModal.tsx
├── lib/                   # Lógica de negocio compartida
│   ├── taskStore.ts      # Interfaz de base de datos SQLite
│   └── taskActions.ts    # Operaciones de tareas (usadas por web y MCP)
├── mcp-server/            # Servidor MCP (independiente)
│   ├── index.ts          # Punto de entrada del servidor MCP (transporte stdio)
│   ├── index-http.ts     # Transporte de transmisión HTTP (alternativa)
│   ├── tools.ts          # Definiciones de herramientas (JSON Schema)
│   └── handlers.ts       # Manejadores de ejecución de herramientas
├── data/                  # Datos estáticos
│   └── users.ts          # Miembros del equipo
├── types/                 # Tipos TypeScript
├── run-mcp.sh            # Script de inicio del servidor MCP
└── tasks.db              # Base de datos SQLite (auto-creada)
```

### Decisiones de Diseño Clave

- **Separación de Responsabilidades**: El servidor MCP está en su propia carpeta, separado de la aplicación Next.js
- **JSON Schema Puro**: Sin Zod en el servidor MCP - sigue las mejores prácticas de MCP
- **Lógica de Negocio Compartida**: Tanto la aplicación web como el servidor MCP usan la misma carpeta `lib/`
- **Única Fuente de Verdad**: La base de datos SQLite es compartida entre todas las interfaces
- **Agnóstico de Transporte**: Las mismas herramientas y manejadores funcionan con transportes stdio y HTTP

## Notas de Desarrollo

### Base de Datos

El archivo de base de datos (`tasks.db`) se crea automáticamente en la raíz del proyecto cuando ejecutas por primera vez la aplicación o el servidor MCP.

### Realizando Cambios

Los cambios se pueden hacer a través de:
1. **UI Web**: Creación manual de tareas, arrastrar y soltar, edición
2. **Claude Desktop**: Vía herramientas MCP usando lenguaje natural
3. **MCP Inspector**: Invocación directa de herramientas con parámetros JSON

Todos los métodos actualizan la misma base de datos SQLite, asegurando consistencia entre todas las interfaces.

### Scripts

- `npm run dev` - Iniciar aplicación web Next.js (puerto 3000)
- `npm run mcp` - Iniciar servidor MCP con transporte stdio
- `npm run mcp:http` - Iniciar servidor MCP con transporte HTTP (puerto 3001)
- `npm run build` - Construir aplicación Next.js para producción
- `npm run start` - Iniciar servidor Next.js de producción

## Licencia

MIT
