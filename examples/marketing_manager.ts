#!/usr/bin/env node
/**
 * Example: Generate interview questions for a Marketing Manager position
 */

import InterviewQuestionGenerator from '../interview_questions';


async function main() {
  const context =
    "You are interviewing a candidate for a marketing manager position at a " +
    "well-established e-commerce company. The ideal candidate should have " +
    "experience developing and executing multi-channel marketing campaigns, " +
    "strong analytical skills, and the ability to collaborate effectively with " +
    "cross-functional teams. They should also be passionate about staying " +
    "up-to-date with the latest marketing trends and technologies.";

  const generator = new InterviewQuestionGenerator();

  console.log("Generating interview questions for Marketing Manager position...\n");
  console.log("=".repeat(80));
  const questions = await generator.generateQuestions(context);
  console.log(questions);
  console.log("=".repeat(80));
}

main().catch((error) => {
  console.error("Error:", error.message);
  process.exit(1);
});
