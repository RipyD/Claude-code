import Anthropic from '@anthropic-ai/sdk';
import { AICommand, AIResponse, PageContent, TaskRequest } from '../shared/types';

export class ClaudeEngine {
  private client: Anthropic;
  private conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = [];

  constructor(apiKey?: string) {
    this.client = new Anthropic({
      apiKey: apiKey || process.env.ANTHROPIC_API_KEY,
    });
  }

  async chat(message: string, context?: PageContent): Promise<string> {
    const systemPrompt = this.buildSystemPrompt(context);

    this.conversationHistory.push({
      role: 'user',
      content: message,
    });

    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: systemPrompt,
      messages: this.conversationHistory,
    });

    const assistantMessage = response.content[0].type === 'text'
      ? response.content[0].text
      : '';

    this.conversationHistory.push({
      role: 'assistant',
      content: assistantMessage,
    });

    return assistantMessage;
  }

  async analyzePageWithVision(screenshot: string, userQuery: string): Promise<string> {
    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: 'image/png',
                data: screenshot,
              },
            },
            {
              type: 'text',
              text: userQuery,
            },
          ],
        },
      ],
    });

    return response.content[0].type === 'text' ? response.content[0].text : '';
  }

  async planTask(task: TaskRequest, currentPageContent?: PageContent): Promise<AICommand[]> {
    const prompt = this.buildTaskPlanningPrompt(task, currentPageContent);

    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: `You are an autonomous web browsing AI. Your job is to break down user tasks into specific browser actions.

Available actions:
- navigate: Go to a URL
- click: Click an element (provide CSS selector)
- type: Type text into an input (provide selector and text)
- scroll: Scroll the page (up/down)
- wait: Wait for an element or time
- extract: Extract specific information from the page
- analyze: Analyze page content

Respond with a JSON array of commands. Example:
[
  {"type": "navigate", "target": "https://example.com"},
  {"type": "wait", "value": "2000"},
  {"type": "click", "selector": "button.search"},
  {"type": "type", "selector": "input[name='q']", "value": "search query"},
  {"type": "extract", "target": "results"}
]`,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.content[0].type === 'text' ? response.content[0].text : '';

    try {
      // Extract JSON from the response
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (e) {
      console.error('Failed to parse AI commands:', e);
    }

    return [];
  }

  async summarizeContent(content: PageContent): Promise<string> {
    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `Please summarize the following webpage content:\n\nTitle: ${content.title}\nURL: ${content.url}\n\nContent:\n${content.text.substring(0, 10000)}`,
        },
      ],
    });

    return response.content[0].type === 'text' ? response.content[0].text : '';
  }

  async extractInformation(content: PageContent, query: string): Promise<string> {
    const response = await this.client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `From the following webpage, extract: ${query}\n\nPage Title: ${content.title}\nURL: ${content.url}\n\nContent:\n${content.text.substring(0, 10000)}`,
        },
      ],
    });

    return response.content[0].type === 'text' ? response.content[0].text : '';
  }

  private buildSystemPrompt(context?: PageContent): string {
    let prompt = `You are an AI assistant integrated into a web browser. You can help users navigate the web, understand content, and complete tasks.

You have access to the current webpage context and can provide intelligent assistance.`;

    if (context) {
      prompt += `\n\nCurrent Page Context:
- URL: ${context.url}
- Title: ${context.title}
- Content Preview: ${context.text.substring(0, 500)}...
- Available Links: ${context.links.slice(0, 10).map(l => l.text).join(', ')}`;
    }

    return prompt;
  }

  private buildTaskPlanningPrompt(task: TaskRequest, pageContent?: PageContent): string {
    let prompt = `Task: ${task.task}\n\n`;

    if (task.url) {
      prompt += `Starting URL: ${task.url}\n\n`;
    }

    if (pageContent) {
      prompt += `Current Page:
- URL: ${pageContent.url}
- Title: ${pageContent.title}
- Links: ${pageContent.links.slice(0, 20).map(l => `${l.text} (${l.href})`).join(', ')}
\n\n`;
    }

    if (task.context) {
      prompt += `Additional Context: ${task.context}\n\n`;
    }

    prompt += `Please provide a step-by-step plan as browser commands to accomplish this task.`;

    return prompt;
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  getHistory(): Array<{ role: 'user' | 'assistant'; content: string }> {
    return [...this.conversationHistory];
  }
}
