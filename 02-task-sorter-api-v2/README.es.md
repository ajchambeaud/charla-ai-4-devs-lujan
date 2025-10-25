# API Ordenador de Tareas v2 - Edición Pydantic AI

Una implementación moderna de FastAPI usando **Pydantic AI** para demostrar cómo las salidas estructuradas de IA eliminan la complejidad de la ingeniería de prompts manual y el análisis de JSON.

## Características

- 🎯 Salidas estructuradas de IA usando Pydantic AI
- ✅ Generación automática de esquemas y validación
- 🔄 Lógica de reintento incorporada para respuestas inválidas
- 🛡️ Respuestas con seguridad de tipos y autocompletado en IDE
- 📊 Puntuaciones de complejidad Fibonacci (1, 2, 3, 5, 8)
- 📝 Documentación automática de API

## ¿Por qué v2? La Evolución

### El Problema con v1 (Enfoque Manual)

```python
# ❌ Ingeniería de prompts manual compleja
prompt = f"""Responde con un array JSON...
Formato de ejemplo:
[
  {{"task": "...", "complexity": 1}},
  ...
]"""

# ❌ Análisis manual y manejo de errores
content = response.choices[0].message.content.strip()
if content.startswith("```"):
    content = content.strip("`")
    if content.startswith("json"):
        content = content[4:].strip()
result = json.loads(content)  # ¡Esperar que sea JSON válido!
```

**Resultado**: ~100 líneas de código defensivo

### La Solución con v2 (Pydantic AI)

```python
# ✅ Definición simple de esquema
class TaskComplexity(BaseModel):
    task: str
    complexity: Literal[1, 2, 3, 5, 8]

# ✅ Lógica de negocio limpia
prompt = "Analiza estas tareas y asigna puntuaciones de complejidad..."

# ✅ Validación automática
result = await task_complexity_agent.run(prompt)
return result.data  # ¡Ya tipado y validado!
```

**Resultado**: ~60 líneas de código limpio y mantenible

## Inicio Rápido

### 1. Instalar pipenv

```bash
# macOS
brew install pipx
pipx install pipenv

# Linux/Windows
python3 -m pip install --user pipx
pipx install pipenv
```

### 2. Configurar Proyecto

```bash
cd task-sorter-api-v2

# Instalar dependencias
pipenv install

# Crear archivo .env
cp .env.example .env
```

### 3. Configurar Clave API de OpenAI

Edita `.env` y agrega tu clave API:

```
OPENAI_API_KEY=sk-tu-clave-api-actual-aqui
```

Obtén tu clave API desde [OpenAI Platform](https://platform.openai.com/api-keys).

### 4. Ejecutar la API

```bash
pipenv run uvicorn main:app --reload
```

La API estará disponible en `http://localhost:8000`

## Uso

### Documentación Interactiva de la API

Una vez en ejecución, visita:
- **Swagger UI**: `http://localhost:8000/docs` (recomendado)
- **ReDoc**: `http://localhost:8000/redoc`
- **Comparación v1 vs v2**: `http://localhost:8000/compare`

### Ejemplo de Solicitud

```bash
curl -X POST http://localhost:8000/sort-tasks \
  -H "Content-Type: application/json" \
  -d '{
    "tasks": [
      "configurar estructura del proyecto de microservicio",
      "configurar pipeline de despliegue",
      "configurar infraestructura AWS incluyendo bases de datos"
    ]
  }'
```

### Ejemplo de Respuesta

```json
[
  {
    "task": "configurar estructura del proyecto de microservicio",
    "complexity": 2
  },
  {
    "task": "configurar pipeline de despliegue",
    "complexity": 3
  },
  {
    "task": "configurar infraestructura AWS incluyendo bases de datos",
    "complexity": 5
  }
]
```

### Comparar Implementaciones v1 vs v2

```bash
curl http://localhost:8000/compare
```

Devuelve una comparación detallada de ambos enfoques con ejemplos de código.

## Cómo Funciona

### Arquitectura

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Cliente   │ ──────► │   FastAPI    │ ──────► │ Pydantic AI │
│  (curl/web) │         │   Endpoint   │         │   Agent     │
└─────────────┘         └──────────────┘         └─────────────┘
                               │                        │
                               │                        ▼
                               │                 ┌─────────────┐
                               │                 │  OpenAI API │
                               │                 │  (GPT-4o)   │
                               │                 └─────────────┘
                               │                        │
                               │                        ▼
                               │                 ┌─────────────┐
                               ◄─────────────────│  Respuesta  │
                                                 │  Validada   │
                                                 └─────────────┘
```

### Beneficios Clave de Pydantic AI

#### 1️⃣ Seguridad de Tipos
```python
# Soporte completo de IDE y verificación de tipos
result: TaskComplexityResponse = await analyze_tasks(tasks)
for task in result.tasks:
    print(task.complexity)  # ✅ ¡El autocompletado funciona!
```

#### 2️⃣ Validación Automática
```python
class TaskComplexity(BaseModel):
    complexity: Literal[1, 2, 3, 5, 8]  # Solo estos valores permitidos

