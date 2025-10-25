from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import os
from dotenv import load_dotenv
from openai import OpenAI
import json
from prompts import create_task_complexity_prompt, get_system_prompt

# Load environment variables
load_dotenv()

app = FastAPI(title="Task Sorter API", version="1.0.0")

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


class TaskInput(BaseModel):
    tasks: List[str]


class TaskOutput(BaseModel):
    task: str
    complexity: int


def analyze_task_complexity(tasks: List[str]) -> List[dict]:
    """
    Use OpenAI to analyze tasks and assign Fibonacci complexity scores.
    Returns tasks sorted from simplest to most complex.
    """
    if not tasks:
        return []

    # Get prompts from prompts module
    prompt = create_task_complexity_prompt(tasks)
    system_prompt = get_system_prompt()

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": prompt},
            ],
            temperature=0.3,
            max_tokens=1000,
        )

        # Parse the JSON response
        content = response.choices[0].message.content.strip()

        # Log the raw response for debugging
        print(f"AI Response: {content}")

        # Sometimes the response has markdown code blocks, clean them
        if content.startswith("```"):
            # Remove markdown code block markers
            content = content.strip("`")
            if content.startswith("json"):
                content = content[4:].strip()

        result = json.loads(content)

        return result

    except json.JSONDecodeError as e:
        # Print the content that failed to parse
        print(f"Failed to parse content: {content}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to parse AI response: {str(e)}. Content: {content[:200]}",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing tasks: {str(e)}")


@app.get("/")
def read_root():
    """Health check endpoint."""
    return {"status": "ok", "message": "Task Sorter API is running"}


@app.post("/sort-tasks", response_model=List[TaskOutput])
def sort_tasks(task_input: TaskInput):
    """
    Sort tasks by complexity using AI analysis.

    Returns tasks ordered from simplest to most complex with Fibonacci complexity values (1, 2, 3, 5, 8).
    """
    if not task_input.tasks:
        return []

    if not os.getenv("OPENAI_API_KEY"):
        raise HTTPException(
            status_code=500,
            detail="OPENAI_API_KEY not configured. Please set it in your .env file.",
        )

    sorted_tasks = analyze_task_complexity(task_input.tasks)
    return sorted_tasks
