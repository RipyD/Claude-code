import { chromium, Browser, Page, BrowserContext } from 'playwright';
import { BrowserConfig, PageContent, NavigationResult, AICommand } from '../shared/types';
import * as cheerio from 'cheerio';

export class BrowserController {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;
  private config: BrowserConfig;

  constructor(config?: Partial<BrowserConfig>) {
    this.config = {
      headless: config?.headless ?? false,
      viewport: config?.viewport ?? { width: 1280, height: 720 },
      userAgent: config?.userAgent,
    };
  }

  async initialize(): Promise<void> {
    this.browser = await chromium.launch({
      headless: this.config.headless,
    });

    this.context = await this.browser.newContext({
      viewport: this.config.viewport,
      userAgent: this.config.userAgent,
    });

    this.page = await this.context.newPage();
  }

  async navigate(url: string): Promise<NavigationResult> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }

    try {
      const response = await this.page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });

      const title = await this.page.title();

      return {
        url: this.page.url(),
        title,
        success: response?.ok() ?? false,
      };
    } catch (error) {
      return {
        url,
        title: '',
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async getPageContent(): Promise<PageContent | null> {
    if (!this.page) return null;

    const url = this.page.url();
    const title = await this.page.title();
    const html = await this.page.content();

    // Extract text content
    const text = await this.page.evaluate(() => {
      return document.body.innerText;
    });

    // Use cheerio to parse and extract links and images
    const $ = cheerio.load(html);

    const links = $('a')
      .map((_, el) => ({
        text: $(el).text().trim(),
        href: $(el).attr('href') || '',
      }))
      .get()
      .filter(link => link.href && link.text);

    const images = $('img')
      .map((_, el) => ({
        alt: $(el).attr('alt') || '',
        src: $(el).attr('src') || '',
      }))
      .get()
      .filter(img => img.src);

    return {
      url,
      title,
      text,
      html,
      links,
      images,
    };
  }

  async takeScreenshot(): Promise<string> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }

    const screenshot = await this.page.screenshot({
      type: 'png',
      fullPage: false,
    });

    return screenshot.toString('base64');
  }

  async click(selector: string): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }

    await this.page.click(selector, { timeout: 5000 });
  }

  async type(selector: string, text: string): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }

    await this.page.fill(selector, text);
  }

  async scroll(direction: 'up' | 'down', amount: number = 500): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }

    const scrollAmount = direction === 'down' ? amount : -amount;
    await this.page.evaluate((scroll) => {
      window.scrollBy(0, scroll);
    }, scrollAmount);
  }

  async wait(milliseconds: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  async waitForSelector(selector: string, timeout: number = 5000): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }

    await this.page.waitForSelector(selector, { timeout });
  }

  async executeCommand(command: AICommand): Promise<string> {
    try {
      switch (command.type) {
        case 'navigate':
          if (!command.target) throw new Error('Navigate requires target URL');
          const navResult = await this.navigate(command.target);
          return navResult.success ? `Navigated to ${navResult.title}` : `Failed: ${navResult.error}`;

        case 'click':
          if (!command.selector) throw new Error('Click requires selector');
          await this.click(command.selector);
          return `Clicked element: ${command.selector}`;

        case 'type':
          if (!command.selector || !command.value) {
            throw new Error('Type requires selector and value');
          }
          await this.type(command.selector, command.value);
          return `Typed "${command.value}" into ${command.selector}`;

        case 'scroll':
          const direction = command.value === 'up' ? 'up' : 'down';
          await this.scroll(direction);
          return `Scrolled ${direction}`;

        case 'wait':
          if (command.selector) {
            await this.waitForSelector(command.selector);
            return `Waited for element: ${command.selector}`;
          } else if (command.value) {
            await this.wait(parseInt(command.value));
            return `Waited ${command.value}ms`;
          }
          return 'Wait command completed';

        case 'extract':
        case 'analyze':
          const content = await this.getPageContent();
          return `Extracted content from: ${content?.title}`;

        default:
          return `Unknown command type: ${command.type}`;
      }
    } catch (error) {
      return `Error executing ${command.type}: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  }

  async goBack(): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }
    await this.page.goBack();
  }

  async goForward(): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }
    await this.page.goForward();
  }

  async reload(): Promise<void> {
    if (!this.page) {
      throw new Error('Browser not initialized');
    }
    await this.page.reload();
  }

  getCurrentUrl(): string | null {
    return this.page?.url() ?? null;
  }

  async close(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.context = null;
      this.page = null;
    }
  }
}