# ✅ Pydantic AI reintenta automáticamente si LLM devuelve valores inválidos
```

#### 3️⃣ Prompts Simples
```python
# ✅ No necesitas explicar formato JSON - solo enfócate en la lógica de negocio
prompt = "Analiza estas tareas y califica su complejidad"
```

#### 4️⃣ Manejo de Errores Incorporado
```python
# ✅ Reintentos automáticos en errores de validación
# ✅ No se necesita try/except alrededor de json.loads()
```

### Puntuación de Complejidad

| Puntuación | Significado | Descripción |
|------------|-------------|-------------|
| **1** | Muy Simple | Tarea rápida, mínimo esfuerzo |
| **2** | Simple | Directa con pocos pasos |
| **3** | Moderada | Algo de complejidad, múltiples pasos |
| **5** | Compleja | Requiere esfuerzo significativo y planificación |
| **8** | Muy Compleja | Emprendimiento mayor con muchas dependencias |

## Estructura del Proyecto

```
task-sorter-api-v2/
├── main.py           # Aplicación FastAPI (¡simplificada!)
├── models.py         # Esquemas Pydantic para request/response
├── agent.py          # Configuración del agente Pydantic AI
├── Pipfile           # Dependencias
├── .env.example      # Plantilla de entorno
├── .env              # Tu clave API (ignorado por git)
├── .gitignore        # Reglas de ignorar de Git
└── README.md         # Este archivo
```

## Comparación: v1 vs v2

| Aspecto | v1 (Manual) | v2 (Pydantic AI) |
|---------|-------------|------------------|
| **Líneas de Código** | ~100 | ~60 |
| **Complejidad de Prompts** | Alta (instrucciones de formato JSON) | Baja (solo lógica de negocio) |
| **Validación** | Manual try/catch | Automática con reintento |
| **Seguridad de Tipos** | Ninguna | Soporte completo similar a TypeScript |
| **Manejo de Errores** | Lógica de análisis manual | Incorporado |
| **Mantenibilidad** | Requiere código defensivo | Limpio y simple |
| **Soporte de IDE** | Limitado | Autocompletado completo |

## Cuándo Usar Este Enfoque

### ✅ Usar Pydantic AI Cuando:
- Construyes sistemas de producción
- La seguridad de tipos y el soporte de IDE son importantes
- Necesitas respuestas de IA estructuradas y validadas
- La colaboración en equipo requiere contratos claros
- La mantenibilidad importa

### ⚠️ Mantener Manual (v1) Cuando:
- Prototipado rápido o exploración
- Scripts simples de una sola vez
- Necesitas control total sobre cada detalle
- Minimizar dependencias es crítico

## Desarrollo

### Ejecutar con Configuración Personalizada

```bash
# Diferente host/puerto
pipenv run uvicorn main:app --host 0.0.0.0 --port 8001 --reload

# Modo producción
pipenv run uvicorn main:app --host 0.0.0.0 --port 8000
```

### Entrar al Entorno Virtual

```bash
pipenv shell
uvicorn main:app --reload
```

## Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Verificación de estado |
| POST | `/sort-tasks` | Ordenar tareas por complejidad |
| GET | `/compare` | Guía de comparación v1 vs v2 |
| GET | `/docs` | Documentación Swagger UI |
| GET | `/redoc` | Documentación ReDoc |

## Solución de Problemas

### Problema: "OPENAI_API_KEY not configured"

**Solución:**
1. Crea el archivo `.env`: `cp .env.example .env`
2. Agrega tu clave API de OpenAI a `.env`
3. Reinicia la aplicación

### Problema: Errores de módulo no encontrado

**Solución:**
```bash
pipenv install --dev
```

### Problema: Puerto ya en uso

**Solución:**
```bash
pipenv run uvicorn main:app --port 8001 --reload
```

### Problema: Errores de validación de Pydantic AI

**Solución:**
- Verifica que tu clave API de OpenAI sea válida
- Asegúrate de estar usando un modelo reciente de OpenAI (gpt-4o o posterior)
- Revisa los logs para errores específicos de validación

## Aspectos Educativos Destacados

Esta implementación v2 demuestra:

1. **Desarrollo Dirigido por Esquemas**: Define tu modelo de datos una vez, úsalo en todas partes
2. **Separación de Responsabilidades**: Lógica de negocio separada del manejo de formatos
3. **Seguridad de Tipos**: Detecta errores en tiempo de desarrollo, no en ejecución
4. **Prácticas Modernas de IA**: Usar salidas estructuradas en lugar de ingeniería de prompts
5. **Complejidad Reducida**: 40% menos código, 80% prompts más simples

## Aprende Más

- [Documentación de Pydantic AI](https://ai.pydantic.dev/)
- [Documentación de FastAPI](https://fastapi.tiangolo.com/)
- [Salidas Estructuradas de OpenAI](https://platform.openai.com/docs/guides/structured-outputs)
- [Documentación de Pydantic](https://docs.pydantic.dev/)

## Prerrequisitos

- Python 3.9 o superior
- pipx (para instalar pipenv)
- Clave API de OpenAI

## Proyectos Relacionados

- **task-sorter-api**: Versión original con análisis manual de JSON
  - Demuestra ingeniería de prompts tradicional
  - Muestra la complejidad que Pydantic AI elimina
  - Bueno para entender el estado "antes"

## Licencia

MIT
