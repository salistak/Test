#!/usr/bin/env node
/**
 * Example: Generate interview questions for a Software Engineer position
 */

import InterviewQuestionGenerator from '../interview_questions';


async function main() {
  const context =
    "You are interviewing a candidate for a senior software engineer position " +
    "at a fast-growing SaaS company. The ideal candidate should have strong " +
    "experience with full-stack development, cloud infrastructure (AWS/GCP/Azure), " +
    "and microservices architecture. They should demonstrate excellent problem-solving " +
    "skills, experience with CI/CD pipelines, and the ability to mentor junior " +
    "developers. The role requires someone who can balance technical excellence " +
    "with pragmatic decision-making and can work effectively in an agile environment.";

  const generator = new InterviewQuestionGenerator();

  console.log("Generating interview questions for Software Engineer position...\n");
  console.log("=".repeat(80));
  const questions = await generator.generateQuestions(context);
  console.log(questions);
  console.log("=".repeat(80));
}

main().catch((error) => {
  console.error("Error:", error.message);
  process.exit(1);
});
