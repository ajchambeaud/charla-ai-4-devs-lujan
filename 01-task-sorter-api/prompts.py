from typing import List


def create_task_complexity_prompt(tasks: List[str]) -> str:
    """
    Generate a prompt for analyzing task complexity.

    Args:
        tasks: List of task descriptions to analyze

    Returns:
        Formatted prompt string for the AI model
    """
    tasks_formatted = "\n".join(f"{i+1}. {task}" for i, task in enumerate(tasks))

    prompt = f"""
    Analyze the following software development tasks and assign a complexity score to each one.

    Complexity scores MUST be Fibonacci numbers: 1, 2, 3, 5, or 8
    - 1: Very simple, quick task
    - 2: Simple task with minimal steps
    - 3: Moderate complexity
    - 5: Complex task requiring multiple steps
    - 8: Very complex task with many dependencies

    Tasks:
    {tasks_formatted}

    Respond with a JSON array of objects, each containing "task" (the exact task text) and "complexity" (the Fibonacci number).
    Sort the array from simplest to most complex task.

    Example format:

    [
        {{"task": "task text here", "complexity": 1}},
        {{"task": "task text here", "complexity": 2}}
    ]

    """

    return prompt


def get_system_prompt() -> str:
    """
    Get the system prompt for the AI model.

    Returns:
        System prompt string
    """
    return "You are an expert software architect who evaluates task complexity. Always respond with valid JSON only."
