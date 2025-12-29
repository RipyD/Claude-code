// Shared types for AI Web Browser

export interface BrowserConfig {
  headless: boolean;
  viewport: {
    width: number;
    height: number;
  };
  userAgent?: string;
}

export interface NavigationResult {
  url: string;
  title: string;
  success: boolean;
  error?: string;
}

export interface AICommand {
  type: 'navigate' | 'click' | 'type' | 'extract' | 'summarize' | 'analyze' | 'scroll' | 'wait';
  target?: string;
  value?: string;
  selector?: string;
}

export interface AIResponse {
  success: boolean;
  message: string;
  data?: any;
  commands?: AICommand[];
  screenshot?: string;
}

export interface PageContent {
  url: string;
  title: string;
  text: string;
  html: string;
  links: Array<{ text: string; href: string }>;
  images: Array<{ alt: string; src: string }>;
}

export interface TaskRequest {
  task: string;
  url?: string;
  context?: string;
  maxSteps?: number;
}

export interface TaskStep {
  stepNumber: number;
  action: string;
  result: string;
  screenshot?: string;
  timestamp: Date;
}

export interface TaskResult {
  success: boolean;
  task: string;
  steps: TaskStep[];
  finalResult: string;
  error?: string;
}

export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface BrowserSession {
  id: string;
  createdAt: Date;
  currentUrl?: string;
  history: string[];
  conversations: ConversationMessage[];
}
