# Task Sorter API v2 - Pydantic AI Edition

A modern FastAPI implementation using **Pydantic AI** to demonstrate how structured AI outputs eliminate manual prompt engineering and JSON parsing complexity.

## Features

- 🎯 Structured AI outputs using Pydantic AI
- ✅ Automatic schema generation and validation
- 🔄 Built-in retry logic for invalid responses
- 🛡️ Type-safe responses with IDE autocomplete
- 📊 Fibonacci complexity scores (1, 2, 3, 5, 8)
- 📝 Automatic API documentation

## Why v2? The Evolution

### The Problem with v1 (Manual Approach)

```python
# ❌ Complex manual prompt engineering
prompt = f"""Respond with a JSON array...
Example format:
[
  {{"task": "...", "complexity": 1}},
  ...
]"""

# ❌ Manual parsing and error handling
content = response.choices[0].message.content.strip()
if content.startswith("```"):
    content = content.strip("`")
    if content.startswith("json"):
        content = content[4:].strip()
result = json.loads(content)  # Hope it's valid JSON!
```

**Result**: ~100 lines of defensive code

### The Solution with v2 (Pydantic AI)

```python
# ✅ Simple schema definition
class TaskComplexity(BaseModel):
    task: str
    complexity: Literal[1, 2, 3, 5, 8]

# ✅ Clean business logic
prompt = "Analyze these tasks and assign complexity scores..."

# ✅ Automatic validation
result = await task_complexity_agent.run(prompt)
return result.data  # Already typed and validated!
```

**Result**: ~60 lines of clean, maintainable code

## Quick Start

### 1. Install pipenv

```bash
# macOS
brew install pipx
pipx install pipenv

# Linux/Windows
python3 -m pip install --user pipx
pipx install pipenv
```

### 2. Set Up Project

```bash
cd task-sorter-api-v2

# Install dependencies
pipenv install

# Create .env file
cp .env.example .env
```

### 3. Configure OpenAI API Key

Edit `.env` and add your API key:

```
OPENAI_API_KEY=sk-your-actual-api-key-here
```

Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys).

### 4. Run the API

```bash
pipenv run uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

## Usage

### Interactive API Documentation

Once running, visit:
- **Swagger UI**: `http://localhost:8000/docs` (recommended)
- **ReDoc**: `http://localhost:8000/redoc`
- **v1 vs v2 Comparison**: `http://localhost:8000/compare`

### Example Request

```bash
curl -X POST http://localhost:8000/sort-tasks \
  -H "Content-Type: application/json" \
  -d '{
    "tasks": [
      "setup new microservice project structure",
      "configure deployment pipeline",
      "setup aws infrastructure including databases"
    ]
  }'
```

### Example Response

```json
[
  {
    "task": "setup new microservice project structure",
    "complexity": 2
  },
  {
    "task": "configure deployment pipeline",
    "complexity": 3
  },
  {
    "task": "setup aws infrastructure including databases",
    "complexity": 5
  }
]
```

### Compare v1 vs v2 Implementations

```bash
curl http://localhost:8000/compare
```

Returns a detailed comparison of both approaches with code examples.

## How It Works

### Architecture

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Client    │ ──────► │   FastAPI    │ ──────► │ Pydantic AI │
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
                               ◄─────────────────│  Validated  │
                                                 │  Response   │
                                                 └─────────────┘
```

### Key Benefits of Pydantic AI

#### 1️⃣ Type Safety
```python
# Full IDE support and type checking
result: TaskComplexityResponse = await analyze_tasks(tasks)
for task in result.tasks:
    print(task.complexity)  # ✅ Autocomplete works!
```

#### 2️⃣ Automatic Validation
```python
class TaskComplexity(BaseModel):
    complexity: Literal[1, 2, 3, 5, 8]  # Only these values allowed

