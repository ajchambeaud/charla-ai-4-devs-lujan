# Task Sorter API

A FastAPI service that uses OpenAI to analyze and sort software development tasks by complexity, assigning Fibonacci numbers (1, 2, 3, 5, 8) as complexity scores.

## Features

- 🤖 AI-powered complexity analysis using OpenAI GPT-3.5
- 📊 Fibonacci complexity scoring (1, 2, 3, 5, 8)
- ⚡ High-performance FastAPI framework
- 📝 Automatic API documentation (Swagger/ReDoc)
- 🔄 Returns tasks sorted from simplest to most complex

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
cd task-sorter-api

# Install dependencies
pipenv install

# Create .env file from example
cp .env.example .env
```

### 3. Configure OpenAI API Key

Edit `.env` and add your OpenAI API key:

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

## How It Works

### Architecture

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Client    │ ──────► │   FastAPI    │ ──────► │  OpenAI API │
│  (curl/web) │         │   Endpoint   │         │  (GPT-3.5)  │
└─────────────┘         └──────────────┘         └─────────────┘
                               │
                               ▼
                        ┌──────────────┐
                        │   Response   │
                        │  (Sorted +   │
                        │  Complexity) │
                        └──────────────┘
```

### Complexity Scoring

The API uses Fibonacci numbers to indicate task complexity:

| Score | Meaning | Description |
|-------|---------|-------------|
| **1** | Very Simple | Quick task, minimal effort |
| **2** | Simple | Straightforward with few steps |
| **3** | Moderate | Some complexity, multiple steps |
| **5** | Complex | Requires significant effort and planning |
| **8** | Very Complex | Major undertaking with many dependencies |

### AI Analysis

The OpenAI model analyzes each task considering:
- Number of steps required
- Technical complexity
- Dependencies on other systems
- Time and effort needed
- Risk and uncertainty factors

## Project Structure

```
task-sorter-api/
├── main.py           # FastAPI application with endpoints
├── Pipfile           # Dependencies and Python version
├── .env.example      # Environment variables template
├── .env              # Your actual API key (git-ignored)
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Development

### Run with Custom Configuration

```bash
# Different host/port
pipenv run uvicorn main:app --host 0.0.0.0 --port 8080 --reload

# Production mode (no reload)
pipenv run uvicorn main:app --host 0.0.0.0 --port 8000
```

### Shell into Virtual Environment

```bash
pipenv shell
uvicorn main:app --reload
```

### Health Check

```bash
curl http://localhost:8000/
```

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

### Issue: pipenv command not found

**Solution:**
```bash
pipx install pipenv
# Then restart your terminal
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/sort-tasks` | Sort tasks by complexity |
| GET | `/docs` | Swagger UI documentation |
| GET | `/redoc` | ReDoc documentation |

## Prerequisites

- Python 3.8 or higher
- pipx (for installing pipenv)
- OpenAI API key

## Related Projects

- **task-sorter-api-v2**: Enhanced version with Structured Outputs
  - Uses OpenAI's Structured Outputs feature
  - More reliable JSON responses
  - Better error handling
  - Function calling implementation

## License

MIT
