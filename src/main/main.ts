import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { AutonomousAgent } from '../ai/autonomous-agent';
import { TaskRequest } from '../shared/types';

let mainWindow: BrowserWindow | null = null;
let agent: AutonomousAgent | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));

  // Open DevTools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Initialize AI agent
async function initializeAgent() {
  agent = new AutonomousAgent(process.env.ANTHROPIC_API_KEY);
  await agent.initialize();
  console.log('AI Agent initialized');
}

app.on('ready', async () => {
  createWindow();
  await initializeAgent();
});

app.on('window-all-closed', async () => {
  if (agent) {
    await agent.close();
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC Handlers
ipcMain.handle('navigate', async (event, url: string) => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const result = await agent.getBrowserController().navigate(url);
    return { success: true, result };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('execute-task', async (event, taskRequest: TaskRequest) => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const result = await agent.executeTask(taskRequest);
    return { success: true, result };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('chat', async (event, message: string) => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const response = await agent.chat(message);
    return { success: true, response };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('get-content', async () => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const content = await agent.getBrowserController().getPageContent();
    return { success: true, content };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('screenshot', async () => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const screenshot = await agent.getBrowserController().takeScreenshot();
    return { success: true, screenshot };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('summarize', async () => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const summary = await agent.summarizeCurrentPage();
    return { success: true, summary };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('extract', async (event, query: string) => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const result = await agent.extractInformation(query);
    return { success: true, result };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('analyze', async (event, query: string) => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    const result = await agent.analyzeCurrentPage(query);
    return { success: true, result };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('go-back', async () => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    await agent.getBrowserController().goBack();
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('go-forward', async () => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    await agent.getBrowserController().goForward();
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('reload', async () => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  try {
    await agent.getBrowserController().reload();
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});

ipcMain.handle('get-url', async () => {
  if (!agent) return { success: false, error: 'Agent not initialized' };
  const url = agent.getBrowserController().getCurrentUrl();
  return { success: true, url };
});
