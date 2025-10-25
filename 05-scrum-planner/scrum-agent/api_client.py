"""
API Client for Scrum Planner REST API
Handles all communication with the backend REST API
"""

import os
import requests
from typing import List, Dict, Any, Optional


class ScrumPlannerAPI:
    """Client for interacting with the Scrum Planner REST API"""

    def __init__(self, base_url: Optional[str] = None):
        self.base_url = base_url or os.getenv("API_BASE_URL", "http://localhost:3000")

    def get_users(self) -> List[Dict[str, Any]]:
        """Get all available users"""
        response = requests.get(f"{self.base_url}/users")
        response.raise_for_status()
        return response.json()

    def get_tasks(self) -> List[Dict[str, Any]]:
        """Get all tasks"""
        response = requests.get(f"{self.base_url}/tasks")
        response.raise_for_status()
        return response.json()

    def create_task(
        self,
        description: str,
        complexity: Optional[int] = None,
        priority: Optional[int] = None,
        parent_id: Optional[str] = None,
        status: str = "backlog",
        assigned_user_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Create a new task"""
        task_data = {
            "description": description,
            "complexity": complexity,
            "priority": priority,
            "parentId": parent_id,
            "status": status,
            "assignedUserId": assigned_user_id,
        }
        response = requests.post(f"{self.base_url}/tasks", json=task_data)
        response.raise_for_status()
        return response.json()

    def update_task(
        self, task_id: str, **updates
    ) -> Dict[str, Any]:
        """Update an existing task"""
        response = requests.put(f"{self.base_url}/tasks/{task_id}", json=updates)
        response.raise_for_status()
        return response.json()

    def delete_task(self, task_id: str) -> bool:
        """Delete a task"""
        response = requests.delete(f"{self.base_url}/tasks/{task_id}")
        response.raise_for_status()
        return True

    def clear_all_tasks(self) -> bool:
        """Delete all tasks"""
        tasks = self.get_tasks()
        for task in tasks:
            self.delete_task(task["id"])
        return True
