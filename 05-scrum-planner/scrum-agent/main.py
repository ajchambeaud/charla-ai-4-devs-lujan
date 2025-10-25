#!/usr/bin/env python
"""
Scrum Agent - Multi-Agent Scrum Planning System
Sequential Pipeline Pattern - Fully Autonomous

Usage: pipenv run python main.py "your project description"
"""

import os
import sys
from dotenv import load_dotenv
from crew import ScrumPlanningCrew
from api_client import ScrumPlannerAPI


def print_banner():
    """Print welcome banner"""
    print("\n" + "=" * 80)
    print("🤖 SCRUM PLANNING AGENT - Multi-Agent Pipeline")
    print("=" * 80 + "\n")


def run_scrum_planning(user_input: str):
    """
    Run the complete scrum planning workflow - Sequential Pipeline Pattern

    Args:
        user_input: User's project description or requirements
    """
    print_banner()

    print(f"📝 Project Request: {user_input}\n")
    print("🚀 Starting 5-agent pipeline...\n")

    # Prepare inputs
    inputs = {
        'user_input': user_input
    }

    # Run the crew
    result = ScrumPlanningCrew().crew().kickoff(inputs=inputs)

    # Print final results
    print("\n" + "=" * 80)
    print("✅ WORKFLOW COMPLETED!")
    print("=" * 80)

    # Get final state from API
    api = ScrumPlannerAPI()
    tasks = api.get_tasks()

    # Calculate statistics
    sprint = [t for t in tasks if t["status"] == "sprint"]
    assigned = [t for t in tasks if t.get("assignedUserId")]
    complexities = [t.get("complexity") for t in tasks if t.get("complexity")]

    print(f"\n📊 Summary:")
    print(f"  • Total tasks: {len(tasks)}")
    print(f"  • Sprint ready: {len(sprint)}")
    print(f"  • Assigned: {len(assigned)}")
    if complexities:
        total_complexity = sum(complexities)
        print(f"  • Total story points: {total_complexity}")

    print("\n🌐 View board: http://localhost:5173")
    print("=" * 80 + "\n")

    return result




def check_prerequisites():
    """Check that all prerequisites are met"""
    # Check for OpenAI API key
    if not os.getenv("OPENAI_API_KEY"):
        print("\n❌ Error: OPENAI_API_KEY not found")
        print("\nPlease set up your environment:")
        print("  1. Copy .env.example to .env")
        print("  2. Add your OpenAI API key")
        print("  3. Get a key from: https://platform.openai.com/api-keys\n")
        sys.exit(1)

    # Check if API is accessible
    try:
        api = ScrumPlannerAPI()
        api.get_users()
        print("✅ Connected to Scrum Planner REST API\n")
    except Exception as e:
        api_url = os.getenv("API_BASE_URL", "http://localhost:3000")
        print(f"\n❌ Error: Cannot connect to REST API at {api_url}")
        print(f"Details: {e}")
        print("\nPlease start the REST API:")
        print("  cd ../rest-api")
        print("  npm install")
        print("  npm run dev\n")
        sys.exit(1)


def main():
    """Main entry point"""
    # Load environment variables
    load_dotenv()

    # Check prerequisites
    check_prerequisites()

    # Get project description from command line
    if len(sys.argv) < 2:
        print("\n❌ Error: Project description is required\n")
        print("Usage: pipenv run python main.py \"your project description\"\n")
        print("Example: pipenv run python main.py \"Build a todo app with user authentication\"\n")
        sys.exit(1)

    user_input = " ".join(sys.argv[1:])

    # Run the planning workflow
    run_scrum_planning(user_input)


if __name__ == "__main__":
    main()
