# Interview Question Generator

Generate thoughtful, open-ended interview questions using Claude AI. This tool creates insightful questions designed to elicit detailed responses from candidates, allowing them to showcase their knowledge, experience, and critical thinking skills.

## Features

- Generates context-aware interview questions
- Focuses on open-ended questions that encourage reflection
- Avoids yes/no questions and obvious answers
- Available in both Python and TypeScript
- Easy-to-use command-line interface

## Prerequisites

- Python 3.7+ (for Python implementation)
- Node.js 16+ (for TypeScript implementation)
- Anthropic API key

## Installation

### Python

```bash
pip install -r requirements.txt
```

### TypeScript

```bash
npm install
```

## Configuration

Set your Anthropic API key as an environment variable:

```bash
export ANTHROPIC_API_KEY='your-api-key-here'
```

## Usage

### Python

```bash
python interview_questions.py "You are interviewing a candidate for a marketing manager position at a well-established e-commerce company. The ideal candidate should have experience developing and executing multi-channel marketing campaigns, strong analytical skills, and the ability to collaborate effectively with cross-functional teams. They should also be passionate about staying up-to-date with the latest marketing trends and technologies."
```

### TypeScript

```bash
ts-node interview_questions.ts "You are interviewing a candidate for a marketing manager position at a well-established e-commerce company. The ideal candidate should have experience developing and executing multi-channel marketing campaigns, strong analytical skills, and the ability to collaborate effectively with cross-functional teams. They should also be passionate about staying up-to-date with the latest marketing trends and technologies."
```

### Programmatic Usage

#### Python

```python
from interview_questions import InterviewQuestionGenerator

generator = InterviewQuestionGenerator(api_key="your-api-key")
context = "You are interviewing a candidate for..."
questions = generator.generate_questions(context)
print(questions)
```

#### TypeScript

```typescript
import InterviewQuestionGenerator from './interview_questions';

const generator = new InterviewQuestionGenerator("your-api-key");
const context = "You are interviewing a candidate for...";
const questions = await generator.generateQuestions(context);
console.log(questions);
```

## Example Output

Given the marketing manager context above, the tool generates questions like:

1. Can you walk me through a successful multi-channel marketing campaign you developed and executed in your previous role? What were the challenges you faced, and how did you overcome them?

2. How do you measure the success of your marketing campaigns, and what metrics do you focus on? Can you provide an example of how you used data and analytics to optimize a campaign's performance?

3. In your experience, what are the key elements of a successful e-commerce marketing strategy? How do you ensure that your strategies align with the company's overall business objectives?

4. Can you share an example of a time when you had to collaborate with a cross-functional team (e.g., product, sales, or customer service) to achieve a marketing goal? What challenges did you encounter, and how did you foster effective collaboration?

5. How do you stay informed about the latest marketing trends and technologies, and how have you applied this knowledge to improve your marketing strategies or campaigns?

6. Can you describe a time when a marketing campaign you were involved in didn't perform as expected? What did you learn from the experience, and how did you apply those lessons to future campaigns?

7. Our company values innovation and continuous improvement. Can you share an example of a time when you introduced a new marketing approach, tool, or technology that significantly impacted your team's performance or results?

## Customization

Both implementations support customization of:

- `model`: Claude model to use (default: "claude-sonnet-4-5")
- `max_tokens`: Maximum tokens in response (default: 1000)
- `temperature`: Sampling temperature 0-1 (default: 0.5)

### Python

```python
questions = generator.generate_questions(
    context=context,
    model="claude-opus-4",
    max_tokens=1500,
    temperature=0.7
)
```

### TypeScript

```typescript
const questions = await generator.generateQuestions(
    context,
    "claude-opus-4",
    1500,
    0.7
);
```

## Examples

See the `examples/` directory for sample usage scenarios:

- `marketing_manager.py` / `marketing_manager.ts` - Marketing manager interview
- `software_engineer.py` / `software_engineer.ts` - Software engineer interview

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
