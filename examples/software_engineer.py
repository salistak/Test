#!/usr/bin/env python3
"""
Example: Generate interview questions for a Software Engineer position
"""

import sys
import os

# Add parent directory to path to import the module
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from interview_questions import InterviewQuestionGenerator


def main():
    """Generate software engineer interview questions."""
    context = (
        "You are interviewing a candidate for a senior software engineer position "
        "at a fast-growing SaaS company. The ideal candidate should have strong "
        "experience with full-stack development, cloud infrastructure (AWS/GCP/Azure), "
        "and microservices architecture. They should demonstrate excellent problem-solving "
        "skills, experience with CI/CD pipelines, and the ability to mentor junior "
        "developers. The role requires someone who can balance technical excellence "
        "with pragmatic decision-making and can work effectively in an agile environment."
    )

    generator = InterviewQuestionGenerator()

    print("Generating interview questions for Software Engineer position...\n")
    print("=" * 80)
    questions = generator.generate_questions(context)
    print(questions)
    print("=" * 80)


if __name__ == "__main__":
    main()
