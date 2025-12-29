import { ClaudeEngine } from './claude-engine';
import { BrowserController } from './browser-controller';
import { TaskRequest, TaskResult, TaskStep, AICommand } from '../shared/types';

export class AutonomousAgent {
  private claudeEngine: ClaudeEngine;
  private browserController: BrowserController;
  private maxStepsDefault = 20;

  constructor(apiKey?: string) {
    this.claudeEngine = new ClaudeEngine(apiKey);
    this.browserController = new BrowserController();
  }

  async initialize(): Promise<void> {
    await this.browserController.initialize();
  }

  async executeTask(taskRequest: TaskRequest): Promise<TaskResult> {
    const steps: TaskStep[] = [];
    const maxSteps = taskRequest.maxSteps || this.maxStepsDefault;
    let currentStep = 0;

    try {
      // Navigate to starting URL if provided
      if (taskRequest.url) {
        await this.browserController.navigate(taskRequest.url);
        steps.push({
          stepNumber: ++currentStep,
          action: `Navigate to ${taskRequest.url}`,
          result: 'Success',
          timestamp: new Date(),
        });
      }

      // Get initial page content
      let pageContent = await this.browserController.getPageContent();

      // Plan the task
      const commands = await this.claudeEngine.planTask(taskRequest, pageContent || undefined);

      console.log(`Generated ${commands.length} commands for task`);

      // Execute each command
      for (const command of commands) {
        if (currentStep >= maxSteps) {
          console.log('Max steps reached');
          break;
        }

        const actionDescription = this.describeCommand(command);
        console.log(`Step ${currentStep + 1}: ${actionDescription}`);

        try {
          const result = await this.browserController.executeCommand(command);

          // Take screenshot after important actions
          let screenshot: string | undefined;
          if (['navigate', 'click'].includes(command.type)) {
            await this.browserController.wait(1000); // Wait for page to stabilize
            screenshot = await this.browserController.takeScreenshot();
          }

          steps.push({
            stepNumber: ++currentStep,
            action: actionDescription,
            result,
            screenshot,
            timestamp: new Date(),
          });

          // Update page content after navigation actions
          if (['navigate', 'click'].includes(command.type)) {
            pageContent = await this.browserController.getPageContent();
          }
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : 'Unknown error';
          steps.push({
            stepNumber: ++currentStep,
            action: actionDescription,
            result: `Error: ${errorMsg}`,
            timestamp: new Date(),
          });

          // Continue with next step on error
          console.error(`Error in step ${currentStep}:`, errorMsg);
        }
      }

      // Get final page content for result summary
      const finalContent = await this.browserController.getPageContent();
      let finalResult = 'Task execution completed';

      if (finalContent) {
        // Ask Claude to summarize what was accomplished
        finalResult = await this.claudeEngine.extractInformation(
          finalContent,
          `Based on the task "${taskRequest.task}", what was accomplished? Provide a brief summary.`
        );
      }

      return {
        success: true,
        task: taskRequest.task,
        steps,
        finalResult,
      };
    } catch (error) {
      return {
        success: false,
        task: taskRequest.task,
        steps,
        finalResult: 'Task failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async chat(message: string): Promise<string> {
    const pageContent = await this.browserController.getPageContent();
    return await this.claudeEngine.chat(message, pageContent || undefined);
  }

  async analyzeCurrentPage(query: string): Promise<string> {
    const screenshot = await this.browserController.takeScreenshot();
    return await this.claudeEngine.analyzePageWithVision(screenshot, query);
  }

  async summarizeCurrentPage(): Promise<string> {
    const content = await this.browserController.getPageContent();
    if (!content) {
      return 'No page loaded';
    }
    return await this.claudeEngine.summarizeContent(content);
  }

  async extractInformation(query: string): Promise<string> {
    const content = await this.browserController.getPageContent();
    if (!content) {
      return 'No page loaded';
    }
    return await this.claudeEngine.extractInformation(content, query);
  }

  getBrowserController(): BrowserController {
    return this.browserController;
  }

  getClaudeEngine(): ClaudeEngine {
    return this.claudeEngine;
  }

  private describeCommand(command: AICommand): string {
    switch (command.type) {
      case 'navigate':
        return `Navigate to ${command.target}`;
      case 'click':
        return `Click element: ${command.selector}`;
      case 'type':
        return `Type "${command.value}" into ${command.selector}`;
      case 'scroll':
        return `Scroll ${command.value || 'down'}`;
      case 'wait':
        return command.selector
          ? `Wait for element: ${command.selector}`
          : `Wait ${command.value}ms`;
      case 'extract':
        return `Extract ${command.target || 'content'}`;
      case 'analyze':
        return 'Analyze page';
      default:
        return `Execute ${command.type}`;
    }
  }

  async close(): Promise<void> {
    await this.browserController.close();
  }
}
