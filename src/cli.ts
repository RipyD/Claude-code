#!/usr/bin/env node

/**
 * CLI Tool for AI Web Browser
 *
 * Usage:
 *   ai-browser navigate <url>
 *   ai-browser task "<task description>" [--url <starting-url>]
 *   ai-browser chat "<message>" --url <url>
 *   ai-browser summarize <url>
 *   ai-browser extract "<query>" --url <url>
 */

import { AutonomousAgent } from './ai/autonomous-agent';
import * as readline from 'readline';

const args = process.argv.slice(2);
const command = args[0];

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('Error: ANTHROPIC_API_KEY environment variable not set');
    console.error('Please set it in your .env file or export it');
    process.exit(1);
  }

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  try {
    switch (command) {
      case 'navigate':
        await navigateCommand(agent, args);
        break;
      case 'task':
        await taskCommand(agent, args);
        break;
      case 'chat':
        await chatCommand(agent, args);
        break;
      case 'interactive':
        await interactiveMode(agent);
        break;
      case 'summarize':
        await summarizeCommand(agent, args);
        break;
      case 'extract':
        await extractCommand(agent, args);
        break;
      case 'analyze':
        await analyzeCommand(agent, args);
        break;
      case 'help':
      default:
        showHelp();
        break;
    }
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : error);
  } finally {
    await agent.close();
  }
}

async function navigateCommand(agent: AutonomousAgent, args: string[]) {
  const url = args[1];
  if (!url) {
    console.error('Usage: ai-browser navigate <url>');
    return;
  }

  console.log(`Navigating to ${url}...`);
  const result = await agent.getBrowserController().navigate(url);

  if (result.success) {
    console.log(`✓ Success! Title: ${result.title}`);
    const screenshot = await agent.getBrowserController().takeScreenshot();
    console.log(`Screenshot captured (${screenshot.length} bytes)`);
  } else {
    console.error(`✗ Failed: ${result.error}`);
  }
}

async function taskCommand(agent: AutonomousAgent, args: string[]) {
  const taskDescription = args[1];
  if (!taskDescription) {
    console.error('Usage: ai-browser task "<task description>" [--url <starting-url>]');
    return;
  }

  const urlIndex = args.indexOf('--url');
  const url = urlIndex !== -1 ? args[urlIndex + 1] : undefined;

  console.log(`Executing task: ${taskDescription}`);
  if (url) console.log(`Starting URL: ${url}`);

  const result = await agent.executeTask({
    task: taskDescription,
    url,
  });

  console.log('\n' + '='.repeat(50));
  console.log(result.success ? '✓ Task Completed' : '✗ Task Failed');
  console.log('='.repeat(50));
  console.log(`\nResult: ${result.finalResult}\n`);

  if (result.steps.length > 0) {
    console.log('Steps taken:');
    result.steps.forEach(step => {
      console.log(`  ${step.stepNumber}. ${step.action}`);
      console.log(`     → ${step.result}`);
    });
  }

  if (result.error) {
    console.error(`\nError: ${result.error}`);
  }
}

async function chatCommand(agent: AutonomousAgent, args: string[]) {
  const message = args[1];
  const urlIndex = args.indexOf('--url');
  const url = urlIndex !== -1 ? args[urlIndex + 1] : undefined;

  if (!message) {
    console.error('Usage: ai-browser chat "<message>" --url <url>');
    return;
  }

  if (url) {
    console.log(`Navigating to ${url}...`);
    await agent.getBrowserController().navigate(url);
  }

  console.log('\nYou:', message);
  const response = await agent.chat(message);
  console.log('\nAI:', response);
}

