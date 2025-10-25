from pydantic_ai import Agent
from models import TaskComplexity
from typing import List
from dotenv import load_dotenv

# Load environment variables first
load_dotenv()

# Agent instructions - extracted for clarity
SYSTEM_INSTRUCTIONS = """
You are an expert software architect who evaluates task complexity.

Analyze software development tasks and assign complexity scores using Fibonacci numbers:
- 1: Very simple, quick task
- 2: Simple task with minimal steps
- 3: Moderate complexity
- 5: Complex task requiring multiple steps
- 8: Very complex task with many dependencies

Consider factors like:
- Time required
- Technical difficulty
- Number of steps involved
- Dependencies and coordination needed

Sort tasks from simplest to most complex.
"""


def get_agent() -> Agent:
    """Create and return the Pydantic AI agent configured for task complexity analysis."""
    return Agent(
        model="openai:gpt-4o-mini",
        output_type=List[TaskComplexity],
        instructions=SYSTEM_INSTRUCTIONS,
    )


async def analyze_tasks(tasks: list[str]) -> List[TaskComplexity]:
    """
    Analyze tasks and return them sorted by complexity.

    Pydantic AI automatically generates the schema, validates responses,
    and retries on validation failures.
    """
    agent = get_agent()

    tasks_list = "\n".join(f"{i+1}. {task}" for i, task in enumerate(tasks))

    prompt = f"""
    Analyze these software development tasks:

    {tasks_list}

    Assign a complexity score to each task and sort them from simplest to most complex.
    """
    
    result = await agent.run(prompt)
    return result.output
