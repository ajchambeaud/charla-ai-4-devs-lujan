# Scrum Agent - Multi-Agent Planning System

An educational project demonstrating **Sequential Pipeline Pattern** with CrewAI for autonomous scrum planning.

## 🎯 What This Demonstrates

This project shows how multiple specialized AI agents can work together in sequence to automate complex workflows:

```
User Input → PO Agent → Task Creator → Task Analyzer → Task Splitter → Scrum Manager → Sprint Ready!
```

### The 5 Agents

1. **Product Owner** - Creates comprehensive project definition from user input
2. **Task Creator** - Breaks project into actionable tasks with priorities
3. **Task Analyzer** - Assigns Fibonacci complexity scores (1, 2, 3, 5, 8)
4. **Task Splitter** - Breaks down complex tasks (>3 points) into subtasks
5. **Scrum Manager** - Plans sprint and assigns tasks to developers based on specialty/experience

## 🚀 Quick Start

### Prerequisites

1. **REST API Running** (in another terminal):
   ```bash
   cd ../rest-api
   npm install
   npm run dev
   # Should be running on http://localhost:3000
   ```

2. **UI Running** (optional, to visualize):
   ```bash
   cd ../ui
   npm install
   npm run dev
   # Should be running on http://localhost:5173
   ```

### Installation

```bash
# Install pipenv if you don't have it
brew install pipx
pipx install pipenv

# Install dependencies
cd scrum-agent
pipenv install

# Set up environment
cp .env.example .env
# Edit .env and add your OpenAI API key
```

### Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to your `.env` file:
   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

### Run the Agent System

**Interactive Mode** (choose from examples):
```bash
pipenv run python main.py
```

**Command Line Mode**:
```bash
pipenv run python main.py "Build a todo app with user authentication and categories"
```

## 📊 What Happens

When you run the system, watch the 5 agents work in sequence:

```
Step 1: Product Owner
├─ Analyzes user requirements
├─ Documents assumptions
└─ Creates project definition

Step 2: Task Creator
├─ Reviews project definition
├─ Creates main tasks in backlog
└─ Assigns priorities (1-5)

Step 3: Task Analyzer
├─ Reviews all tasks
├─ Assigns complexity using Fibonacci (1,2,3,5,8)
└─ Updates tasks with story points

Step 4: Task Splitter
├─ Finds tasks with >3 complexity
├─ Breaks them into subtasks
└─ Links subtasks to parent

Step 5: Scrum Manager
├─ Reviews team capacity & specialties
├─ Selects tasks for sprint
├─ Assigns tasks to developers
└─ Moves tasks to "in progress"

✅ Sprint is ready!
```

## 🎓 Educational Value

### Pattern: Sequential Pipeline

This demonstrates the **Sequential Pipeline Pattern** where:
- Each agent has a **single, well-defined responsibility**
- Agents run **one after another** (not in parallel)
- Output of one agent becomes **input for the next**
- The entire workflow is **autonomous** (no human intervention)

### Key Concepts Demonstrated

1. **Agent Specialization** - Each agent is an expert in one domain
2. **Context Passing** - Information flows through the pipeline
3. **Tool Usage** - Agents use tools to interact with external systems (REST API)
4. **Structured Workflow** - CrewAI orchestrates the sequence
5. **Real-world Integration** - Agents manipulate actual tasks via API

### Comparison to Other Approaches

| Approach | Description | When to Use |
|----------|-------------|-------------|
| **Sequential Pipeline** (this) | Agents run one by one | Clear workflow, predictable order |
| MCP + Claude Desktop | Claude delegates via tools | Human-in-the-loop, conversational |
| Hierarchical | Manager agent delegates | Dynamic task routing needed |
| Collaborative | Agents debate/discuss | Multiple perspectives valuable |

## 📁 Project Structure

```
scrum-agent/
├── main.py           # Main entry point, orchestration
├── crew.py           # Crew definition with @CrewBase decorators
├── tools.py          # CrewAI tools for API interaction
├── api_client.py     # REST API client wrapper
├── config/
│   ├── agents.yaml   # Agent configurations (roles, goals, backstories)
│   └── tasks.yaml    # Task definitions (descriptions, expected outputs)
├── Pipfile           # Python dependencies (pipenv)
├── .env.example      # Environment template
└── README.md         # This file
```

## 🔧 How It Works

### Agent → Tool → API Flow

```python
# Agent wants to create a task
Task Creator Agent
    ↓ uses
create_task_tool()
    ↓ calls
ScrumPlannerAPI.create_task()
    ↓ HTTP POST
REST API (NestJS)
    ↓ stores in
SQLite Database
```

### Sequential Processing

CrewAI's `Process.sequential` ensures agents run in order:

```python
@crew
def crew(self) -> Crew:
    return Crew(
        agents=self.agents,
        tasks=self.tasks,
        process=Process.sequential,  # ← Key pattern
        verbose=True,
    )
```

## 🛠️ Customization

### Modify Agent Behavior

Edit `config/agents.yaml` to change how agents think and act:

```yaml
my_agent:
  role: >
    Your agent's role
  goal: >
    What the agent should accomplish
  backstory: >
    Context that shapes the agent's behavior
  llm: openai/gpt-4o
  verbose: true
```

### Modify Task Definitions

Edit `config/tasks.yaml` to change task instructions:

```yaml
my_task:
  description: >
    Detailed instructions for the task
  expected_output: >
    What the agent should produce
  agent: my_agent
  context:
    - previous_task  # Optional: tasks this depends on
```

### Add a New Agent

1. Add agent config to `config/agents.yaml`
2. Add task config to `config/tasks.yaml`
3. Add agent method in `crew.py`:
   ```python
   @agent
   def my_agent(self) -> Agent:
       return Agent(
           config=self.agents_config['my_agent'],
           tools=[...]
       )
   ```
4. Add task method in `crew.py`:
   ```python
   @task
   def my_task(self) -> Task:
       return Task(config=self.tasks_config['my_task'])
   ```

## 🐛 Troubleshooting

**Error: Cannot connect to REST API**
```bash
# Make sure REST API is running
cd ../rest-api && npm run dev
```

**Error: OPENAI_API_KEY not found**
```bash
# Check your .env file
cat .env
# Should show: OPENAI_API_KEY=sk-...
```

**Agents making mistakes**
- LLMs are non-deterministic, results may vary
- Try running again or adjust agent backstories
- Consider using more capable models (GPT-4)

## 📚 Learn More

- [CrewAI Documentation](https://docs.crewai.com)
- [Sequential Pipeline Pattern](https://docs.crewai.com/core-concepts/Processes/)
- [Multi-Agent Systems](https://en.wikipedia.org/wiki/Multi-agent_system)

## 🎯 Next Steps

After running this educational demo:

1. ✅ Visualize the results at http://localhost:5173
2. 🔄 Try different project descriptions
3. 🛠️ Modify agent behaviors in `agents.py`
4. 🧪 Add your own specialized agent
5. 📊 Compare with MCP/other patterns

---

**Educational Project** - Demonstrates multi-agent workflows with CrewAI
