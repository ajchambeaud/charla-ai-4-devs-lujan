# API Ordenador de Tareas

Un servicio FastAPI que utiliza OpenAI para analizar y ordenar tareas de desarrollo de software por complejidad, asignando números de Fibonacci (1, 2, 3, 5, 8) como puntuaciones de complejidad.

## Características

- 🤖 Análisis de complejidad impulsado por IA usando OpenAI GPT-3.5
- 📊 Puntuación de complejidad Fibonacci (1, 2, 3, 5, 8)
- ⚡ Framework FastAPI de alto rendimiento
- 📝 Documentación automática de API (Swagger/ReDoc)
- 🔄 Devuelve tareas ordenadas de más simple a más compleja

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
cd task-sorter-api

# Instalar dependencias
pipenv install

# Crear archivo .env desde el ejemplo
cp .env.example .env
```

### 3. Configurar Clave API de OpenAI

Edita `.env` y agrega tu clave API de OpenAI:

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

## Cómo Funciona

### Arquitectura

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Cliente   │ ──────► │   FastAPI    │ ──────► │  OpenAI API │
│  (curl/web) │         │   Endpoint   │         │  (GPT-3.5)  │
└─────────────┘         └──────────────┘         └─────────────┘
                               │
                               ▼
                        ┌──────────────┐
                        │  Respuesta   │
                        │  (Ordenado + │
                        │ Complejidad) │
                        └──────────────┘
```

### Puntuación de Complejidad

La API usa números de Fibonacci para indicar la complejidad de la tarea:

| Puntuación | Significado | Descripción |
|------------|-------------|-------------|
| **1** | Muy Simple | Tarea rápida, mínimo esfuerzo |
| **2** | Simple | Directa con pocos pasos |
| **3** | Moderada | Algo de complejidad, múltiples pasos |
| **5** | Compleja | Requiere esfuerzo significativo y planificación |
| **8** | Muy Compleja | Emprendimiento mayor con muchas dependencias |

### Análisis de IA

El modelo de OpenAI analiza cada tarea considerando:
- Número de pasos requeridos
- Complejidad técnica
- Dependencias con otros sistemas
- Tiempo y esfuerzo necesarios
- Factores de riesgo e incertidumbre

## Estructura del Proyecto

```
task-sorter-api/
├── main.py           # Aplicación FastAPI con endpoints
├── Pipfile           # Dependencias y versión de Python
├── .env.example      # Plantilla de variables de entorno
├── .env              # Tu clave API actual (ignorado por git)
├── .gitignore        # Reglas de ignorar de Git
└── README.md         # Este archivo
```

## Desarrollo

### Ejecutar con Configuración Personalizada

```bash
# Diferente host/puerto
pipenv run uvicorn main:app --host 0.0.0.0 --port 8080 --reload

# Modo producción (sin reload)
pipenv run uvicorn main:app --host 0.0.0.0 --port 8000
```

### Entrar al Entorno Virtual

```bash
pipenv shell
uvicorn main:app --reload
```

### Verificación de Estado

```bash
curl http://localhost:8000/
```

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

### Problema: comando pipenv no encontrado

**Solución:**
```bash
pipx install pipenv
# Luego reinicia tu terminal
```

## Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Verificación de estado |
| POST | `/sort-tasks` | Ordenar tareas por complejidad |
| GET | `/docs` | Documentación Swagger UI |
| GET | `/redoc` | Documentación ReDoc |

## Prerrequisitos

- Python 3.8 o superior
- pipx (para instalar pipenv)
- Clave API de OpenAI

## Proyectos Relacionados

- **task-sorter-api-v2**: Versión mejorada con Salidas Estructuradas
  - Usa la característica de Salidas Estructuradas de OpenAI
  - Respuestas JSON más confiables
  - Mejor manejo de errores
  - Implementación de llamadas a funciones

## Licencia

MIT
