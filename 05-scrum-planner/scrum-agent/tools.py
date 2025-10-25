"""
CrewAI Tools for interacting with the Scrum Planner API
JSON-based batch operations for better reliability and performance
"""

import json
from typing import List, Dict, Any, Callable
from crewai.tools import BaseTool
from api_client import ScrumPlannerAPI


api_client = ScrumPlannerAPI()


class GetUsersTool(BaseTool):
    name: str = "Get Users"
    description: str = """Get all available users/developers from the system.
    Returns JSON with user information including their specialty and years of experience.
    Use this to understand who is available for task assignment."""
    def cache_function(*args):
        return False

    def _run(self) -> str:
        users = api_client.get_users()
        return json.dumps({
            "success": True,
            "users": users,
            "count": len(users)
        }, indent=2)


class GetTasksTool(BaseTool):
    name: str = "Get Tasks"
    description: str = """Get all tasks from the system.
    Returns JSON with information about all tasks including their status, complexity, priority, and assignments.
    Use this to understand the current state of the project."""
    def cache_function(*args):
        return False

    def _run(self) -> str:
        tasks = api_client.get_tasks()

        # Group by status for better analysis
        statuses = ["backlog", "sprint", "in progress", "done"]
        grouped = {status: [t for t in tasks if t["status"] == status] for status in statuses}

        return json.dumps({
            "success": True,
            "tasks": tasks,
            "total_count": len(tasks),
            "by_status": {
                status: {
                    "count": len(task_list),
                    "tasks": task_list
                }
                for status, task_list in grouped.items() if task_list
            }
        }, indent=2)


class CreateTasksTool(BaseTool):
    name: str = "Create Tasks"
    description: str = """Create multiple new tasks in the system at once (batch operation).
    All tasks will be created in backlog status by default.

    Args:
        tasks_json: JSON string with list of task descriptions
                   Example: '[{"description": "Task 1"}, {"description": "Task 2"}]'

    Returns JSON with results of all create operations."""
    def cache_function(*args):
        return False

    def _run(self, tasks_json: str) -> str:
        try:
            tasks_data = json.loads(tasks_json)
            if not isinstance(tasks_data, list):
                tasks_data = [tasks_data]

            created = []
            failed = []

            for task_data in tasks_data:
                try:
                    description = task_data.get("description")
                    if not description:
                        failed.append({"task": task_data, "error": "Missing description"})
                        continue

                    task = api_client.create_task(
                        description=description,
                        status="backlog"
                    )
                    created.append(task)
                except Exception as e:
                    failed.append({"task": task_data, "error": str(e)})

            return json.dumps({
                "success": len(failed) == 0,
                "created": created,
                "failed": failed,
                "created_count": len(created),
                "failed_count": len(failed)
            }, indent=2)

        except json.JSONDecodeError as e:
            return json.dumps({
                "success": False,
                "error": f"Invalid JSON: {str(e)}",
                "created": [],
                "failed": []
            }, indent=2)


class CreateSubtasksTool(BaseTool):
    name: str = "Create Subtasks"
    description: str = """Create multiple subtasks linked to parent tasks at once (batch operation).

    Args:
        subtasks_json: JSON string with list of subtasks
                      Example: '[{"description": "Subtask 1", "parent_id": "uuid-1"}, ...]'

    Returns JSON with results of all create operations."""
    def cache_function(*args):
        return False

    def _run(self, subtasks_json: str) -> str:
        try:
            subtasks_data = json.loads(subtasks_json)
            if not isinstance(subtasks_data, list):
                subtasks_data = [subtasks_data]

            created = []
            failed = []

            for subtask_data in subtasks_data:
                try:
                    description = subtask_data.get("description")
                    parent_id = subtask_data.get("parent_id")

                    if not description:
                        failed.append({"subtask": subtask_data, "error": "Missing description"})
                        continue
                    if not parent_id:
                        failed.append({"subtask": subtask_data, "error": "Missing parent_id"})
                        continue

                    task = api_client.create_task(
                        description=description,
                        parent_id=parent_id,
                        status="backlog"
                    )
                    created.append(task)
                except Exception as e:
                    failed.append({"subtask": subtask_data, "error": str(e)})

            return json.dumps({
                "success": len(failed) == 0,
                "created": created,
                "failed": failed,
                "created_count": len(created),
                "failed_count": len(failed)
            }, indent=2)

        except json.JSONDecodeError as e:
            return json.dumps({
                "success": False,
                "error": f"Invalid JSON: {str(e)}",
                "created": [],
                "failed": []
            }, indent=2)


class UpdateTasksComplexityTool(BaseTool):
    name: str = "Update Tasks Complexity"
    description: str = """Assign or update complexity scores for multiple tasks at once (batch operation).

    Args:
        updates_json: JSON string with list of updates
                     Example: '[{"task_id": "uuid-1", "complexity": 5}, ...]'
                     Complexity must be Fibonacci: 1, 2, 3, 5, 8

    Returns JSON with results of all update operations."""
    def cache_function(*args):
        return False

    def _run(self, updates_json: str) -> str:
        try:
            updates_data = json.loads(updates_json)
            if not isinstance(updates_data, list):
                updates_data = [updates_data]

            updated = []
            failed = []

            valid_complexity = [1, 2, 3, 5, 8]

            for update_data in updates_data:
                try:
                    task_id = update_data.get("task_id")
                    complexity = update_data.get("complexity")

                    if not task_id:
                        failed.append({"update": update_data, "error": "Missing task_id"})
                        continue
                    if complexity not in valid_complexity:
                        failed.append({"update": update_data, "error": f"Invalid complexity. Must be one of {valid_complexity}"})
                        continue

                    task = api_client.update_task(task_id, complexity=complexity)
                    updated.append(task)
                except Exception as e:
                    failed.append({"update": update_data, "error": str(e)})

            return json.dumps({
                "success": len(failed) == 0,
                "updated": updated,
                "failed": failed,
                "updated_count": len(updated),
                "failed_count": len(failed)
            }, indent=2)

        except json.JSONDecodeError as e:
            return json.dumps({
                "success": False,
                "error": f"Invalid JSON: {str(e)}",
                "updated": [],
                "failed": []
            }, indent=2)