async function interactiveMode(agent: AutonomousAgent) {
  console.log('🤖 AI Browser - Interactive Mode');
  console.log('Commands: navigate <url>, chat <message>, summarize, extract <query>, analyze <query>, exit');
  console.log('');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> ',
  });

  rl.prompt();

  rl.on('line', async (line) => {
    const input = line.trim();
    const parts = input.split(' ');
    const cmd = parts[0];

    try {
      switch (cmd) {
        case 'navigate':
          const url = parts.slice(1).join(' ');
          const navResult = await agent.getBrowserController().navigate(url);
          console.log(navResult.success ? `✓ ${navResult.title}` : `✗ ${navResult.error}`);
          break;

        case 'chat':
          const message = parts.slice(1).join(' ');
          const response = await agent.chat(message);
          console.log('AI:', response);
          break;

        case 'summarize':
          const summary = await agent.summarizeCurrentPage();
          console.log('Summary:', summary);
          break;

        case 'extract':
          const extractQuery = parts.slice(1).join(' ');
          const extracted = await agent.extractInformation(extractQuery);
          console.log('Extracted:', extracted);
          break;

        case 'analyze':
          const analyzeQuery = parts.slice(1).join(' ');
          const analysis = await agent.analyzeCurrentPage(analyzeQuery);
          console.log('Analysis:', analysis);
          break;

        case 'url':
          const currentUrl = agent.getBrowserController().getCurrentUrl();
          console.log('Current URL:', currentUrl);
          break;

        case 'exit':
        case 'quit':
          console.log('Goodbye!');
          await agent.close();
          process.exit(0);
          break;

        case 'help':
          console.log('Available commands:');
          console.log('  navigate <url>      - Navigate to a URL');
          console.log('  chat <message>      - Chat with AI about current page');
          console.log('  summarize           - Summarize current page');
          console.log('  extract <query>     - Extract information');
          console.log('  analyze <query>     - Analyze page with vision');
          console.log('  url                 - Show current URL');
          console.log('  exit                - Exit interactive mode');
          break;

        default:
          console.log('Unknown command. Type "help" for available commands.');
      }
    } catch (error) {
      console.error('Error:', error instanceof Error ? error.message : error);
    }

    rl.prompt();
  });

  rl.on('close', async () => {
    console.log('\nGoodbye!');
    await agent.close();
    process.exit(0);
  });
}

async function summarizeCommand(agent: AutonomousAgent, args: string[]) {
  const url = args[1];
  if (!url) {
    console.error('Usage: ai-browser summarize <url>');
    return;
  }

  console.log(`Navigating to ${url}...`);
  await agent.getBrowserController().navigate(url);

  console.log('Generating summary...');
  const summary = await agent.summarizeCurrentPage();
  console.log('\nSummary:');
  console.log(summary);
}

async function extractCommand(agent: AutonomousAgent, args: string[]) {
  const query = args[1];
  const urlIndex = args.indexOf('--url');
  const url = urlIndex !== -1 ? args[urlIndex + 1] : undefined;

  if (!query) {
    console.error('Usage: ai-browser extract "<query>" --url <url>');
    return;
  }

  if (url) {
    console.log(`Navigating to ${url}...`);
    await agent.getBrowserController().navigate(url);
  }

  console.log(`Extracting: ${query}...`);
  const result = await agent.extractInformation(query);
  console.log('\nExtracted Information:');
  console.log(result);
}

async function analyzeCommand(agent: AutonomousAgent, args: string[]) {
  const query = args[1];
  const urlIndex = args.indexOf('--url');
  const url = urlIndex !== -1 ? args[urlIndex + 1] : undefined;

  if (!query) {
    console.error('Usage: ai-browser analyze "<query>" --url <url>');
    return;
  }

  if (url) {
    console.log(`Navigating to ${url}...`);
    await agent.getBrowserController().navigate(url);
  }

  console.log(`Analyzing: ${query}...`);
  const result = await agent.analyzeCurrentPage(query);
  console.log('\nAnalysis:');
  console.log(result);
}

function showHelp() {
  console.log(`
🤖 AI Web Browser - CLI Tool

Usage: ai-browser <command> [options]

Commands:
  navigate <url>                          Navigate to a URL
  task "<description>" [--url <url>]      Execute an autonomous task
  chat "<message>" --url <url>            Chat with AI about a page
  summarize <url>                         Summarize a webpage
  extract "<query>" --url <url>           Extract information from a page
  analyze "<query>" --url <url>           Analyze page with AI vision
  interactive                             Enter interactive mode
  help                                    Show this help message

Examples:
  ai-browser navigate https://example.com
  ai-browser task "Search for AI news on Google" --url https://google.com
  ai-browser chat "What is this page about?" --url https://news.ycombinator.com
  ai-browser summarize https://en.wikipedia.org/wiki/AI
  ai-browser extract "all email addresses" --url https://example.com/contact
  ai-browser interactive

Environment Variables:
  ANTHROPIC_API_KEY    Your Anthropic API key (required)

For more information, visit: https://github.com/your-repo/ai-web-browser
  `);
}

main().catch(console.error);
