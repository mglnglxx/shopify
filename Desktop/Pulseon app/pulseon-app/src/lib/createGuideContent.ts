import { promises as fs } from 'fs';
import path from 'path';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function createGuideContent(input: Record<string, any>) {
  // 1. load base prompt from file
  const basePrompt = await fs.readFile(
    path.resolve(process.cwd(), 'prompts/guide.prompt'),
    'utf8'
  );

  // 2. append user data
  const finalPrompt = `${basePrompt}

### business data
${JSON.stringify(input, null, 2)}
`;

  // 3. call OpenAI
  const resp = await openai.chat.completions.create({
    model: 'gpt-4o-mini',         // upgrade later if needed
    temperature: 0.7,
    messages: [
      { role: 'system', content: finalPrompt }
    ]
  });

  return resp.choices[0].message.content; // full markdown block
} 