# ✅ Pydantic AI automatically retries if LLM returns invalid values
```

#### 3️⃣ Simple Prompts
```python
# ✅ No need to explain JSON format - just focus on business logic
prompt = "Analyze these tasks and rate their complexity"
```

#### 4️⃣ Built-in Error Handling
```python
# ✅ Automatic retries on validation errors
# ✅ No try/except needed around json.loads()
```

### Complexity Scoring

| Score | Meaning | Description |
|-------|---------|-------------|
| **1** | Very Simple | Quick task, minimal effort |
| **2** | Simple | Straightforward with few steps |
| **3** | Moderate | Some complexity, multiple steps |
| **5** | Complex | Requires significant effort and planning |
| **8** | Very Complex | Major undertaking with many dependencies |

## Project Structure

```
task-sorter-api-v2/
├── main.py           # FastAPI application (simplified!)
├── models.py         # Pydantic schemas for request/response
├── agent.py          # Pydantic AI agent configuration
├── Pipfile           # Dependencies
├── .env.example      # Environment template
├── .env              # Your API key (git-ignored)
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Comparison: v1 vs v2

| Aspect | v1 (Manual) | v2 (Pydantic AI) |
|--------|-------------|------------------|
| **Lines of Code** | ~100 | ~60 |
| **Prompt Complexity** | High (JSON format instructions) | Low (business logic only) |
| **Validation** | Manual try/catch | Automatic with retry |
| **Type Safety** | None | Full TypeScript-like support |
| **Error Handling** | Manual parsing logic | Built-in |
| **Maintainability** | Requires defensive code | Clean and simple |
| **IDE Support** | Limited | Full autocomplete |

## When to Use This Approach

### ✅ Use Pydantic AI When:
- Building production systems
- Type safety and IDE support are important
- You need structured, validated AI responses
- Team collaboration requires clear contracts
- Maintainability matters

### ⚠️ Stick with Manual (v1) When:
- Quick prototyping or exploration
- Very simple one-off scripts
- You need full control over every detail
- Minimizing dependencies is critical

## Development

### Run with Custom Configuration

```bash
# Different host/port
pipenv run uvicorn main:app --host 0.0.0.0 --port 8001 --reload

# Production mode
pipenv run uvicorn main:app --host 0.0.0.0 --port 8000
```

### Shell into Virtual Environment

```bash
pipenv shell
uvicorn main:app --reload
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/sort-tasks` | Sort tasks by complexity |
| GET | `/compare` | v1 vs v2 comparison guide |
| GET | `/docs` | Swagger UI documentation |
| GET | `/redoc` | ReDoc documentation |

## Troubleshooting

### Issue: "OPENAI_API_KEY not configured"

**Solution:**
1. Create `.env` file: `cp .env.example .env`
2. Add your OpenAI API key to `.env`
3. Restart the application

### Issue: Module not found errors

**Solution:**
```bash
pipenv install --dev
```

### Issue: Port already in use

**Solution:**
```bash
pipenv run uvicorn main:app --port 8001 --reload
```

### Issue: Pydantic AI validation errors

**Solution:**
- Check that your OpenAI API key is valid
- Ensure you're using a recent OpenAI model (gpt-4o or later)
- Check logs for specific validation errors

## Educational Highlights

This v2 implementation demonstrates:

1. **Schema-Driven Development**: Define your data model once, use everywhere
2. **Separation of Concerns**: Business logic separate from format handling
3. **Type Safety**: Catch errors at development time, not runtime
4. **Modern AI Practices**: Using structured outputs instead of prompt engineering
5. **Reduced Complexity**: 40% less code, 80% simpler prompts

## Learn More

- [Pydantic AI Documentation](https://ai.pydantic.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)
- [Pydantic Documentation](https://docs.pydantic.dev/)

## Prerequisites

- Python 3.9 or higher
- pipx (for installing pipenv)
- OpenAI API key

## Related Projects

- **task-sorter-api**: Original version with manual JSON parsing
  - Demonstrates traditional prompt engineering
  - Shows the complexity that Pydantic AI eliminates
  - Good for understanding the "before" state

## License

MIT
