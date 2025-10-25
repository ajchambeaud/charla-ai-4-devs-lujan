"""
Scrum Planning Crew - Multi-Agent Scrum Planning System
Sequential Pipeline Pattern - Fully Autonomous
"""

from crewai import Agent, Crew, Process, Task
from crewai.project import CrewBase, agent, crew, task
from crewai.agents.agent_builder.base_agent import BaseAgent
from typing import List

from tools import (
    get_users_tool,
    get_tasks_tool,
    create_tasks_tool,
    create_subtasks_tool,
    update_tasks_complexity_tool,
    update_tasks_priority_tool,
    update_tasks_status_tool,
    assign_tasks_to_users_tool,
)


@CrewBase
class ScrumPlanningCrew:
    """Scrum planning crew for comprehensive project planning and sprint management"""

    agents: List[BaseAgent]
    tasks: List[Task]

    @agent
    def product_owner(self) -> Agent:
        return Agent(
            config=self.agents_config['product_owner'],  # type: ignore[index]
            verbose=True
        )

    @agent
    def task_creator(self) -> Agent:
        return Agent(
            config=self.agents_config['task_creator'],  # type: ignore[index]
            verbose=True,
            tools=[create_tasks_tool, get_tasks_tool]
        )

    @agent
    def task_analyzer(self) -> Agent:
        return Agent(
            config=self.agents_config['task_analyzer'],  # type: ignore[index]
            verbose=True,
            tools=[get_tasks_tool, update_tasks_complexity_tool]
        )

    @agent
    def task_splitter(self) -> Agent:
        return Agent(
            config=self.agents_config['task_splitter'],  # type: ignore[index]
            verbose=True,
            tools=[get_tasks_tool, create_subtasks_tool, update_tasks_complexity_tool]
        )

    @agent
    def scrum_manager(self) -> Agent:
        return Agent(
            config=self.agents_config['scrum_manager'],  # type: ignore[index]
            verbose=True,
            tools=[
                get_users_tool,
                get_tasks_tool,
                update_tasks_status_tool,
                update_tasks_priority_tool,
                assign_tasks_to_users_tool
            ]
        )

    @task
    def project_definition(self) -> Task:
        return Task(
            config=self.tasks_config['project_definition']  # type: ignore[index]
        )

    @task
    def create_tasks(self) -> Task:
        return Task(
            config=self.tasks_config['create_tasks']  # type: ignore[index]
        )

    @task
    def analyze_complexity(self) -> Task:
        return Task(
            config=self.tasks_config['analyze_complexity']  # type: ignore[index]
        )

    @task
    def split_complex_tasks(self) -> Task:
        return Task(
            config=self.tasks_config['split_complex_tasks']  # type: ignore[index]
        )

    @task
    def plan_sprint(self) -> Task:
        return Task(
            config=self.tasks_config['plan_sprint']  # type: ignore[index]
        )

    @crew
    def crew(self) -> Crew:
        """Creates the scrum planning crew"""
        return Crew(
            agents=self.agents,
            tasks=self.tasks,
            process=Process.sequential,
            verbose=True,
        )
