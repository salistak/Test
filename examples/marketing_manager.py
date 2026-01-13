#!/usr/bin/env python3
"""
Example: Generate interview questions for a Marketing Manager position
"""

import sys
import os

# Add parent directory to path to import the module
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from interview_questions import InterviewQuestionGenerator


def main():
    """Generate marketing manager interview questions."""
    context = (
        "You are interviewing a candidate for a marketing manager position at a "
        "well-established e-commerce company. The ideal candidate should have "
        "experience developing and executing multi-channel marketing campaigns, "
        "strong analytical skills, and the ability to collaborate effectively with "
        "cross-functional teams. They should also be passionate about staying "
        "up-to-date with the latest marketing trends and technologies."
    )

    generator = InterviewQuestionGenerator()

    print("Generating interview questions for Marketing Manager position...\n")
    print("=" * 80)
    questions = generator.generate_questions(context)
    print(questions)
    print("=" * 80)


if __name__ == "__main__":
    main()
