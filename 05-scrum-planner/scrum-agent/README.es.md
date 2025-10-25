# Agente Scrum - Sistema de Planificación Multi-Agente

Un proyecto educativo que demuestra el **Patrón de Pipeline Secuencial** con CrewAI para planificación scrum autónoma.

## 🎯 Lo Que Esto Demuestra

Este proyecto muestra cómo múltiples agentes de IA especializados pueden trabajar juntos en secuencia para automatizar flujos de trabajo complejos:

```
Input Usuario → Agente PO → Creador Tareas → Analizador Tareas → Divisor Tareas → Gestor Scrum → ¡Sprint Listo!
```

### Los 5 Agentes

1. **Product Owner** - Crea definición de proyecto comprehensiva desde input del usuario
2. **Creador de Tareas** - Descompone proyecto en tareas accionables con prioridades
3. **Analizador de Tareas** - Asigna puntuaciones de complejidad Fibonacci (1, 2, 3, 5, 8)
4. **Divisor de Tareas** - Descompone tareas complejas (>3 puntos) en subtareas
5. **Gestor Scrum** - Planifica sprint y asigna tareas a desarrolladores según especialidad/experiencia

## 🚀 Inicio Rápido

### Prerrequisitos

1. **API REST en Ejecución** (en otra terminal):
   ```bash
   cd ../rest-api
   npm install
   npm run dev
   # Debería ejecutarse en http://localhost:3000
   ```

2. **UI en Ejecución** (opcional, para visualizar):
   ```bash
   cd ../ui
   npm install
   npm run dev
   # Debería ejecutarse en http://localhost:5173
   ```

### Instalación

```bash
# Instalar pipenv si no lo tienes
brew install pipx
pipx install pipenv

# Instalar dependencias
cd scrum-agent
pipenv install

# Configurar entorno
cp .env.example .env
# Edita .env y agrega tu clave API de OpenAI
```

### Obtener Clave API de OpenAI

