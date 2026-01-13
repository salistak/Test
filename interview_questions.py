#!/usr/bin/env python3
"""
Interview Question Generator

Generates thoughtful, open-ended interview questions based on the given context
using Claude AI.
"""

import anthropic
import os
import sys
from typing import Optional


class InterviewQuestionGenerator:
    """Generates interview questions using Claude AI."""

    SYSTEM_PROMPT = (
        "Your task is to generate a series of thoughtful, open-ended questions "
        "for an interview based on the given context. The questions should be "
        "designed to elicit insightful and detailed responses from the interviewee, "
        "allowing them to showcase their knowledge, experience, and critical thinking "
        "skills. Avoid yes/no questions or those with obvious answers. Instead, focus "
        "on questions that encourage reflection, self-assessment, and the sharing of "
        "specific examples or anecdotes."
    )

    def __init__(self, api_key: Optional[str] = None):
        """
        Initialize the generator.

        Args:
            api_key: Anthropic API key. If not provided, reads from ANTHROPIC_API_KEY env var.
        """
        self.client = anthropic.Anthropic(
            api_key=api_key or os.environ.get("ANTHROPIC_API_KEY")
        )

    def generate_questions(
        self,
        context: str,
        model: str = "claude-sonnet-4-5",
        max_tokens: int = 1000,
        temperature: float = 0.5
    ) -> str:
        """
        Generate interview questions based on the provided context.

        Args:
            context: Description of the role, ideal candidate, and other relevant info.
            model: Claude model to use for generation.
            max_tokens: Maximum tokens in the response.
            temperature: Sampling temperature (0-1).

        Returns:
            Generated interview questions as a string.
        """
        message = self.client.messages.create(
            model=model,
            max_tokens=max_tokens,
            temperature=temperature,
            system=self.SYSTEM_PROMPT,
            messages=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": context
                        }
                    ]
                }
            ]
        )

        return message.content[0].text


def main():
    """Main entry point for command-line usage."""
    if len(sys.argv) < 2:
        print("Usage: python interview_questions.py <context>")
        print("\nExample:")
        print('  python interview_questions.py "You are interviewing a candidate for..."')
        sys.exit(1)

    context = sys.argv[1]

    # Check for API key
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("Error: ANTHROPIC_API_KEY environment variable not set.")
        print("Please set it with: export ANTHROPIC_API_KEY='your-api-key'")
        sys.exit(1)

    generator = InterviewQuestionGenerator()

    print("Generating interview questions...\n")
    questions = generator.generate_questions(context)
    print(questions)


if __name__ == "__main__":
    main()
