/**
 * Basic Usage Examples for AI Web Browser
 */

import { AutonomousAgent } from '../src/ai/autonomous-agent';

async function basicNavigation() {
  console.log('Example 1: Basic Navigation\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  // Navigate to a website
  await agent.getBrowserController().navigate('https://example.com');

  // Get page content
  const content = await agent.getBrowserController().getPageContent();
  console.log('Page Title:', content?.title);
  console.log('Page URL:', content?.url);

  await agent.close();
}

async function chatWithPage() {
  console.log('\nExample 2: Chat with Current Page\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  await agent.getBrowserController().navigate('https://news.ycombinator.com');

  // Ask questions about the page
  const response1 = await agent.chat('What are the top 3 stories on this page?');
  console.log('AI Response:', response1);

  const response2 = await agent.chat('What is this website about?');
  console.log('AI Response:', response2);

  await agent.close();
}

async function summarizeWebpage() {
  console.log('\nExample 3: Summarize Webpage\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  await agent.getBrowserController().navigate('https://en.wikipedia.org/wiki/Artificial_intelligence');

  const summary = await agent.summarizeCurrentPage();
  console.log('Summary:', summary);

  await agent.close();
}

async function extractInformation() {
  console.log('\nExample 4: Extract Specific Information\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  await agent.getBrowserController().navigate('https://example.com/products');

  const prices = await agent.extractInformation('List all product prices');
  console.log('Extracted Prices:', prices);

  const emails = await agent.extractInformation('Find all email addresses on this page');
  console.log('Extracted Emails:', emails);

  await agent.close();
}

async function autonomousTask() {
  console.log('\nExample 5: Autonomous Task Execution\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  const result = await agent.executeTask({
    task: 'Go to Google and search for "OpenAI GPT-4"',
    url: 'https://google.com',
    maxSteps: 10,
  });

  console.log('Task Success:', result.success);
  console.log('Final Result:', result.finalResult);
  console.log('\nSteps taken:');
  result.steps.forEach(step => {
    console.log(`${step.stepNumber}. ${step.action} - ${step.result}`);
  });

  await agent.close();
}

async function visionAnalysis() {
  console.log('\nExample 6: Visual Page Analysis\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  await agent.getBrowserController().navigate('https://example.com');

  const analysis = await agent.analyzeCurrentPage(
    'Describe the layout and main visual elements of this page'
  );
  console.log('Visual Analysis:', analysis);

  await agent.close();
}

async function multiStepAutomation() {
  console.log('\nExample 7: Multi-Step Automation\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  const result = await agent.executeTask({
    task: `
      1. Go to a news website
      2. Find the latest article about technology
      3. Extract the article title and summary
    `,
    url: 'https://news.ycombinator.com',
    maxSteps: 15,
  });

  console.log('Automation Result:', result.finalResult);

  await agent.close();
}

async function formInteraction() {
  console.log('\nExample 8: Form Interaction\n');

  const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();

  const result = await agent.executeTask({
    task: 'Fill out the search form with "AI web browser" and submit it',
    url: 'https://duckduckgo.com',
    maxSteps: 5,
  });

  console.log('Form Interaction Result:', result.finalResult);

  await agent.close();
}

// Run all examples
async function runAllExamples() {
  try {
    await basicNavigation();
    await chatWithPage();
    await summarizeWebpage();
    await extractInformation();
    await autonomousTask();
    await visionAnalysis();
    await multiStepAutomation();
    await formInteraction();
  } catch (error) {
    console.error('Error running examples:', error);
  }
}

// Run specific example
const exampleNumber = process.argv[2] ? parseInt(process.argv[2]) : 0;

if (exampleNumber === 0) {
  console.log('Running all examples...\n');
  runAllExamples();
} else {
  const examples = [
    basicNavigation,
    chatWithPage,
    summarizeWebpage,
    extractInformation,
    autonomousTask,
    visionAnalysis,
    multiStepAutomation,
    formInteraction,
  ];

  if (exampleNumber > 0 && exampleNumber <= examples.length) {
    examples[exampleNumber - 1]();
  } else {
    console.log(`Usage: ts-node examples/basic-usage.ts [1-${examples.length}]`);
    console.log('Examples:');
    console.log('  1. Basic Navigation');
    console.log('  2. Chat with Page');
    console.log('  3. Summarize Webpage');
    console.log('  4. Extract Information');
    console.log('  5. Autonomous Task');
    console.log('  6. Vision Analysis');
    console.log('  7. Multi-Step Automation');
    console.log('  8. Form Interaction');
  }
}
