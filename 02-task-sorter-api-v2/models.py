from pydantic import BaseModel, Field, field_validator
from typing import List, Literal


class TaskInput(BaseModel):
    """Input model for task sorting endpoint."""

    tasks: List[str] = Field(..., min_length=1, description="List of tasks to analyze")


class TaskComplexity(BaseModel):
    """
    Represents a task with its complexity score.

    This is the schema that Pydantic AI will automatically enforce
    when generating responses from the LLM.
    """

    task: str = Field(..., description="The task description")
    complexity: Literal[1, 2, 3, 5, 8] = Field(
        ...,
        description="Fibonacci complexity score (1=very simple, 2=simple, 3=moderate, 5=complex, 8=very complex)",
    )

    @field_validator("complexity")
    @classmethod
    def validate_fibonacci(cls, v: int) -> int:
        """Ensure complexity is a valid Fibonacci number."""
        if v not in [1, 2, 3, 5, 8]:
            raise ValueError(f"Complexity must be one of [1, 2, 3, 5, 8], got {v}")
        return v


class TaskComplexityResponse(BaseModel):
    """
    Response model containing all analyzed tasks sorted by complexity.

    Pydantic AI will automatically generate a list matching this structure.
    """

    tasks: List[TaskComplexity] = Field(
        ..., description="Tasks sorted from simplest to most complex"
    )
