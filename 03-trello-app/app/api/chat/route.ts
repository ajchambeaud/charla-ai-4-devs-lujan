import { openai } from '@ai-sdk/openai';
import { streamText, convertToModelMessages } from 'ai';
import { tools, systemPrompt } from '@/lib/tools';

export async function POST(req: Request) {
  const { messages } = await req.json();

  console.log('📨 Chat request received with', messages.length, 'messages');

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system: systemPrompt,
    messages: convertToModelMessages(messages),
    tools,
    onStepFinish: (step) => {
      console.log('✅ Step finished:', {
        stepType: step.stepType,
        toolCalls: step.toolCalls?.length || 0,
        toolResults: step.toolResults?.length || 0,
      });
    },
  });

  return result.toUIMessageStreamResponse();
}