1. Ve a [OpenAI Platform](https://platform.openai.com/api-keys)
2. Crea una nueva clave API
3. Agrégala a tu archivo `.env`:
   ```
   OPENAI_API_KEY=sk-tu-clave-actual-aqui
   ```

### Ejecutar el Sistema de Agentes

**Modo Interactivo** (elige de ejemplos):
```bash
pipenv run python main.py
```

**Modo Línea de Comando**:
```bash
pipenv run python main.py "Construir una aplicación de tareas con autenticación de usuario y categorías"
```

## 📊 Qué Sucede

Cuando ejecutas el sistema, observa a los 5 agentes trabajar en secuencia:

```
Paso 1: Product Owner
├─ Analiza requisitos del usuario
├─ Documenta suposiciones
└─ Crea definición del proyecto

Paso 2: Creador de Tareas
├─ Revisa definición del proyecto
├─ Crea tareas principales en backlog
└─ Asigna prioridades (1-5)

Paso 3: Analizador de Tareas
├─ Revisa todas las tareas
├─ Asigna complejidad usando Fibonacci (1,2,3,5,8)
└─ Actualiza tareas con puntos de historia

Paso 4: Divisor de Tareas
├─ Encuentra tareas con >3 complejidad
├─ Las descompone en subtareas
└─ Vincula subtareas al padre

Paso 5: Gestor Scrum
├─ Revisa capacidad del equipo y especialidades
├─ Selecciona tareas para el sprint
├─ Asigna tareas a desarrolladores
└─ Mueve tareas a "en progreso"

✅ ¡Sprint está listo!
```

## 🎓 Valor Educativo

### Patrón: Pipeline Secuencial

Esto demuestra el **Patrón de Pipeline Secuencial** donde:
- Cada agente tiene una **responsabilidad única y bien definida**
- Los agentes se ejecutan **uno tras otro** (no en paralelo)
- La salida de un agente se convierte en **entrada para el siguiente**
- El flujo de trabajo completo es **autónomo** (sin intervención humana)

### Conceptos Clave Demostrados

1. **Especialización de Agentes** - Cada agente es experto en un dominio
2. **Paso de Contexto** - La información fluye a través del pipeline
3. **Uso de Herramientas** - Los agentes usan herramientas para interactuar con sistemas externos (API REST)
4. **Flujo de Trabajo Estructurado** - CrewAI orquesta la secuencia
5. **Integración del Mundo Real** - Los agentes manipulan tareas reales vía API

### Comparación con Otros Enfoques

| Enfoque | Descripción | Cuándo Usar |
|---------|-------------|-------------|
| **Pipeline Secuencial** (esto) | Los agentes se ejecutan uno por uno | Flujo de trabajo claro, orden predecible |
| MCP + Claude Desktop | Claude delega vía herramientas | Humano en el bucle, conversacional |
| Jerárquico | Agente gerente delega | Se necesita enrutamiento dinámico de tareas |
| Colaborativo | Los agentes debaten/discuten | Múltiples perspectivas son valiosas |

## 📁 Estructura del Proyecto

```
scrum-agent/
├── main.py           # Punto de entrada principal, orquestación
├── crew.py           # Definición de Crew con decoradores @CrewBase
├── tools.py          # Herramientas CrewAI para interacción con API
├── api_client.py     # Wrapper de cliente API REST
├── config/
│   ├── agents.yaml   # Configuraciones de agentes (roles, objetivos, backstories)
│   └── tasks.yaml    # Definiciones de tareas (descripciones, salidas esperadas)
├── Pipfile           # Dependencias Python (pipenv)
├── .env.example      # Plantilla de entorno
└── README.md         # Este archivo
```

## 🔧 Cómo Funciona

### Flujo Agente → Herramienta → API

```python
# El agente quiere crear una tarea
Agente Creador de Tareas
    ↓ usa
create_task_tool()
    ↓ llama
ScrumPlannerAPI.create_task()
    ↓ HTTP POST
REST API (NestJS)
    ↓ almacena en
Base de Datos SQLite
```

### Procesamiento Secuencial

`Process.sequential` de CrewAI asegura que los agentes se ejecuten en orden:

```python
@crew
def crew(self) -> Crew:
    return Crew(
        agents=self.agents,
        tasks=self.tasks,
        process=Process.sequential,  # ← Patrón clave
        verbose=True,
    )
```

## 🛠️ Personalización

### Modificar Comportamiento de Agentes

Edita `config/agents.yaml` para cambiar cómo piensan y actúan los agentes:

```yaml
mi_agente:
  role: >
    El rol de tu agente
  goal: >
    Lo que el agente debe lograr
  backstory: >
    Contexto que moldea el comportamiento del agente
  llm: openai/gpt-4o
  verbose: true
```

### Modificar Definiciones de Tareas

Edita `config/tasks.yaml` para cambiar instrucciones de tareas:

```yaml
mi_tarea:
  description: >
    Instrucciones detalladas para la tarea
  expected_output: >
    Lo que el agente debe producir
  agent: mi_agente
  context:
    - tarea_anterior  # Opcional: tareas de las que depende
```

### Agregar un Nuevo Agente

1. Agrega configuración de agente a `config/agents.yaml`
2. Agrega configuración de tarea a `config/tasks.yaml`
3. Agrega método de agente en `crew.py`:
   ```python
   @agent
   def mi_agente(self) -> Agent:
       return Agent(
           config=self.agents_config['mi_agente'],
           tools=[...]
       )
   ```
4. Agrega método de tarea en `crew.py`:
   ```python
   @task
   def mi_tarea(self) -> Task:
       return Task(config=self.tasks_config['mi_tarea'])
   ```

## 🐛 Solución de Problemas

**Error: No se puede conectar a la API REST**
```bash
# Asegúrate de que la API REST esté ejecutándose
cd ../rest-api && npm run dev
```

**Error: OPENAI_API_KEY no encontrada**
```bash
# Verifica tu archivo .env
cat .env
# Debería mostrar: OPENAI_API_KEY=sk-...
```

**Los agentes cometen errores**
- Los LLMs son no determinísticos, los resultados pueden variar
- Intenta ejecutar de nuevo o ajusta los backstories de los agentes
- Considera usar modelos más capaces (GPT-4)

## 📚 Aprende Más

- [Documentación de CrewAI](https://docs.crewai.com)
- [Patrón de Pipeline Secuencial](https://docs.crewai.com/core-concepts/Processes/)
- [Sistemas Multi-Agente](https://en.wikipedia.org/wiki/Multi-agent_system)

## 🎯 Próximos Pasos

Después de ejecutar esta demo educativa:

1. ✅ Visualiza los resultados en http://localhost:5173
2. 🔄 Prueba diferentes descripciones de proyectos
3. 🛠️ Modifica comportamientos de agentes en `agents.py`
4. 🧪 Agrega tu propio agente especializado
5. 📊 Compara con MCP/otros patrones

---

**Proyecto Educativo** - Demuestra flujos de trabajo multi-agente con CrewAI