class UpdateTasksPriorityTool(BaseTool):
    name: str = "Update Tasks Priority"
    description: str = """Update priority for multiple tasks at once (batch operation).

    Args:
        updates_json: JSON string with list of updates
                     Example: '[{"task_id": "uuid-1", "priority": 1}, ...]'
                     Priority: 1-5, where 1 is highest

    Returns JSON with results of all update operations."""
    def cache_function(*args):
        return False

    def _run(self, updates_json: str) -> str:
        try:
            updates_data = json.loads(updates_json)
            if not isinstance(updates_data, list):
                updates_data = [updates_data]

            updated = []
            failed = []

            for update_data in updates_data:
                try:
                    task_id = update_data.get("task_id")
                    priority = update_data.get("priority")

                    if not task_id:
                        failed.append({"update": update_data, "error": "Missing task_id"})
                        continue
                    if not (1 <= priority <= 5):
                        failed.append({"update": update_data, "error": "Priority must be 1-5"})
                        continue

                    task = api_client.update_task(task_id, priority=priority)
                    updated.append(task)
                except Exception as e:
                    failed.append({"update": update_data, "error": str(e)})

            return json.dumps({
                "success": len(failed) == 0,
                "updated": updated,
                "failed": failed,
                "updated_count": len(updated),
                "failed_count": len(failed)
            }, indent=2)

        except json.JSONDecodeError as e:
            return json.dumps({
                "success": False,
                "error": f"Invalid JSON: {str(e)}",
                "updated": [],
                "failed": []
            }, indent=2)


class UpdateTasksStatusTool(BaseTool):
    name: str = "Update Tasks Status"
    description: str = """Move multiple tasks to different statuses at once (batch operation).

    Args:
        updates_json: JSON string with list of updates
                     Example: '[{"task_id": "uuid-1", "status": "sprint"}, ...]'
                     Status: backlog, sprint, in progress, done

    Returns JSON with results of all update operations."""
    def cache_function(*args):
        return False

    def _run(self, updates_json: str) -> str:
        try:
            updates_data = json.loads(updates_json)
            if not isinstance(updates_data, list):
                updates_data = [updates_data]

            updated = []
            failed = []

            valid_statuses = ["backlog", "sprint", "in progress", "done"]

            for update_data in updates_data:
                try:
                    task_id = update_data.get("task_id")
                    status = update_data.get("status")

                    if not task_id:
                        failed.append({"update": update_data, "error": "Missing task_id"})
                        continue
                    if status not in valid_statuses:
                        failed.append({"update": update_data, "error": f"Invalid status. Must be one of {valid_statuses}"})
                        continue

                    task = api_client.update_task(task_id, status=status)
                    updated.append(task)
                except Exception as e:
                    failed.append({"update": update_data, "error": str(e)})

            return json.dumps({
                "success": len(failed) == 0,
                "updated": updated,
                "failed": failed,
                "updated_count": len(updated),
                "failed_count": len(failed)
            }, indent=2)

        except json.JSONDecodeError as e:
            return json.dumps({
                "success": False,
                "error": f"Invalid JSON: {str(e)}",
                "updated": [],
                "failed": []
            }, indent=2)


class AssignTasksToUsersTool(BaseTool):
    name: str = "Assign Tasks to Users"
    description: str = """Assign multiple tasks to users/developers at once (batch operation).

    Args:
        assignments_json: JSON string with list of assignments
                         Example: '[{"task_id": "uuid-1", "user_id": "1"}, ...]'

    Returns JSON with results of all assignment operations."""
    def cache_function(*args):
        return False

    def _run(self, assignments_json: str) -> str:
        try:
            assignments_data = json.loads(assignments_json)
            if not isinstance(assignments_data, list):
                assignments_data = [assignments_data]

            assigned = []
            failed = []

            for assignment_data in assignments_data:
                try:
                    task_id = assignment_data.get("task_id")
                    user_id = assignment_data.get("user_id")

                    if not task_id:
                        failed.append({"assignment": assignment_data, "error": "Missing task_id"})
                        continue
                    if not user_id:
                        failed.append({"assignment": assignment_data, "error": "Missing user_id"})
                        continue

                    task = api_client.update_task(task_id, assignedUserId=user_id)
                    assigned.append(task)
                except Exception as e:
                    failed.append({"assignment": assignment_data, "error": str(e)})

            return json.dumps({
                "success": len(failed) == 0,
                "assigned": assigned,
                "failed": failed,
                "assigned_count": len(assigned),
                "failed_count": len(failed)
            }, indent=2)

        except json.JSONDecodeError as e:
            return json.dumps({
                "success": False,
                "error": f"Invalid JSON: {str(e)}",
                "updated": [],
                "failed": []
            }, indent=2)


# Tool instances
get_users_tool = GetUsersTool()
get_tasks_tool = GetTasksTool()
create_tasks_tool = CreateTasksTool()
create_subtasks_tool = CreateSubtasksTool()
update_tasks_complexity_tool = UpdateTasksComplexityTool()
update_tasks_priority_tool = UpdateTasksPriorityTool()
update_tasks_status_tool = UpdateTasksStatusTool()
assign_tasks_to_users_tool = AssignTasksToUsersTool()
