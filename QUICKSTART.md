# Quick Start Guide

Get up and running with AI Web Browser in 5 minutes!

## Prerequisites

- Node.js 18 or higher
- npm (comes with Node.js)
- An Anthropic API key

## Step 1: Get Your API Key

1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (it starts with `sk-ant-`)

## Step 2: Install

```bash
# Clone or download the project
cd ai-web-browser

# Install dependencies
npm install

# Install Playwright browsers
npm run install-browsers
```

## Step 3: Configure

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your API key:

```env
ANTHROPIC_API_KEY=sk-ant-your-api-key-here
```

## Step 4: Choose Your Interface

### Option A: Desktop Application (Recommended for beginners)

```bash
# Build the project
npm run build

# Start the desktop app
npm start
```

You'll see a beautiful desktop browser interface where you can:
- Navigate to websites
- Chat with AI about pages
- Execute autonomous tasks
- Summarize and analyze content

**Try this:**
1. Type a URL in the address bar (e.g., `https://news.ycombinator.com`)
2. Click "Go"
3. Go to the "Chat" tab
4. Ask: "What are the top 3 stories?"

### Option B: API Server (For developers)

```bash
# Start the API server
npm run server
```

The API will run on `http://localhost:3000`

**Try this in another terminal:**
```bash
# Create a session
curl -X POST http://localhost:3000/api/sessions

# Use the sessionId from the response
SESSION_ID="paste-session-id-here"

# Navigate somewhere
curl -X POST http://localhost:3000/api/sessions/$SESSION_ID/navigate \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'

# Chat with AI
curl -X POST http://localhost:3000/api/sessions/$SESSION_ID/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is this page about?"}'
```

### Option C: CLI Tool (For power users)

```bash
# Interactive mode
npm run cli interactive

# Or use specific commands
npm run cli navigate https://example.com
npm run cli task "Search for AI news on Google"
npm run cli summarize https://news.ycombinator.com
```

## Step 5: Try Your First Autonomous Task

### Using Desktop App:

1. Start the app: `npm start`
2. Go to the "Tasks" tab
3. Enter: `Go to Google and search for "AI advancements 2024"`
4. Click "Execute Task"
5. Watch the AI navigate and search automatically!

### Using API:

```bash
curl -X POST http://localhost:3000/api/sessions/$SESSION_ID/task \
  -H "Content-Type: application/json" \
  -d '{
    "task": "Go to Google and search for AI news",
    "url": "https://google.com"
  }'
```

### Using CLI:

```bash
npm run cli task "Search for AI news on Hacker News" --url https://news.ycombinator.com
```

## Common Use Cases

### 1. Research Assistant

```typescript
// examples/research.ts
import { AutonomousAgent } from './src/ai/autonomous-agent';

const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
await agent.initialize();

const result = await agent.executeTask({
  task: 'Research the top 3 AI companies and summarize their main products',
  url: 'https://google.com'
});

console.log(result.finalResult);
```

### 2. Content Summarization

**Desktop:**
- Navigate to any article
- Click "Features" tab
- Click "Summarize"

**API:**
```bash
curl http://localhost:3000/api/sessions/$SESSION_ID/summarize
```

### 3. Information Extraction

**Desktop:**
- Navigate to a page
- Click "Features" → "Extract Data"
- Enter: "Extract all email addresses"

**API:**
```bash
curl -X POST http://localhost:3000/api/sessions/$SESSION_ID/extract \
  -H "Content-Type: application/json" \
  -d '{"query": "Extract all product prices"}'
```

## Tips & Tricks

### Headless Mode

For faster performance without UI:

Edit `.env`:
```env
HEADLESS=true
```

### Increase Task Steps

For complex tasks, increase the step limit:

```typescript
await agent.executeTask({
  task: 'Complex multi-step task',
  maxSteps: 50  // Default is 20
});
```

### Debug Mode

See what's happening:

```bash
# Set environment variable
DEBUG=true npm start
```

### Custom Viewport

Edit `.env`:
```env
DEFAULT_VIEWPORT_WIDTH=1920
DEFAULT_VIEWPORT_HEIGHT=1080
```

## Troubleshooting

### "Browser not initialized"
- Run `npm run install-browsers`
- Check that Playwright is installed correctly

### "API Key not found"
- Verify `.env` file exists
- Check `ANTHROPIC_API_KEY` is set correctly
- No quotes around the key value

### "Navigation timeout"
- Increase timeout in browser-controller.ts
- Check your internet connection
- Some websites may block automation

### "Out of memory"
- Close unused sessions
- Reduce viewport size
- Use headless mode

## Next Steps

- Read the full [README.md](README.md)
- Check out [API.md](API.md) for complete API reference
- Explore [examples/](examples/) for code examples
- Join our community (link TBD)

## Quick Reference

```bash
# Install & Setup
npm install
npm run install-browsers
cp .env.example .env

# Build
npm run build

# Run
npm start                    # Desktop app
npm run server              # API server
npm run cli interactive     # CLI tool

# Examples
npm run example             # Run all examples
npm run example 1           # Run specific example
```

## Support

- GitHub Issues: [Report bugs](https://github.com/your-repo/issues)
- Documentation: [Full docs](README.md)
- API Reference: [API.md](API.md)

---

Happy browsing with AI! 🤖✨
