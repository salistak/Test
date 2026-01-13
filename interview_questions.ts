#!/usr/bin/env node
/**
 * Interview Question Generator
 *
 * Generates thoughtful, open-ended interview questions based on the given context
 * using Claude AI.
 */

import Anthropic from "@anthropic-ai/sdk";

/**
 * Generates interview questions using Claude AI.
 */
class InterviewQuestionGenerator {
  private client: Anthropic;

  private static readonly SYSTEM_PROMPT =
    "Your task is to generate a series of thoughtful, open-ended questions " +
    "for an interview based on the given context. The questions should be " +
    "designed to elicit insightful and detailed responses from the interviewee, " +
    "allowing them to showcase their knowledge, experience, and critical thinking " +
    "skills. Avoid yes/no questions or those with obvious answers. Instead, focus " +
    "on questions that encourage reflection, self-assessment, and the sharing of " +
    "specific examples or anecdotes.";

  /**
   * Initialize the generator.
   * @param apiKey - Anthropic API key. If not provided, reads from ANTHROPIC_API_KEY env var.
   */
  constructor(apiKey?: string) {
    this.client = new Anthropic({
      apiKey: apiKey || process.env.ANTHROPIC_API_KEY,
    });
  }

  /**
   * Generate interview questions based on the provided context.
   * @param context - Description of the role, ideal candidate, and other relevant info.
   * @param model - Claude model to use for generation.
   * @param maxTokens - Maximum tokens in the response.
   * @param temperature - Sampling temperature (0-1).
   * @returns Generated interview questions as a string.
   */
  async generateQuestions(
    context: string,
    model: string = "claude-sonnet-4-5",
    maxTokens: number = 1000,
    temperature: number = 0.5
  ): Promise<string> {
    const message = await this.client.messages.create({
      model,
      max_tokens: maxTokens,
      temperature,
      system: InterviewQuestionGenerator.SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: context,
            },
          ],
        },
      ],
    });

    if (message.content[0].type === "text") {
      return message.content[0].text;
    }

    throw new Error("Unexpected response format from API");
  }
}

/**
 * Main entry point for command-line usage.
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 1) {
    console.log("Usage: ts-node interview_questions.ts <context>");
    console.log("\nExample:");
    console.log('  ts-node interview_questions.ts "You are interviewing a candidate for..."');
    process.exit(1);
  }

  const context = args[0];

  // Check for API key
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("Error: ANTHROPIC_API_KEY environment variable not set.");
    console.error("Please set it with: export ANTHROPIC_API_KEY='your-api-key'");
    process.exit(1);
  }

  const generator = new InterviewQuestionGenerator();

  console.log("Generating interview questions...\n");
  const questions = await generator.generateQuestions(context);
  console.log(questions);
}

// Run main if this file is executed directly
if (require.main === module) {
  main().catch((error) => {
    console.error("Error:", error.message);
    process.exit(1);
  });
}

export default InterviewQuestionGenerator;
