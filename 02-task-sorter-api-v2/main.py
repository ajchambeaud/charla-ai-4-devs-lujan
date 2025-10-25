from fastapi import FastAPI, HTTPException
from dotenv import load_dotenv
import os
from models import TaskInput, TaskComplexity
from agent import analyze_tasks
from typing import List

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Task Sorter API v2",
    version="2.0.0",
    description="Task complexity analyzer using Pydantic AI for structured outputs",
)


@app.get("/")
def read_root():
    """Health check endpoint."""
    return {
        "status": "ok",
        "message": "Task Sorter API v2 (Pydantic AI) is running",
        "version": "2.0.0",
    }


@app.post("/sort-tasks", response_model=List[TaskComplexity])
async def sort_tasks(task_input: TaskInput):
    """
    Sort tasks by complexity using AI analysis with structured outputs.

    This endpoint demonstrates Pydantic AI's power:
    - No manual JSON parsing
    - No schema instructions in the prompt
    - Automatic validation and retry
    - Type-safe responses

    Returns tasks ordered from simplest to most complex with Fibonacci
    complexity values (1, 2, 3, 5, 8).
    """
    if not os.getenv("OPENAI_API_KEY"):
        raise HTTPException(
            status_code=500,
            detail="OPENAI_API_KEY not configured. Please set it in your .env file.",
        )

    try:
        # Call the Pydantic AI agent - it handles everything!
        result = await analyze_tasks(task_input.tasks)
        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing tasks: {str(e)}")
