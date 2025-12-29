import express, { Request, Response } from 'express';
import cors from 'cors';
import { AutonomousAgent } from '../ai/autonomous-agent';
import { TaskRequest } from '../shared/types';

const app = express();
const port = process.env.API_PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Store active browser sessions
const sessions = new Map<string, AutonomousAgent>();

// Generate session ID
function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
}

// Create a new browser session
app.post('/api/sessions', async (req: Request, res: Response) => {
  try {
    const sessionId = generateSessionId();
    const agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
    await agent.initialize();
    sessions.set(sessionId, agent);

    res.json({
      success: true,
      sessionId,
      message: 'Browser session created',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Navigate to URL
app.post('/api/sessions/:sessionId/navigate', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const { url } = req.body;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const result = await agent.getBrowserController().navigate(url);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Execute a task
app.post('/api/sessions/:sessionId/task', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const taskRequest: TaskRequest = req.body;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const result = await agent.executeTask(taskRequest);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Chat with AI about current page
app.post('/api/sessions/:sessionId/chat', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const { message } = req.body;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const response = await agent.chat(message);
    res.json({ success: true, response });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Get page content
app.get('/api/sessions/:sessionId/content', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const content = await agent.getBrowserController().getPageContent();
    res.json({ success: true, content });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Take screenshot
app.get('/api/sessions/:sessionId/screenshot', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const screenshot = await agent.getBrowserController().takeScreenshot();
    res.json({ success: true, screenshot });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Summarize current page
app.get('/api/sessions/:sessionId/summarize', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const summary = await agent.summarizeCurrentPage();
    res.json({ success: true, summary });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Extract information
app.post('/api/sessions/:sessionId/extract', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const { query } = req.body;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const result = await agent.extractInformation(query);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Analyze page with vision
app.post('/api/sessions/:sessionId/analyze', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const { query } = req.body;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    const result = await agent.analyzeCurrentPage(query);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Close session
app.delete('/api/sessions/:sessionId', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const agent = sessions.get(sessionId);
    if (!agent) {
      return res.status(404).json({ success: false, error: 'Session not found' });
    }

    await agent.close();
    sessions.delete(sessionId);

    res.json({ success: true, message: 'Session closed' });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// List all sessions
app.get('/api/sessions', (req: Request, res: Response) => {
  const sessionList = Array.from(sessions.keys()).map(id => ({
    sessionId: id,
    url: sessions.get(id)?.getBrowserController().getCurrentUrl(),
  }));

  res.json({ success: true, sessions: sessionList });
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', activeSessions: sessions.size });
});

// Start server
app.listen(port, () => {
  console.log(`AI Browser API Server running on http://localhost:${port}`);
  console.log(`API Endpoints:`);
  console.log(`  POST   /api/sessions - Create new browser session`);
  console.log(`  POST   /api/sessions/:id/navigate - Navigate to URL`);
  console.log(`  POST   /api/sessions/:id/task - Execute autonomous task`);
  console.log(`  POST   /api/sessions/:id/chat - Chat with AI`);
  console.log(`  GET    /api/sessions/:id/content - Get page content`);
  console.log(`  GET    /api/sessions/:id/screenshot - Take screenshot`);
  console.log(`  DELETE /api/sessions/:id - Close session`);
});

export default app;
