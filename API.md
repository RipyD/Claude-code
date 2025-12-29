# API Documentation

Complete API reference for the AI Web Browser programmatic interface.

## Base URL

```
http://localhost:3000
```

## Authentication

Currently, the API uses the `ANTHROPIC_API_KEY` environment variable set on the server. Future versions may include API key authentication for clients.

## Endpoints

### Session Management

#### Create Session

Creates a new browser session.

**Request:**
```http
POST /api/sessions
```

**Response:**
```json
{
  "success": true,
  "sessionId": "session_1234567890_abc123",
  "message": "Browser session created"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/sessions
```

---

#### List Sessions

Get all active browser sessions.

**Request:**
```http
GET /api/sessions
```

**Response:**
```json
{
  "success": true,
  "sessions": [
    {
      "sessionId": "session_1234567890_abc123",
      "url": "https://example.com"
    }
  ]
}
```

---

#### Close Session

Close and cleanup a browser session.

**Request:**
```http
DELETE /api/sessions/:sessionId
```

**Response:**
```json
{
  "success": true,
  "message": "Session closed"
}
```

---

### Navigation

#### Navigate to URL

Navigate the browser to a specific URL.

**Request:**
```http
POST /api/sessions/:sessionId/navigate
Content-Type: application/json

{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "success": true,
  "result": {
    "url": "https://example.com",
    "title": "Example Domain",
    "success": true
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/sessions/SESSION_ID/navigate \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

---

### AI Features

#### Chat

Chat with AI about the current page.

**Request:**
```http
POST /api/sessions/:sessionId/chat
Content-Type: application/json

{
  "message": "What is this page about?"
}
```

**Response:**
```json
{
  "success": true,
  "response": "This page is about..."
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/sessions/SESSION_ID/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is this page about?"}'
```

---

#### Execute Task

Execute an autonomous task with AI.

**Request:**
```http
POST /api/sessions/:sessionId/task
Content-Type: application/json

{
  "task": "Search for AI news and summarize top 3 results",
  "url": "https://google.com",
  "context": "Focus on recent developments",
  "maxSteps": 20
}
```

**Parameters:**
- `task` (required): Task description
- `url` (optional): Starting URL
- `context` (optional): Additional context for AI
- `maxSteps` (optional): Maximum automation steps (default: 20)

**Response:**
```json
{
  "success": true,
  "result": {
    "success": true,
    "task": "Search for AI news...",
    "steps": [
      {
        "stepNumber": 1,
        "action": "Navigate to https://google.com",
        "result": "Success",
        "timestamp": "2024-01-01T12:00:00.000Z"
      }
    ],
    "finalResult": "Completed successfully..."
  }
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/sessions/SESSION_ID/task \
  -H "Content-Type: application/json" \
  -d '{
    "task": "Find the latest AI news",
    "url": "https://news.ycombinator.com",
    "maxSteps": 10
  }'
```

---

#### Summarize Page

Get AI-generated summary of current page.

**Request:**
```http
GET /api/sessions/:sessionId/summarize
```

**Response:**
```json
{
  "success": true,
  "summary": "This page discusses..."
}
```

**Example:**
```bash
curl http://localhost:3000/api/sessions/SESSION_ID/summarize
```

---

#### Extract Information

Extract specific information from the page.

**Request:**
```http
POST /api/sessions/:sessionId/extract
Content-Type: application/json

{
  "query": "Extract all email addresses"
}
```

**Response:**
```json
{
  "success": true,
  "result": "Found the following email addresses: contact@example.com, info@example.com"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/sessions/SESSION_ID/extract \
  -H "Content-Type: application/json" \
  -d '{"query": "Extract all product prices"}'
```

---

#### Analyze with Vision

Analyze page using AI vision capabilities.

**Request:**
```http
POST /api/sessions/:sessionId/analyze
Content-Type: application/json

{
  "query": "What products are visible on this page?"
}
```

**Response:**
```json
{
  "success": true,
  "result": "I can see several products displayed..."
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/sessions/SESSION_ID/analyze \
  -H "Content-Type: application/json" \
  -d '{"query": "Describe the layout of this page"}'
```

---

### Content

#### Get Page Content

Retrieve structured content from current page.

**Request:**
```http
GET /api/sessions/:sessionId/content
```

**Response:**
```json
{
  "success": true,
  "content": {
    "url": "https://example.com",
    "title": "Example Domain",
    "text": "Example Domain\nThis domain is for use...",
    "html": "<!doctype html>...",
    "links": [
      {
        "text": "More information...",
        "href": "https://www.iana.org/domains/example"
      }
    ],
    "images": [
      {
        "alt": "Example image",
        "src": "https://example.com/image.png"
      }
    ]
  }
}
```

**Example:**
```bash
curl http://localhost:3000/api/sessions/SESSION_ID/content
```

---

#### Take Screenshot

Capture screenshot of current page.

**Request:**
```http
GET /api/sessions/:sessionId/screenshot
```

**Response:**
```json
{
  "success": true,
  "screenshot": "iVBORw0KGgoAAAANSUhEUgAAA..."
}
```

The `screenshot` field contains a base64-encoded PNG image.

**Example:**
```bash
curl http://localhost:3000/api/sessions/SESSION_ID/screenshot \
  | jq -r '.screenshot' \
  | base64 -d > screenshot.png
```

---

### Health Check

#### Server Health

Check if API server is running.

**Request:**
```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "activeSessions": 2
}
```

---

## Error Responses

All endpoints may return error responses in this format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

Common HTTP status codes:
- `200` - Success
- `404` - Session not found
- `500` - Server error

---

## TypeScript Client Example

```typescript
import axios from 'axios';

class AIBrowserClient {
  private baseUrl: string;
  private sessionId?: string;

  constructor(baseUrl = 'http://localhost:3000') {
    this.baseUrl = baseUrl;
  }

  async createSession() {
    const response = await axios.post(`${this.baseUrl}/api/sessions`);
    this.sessionId = response.data.sessionId;
    return this.sessionId;
  }

  async navigate(url: string) {
    if (!this.sessionId) throw new Error('No active session');
    const response = await axios.post(
      `${this.baseUrl}/api/sessions/${this.sessionId}/navigate`,
      { url }
    );
    return response.data;
  }

  async executeTask(task: string, url?: string, maxSteps = 20) {
    if (!this.sessionId) throw new Error('No active session');
    const response = await axios.post(
      `${this.baseUrl}/api/sessions/${this.sessionId}/task`,
      { task, url, maxSteps }
    );
    return response.data.result;
  }

  async chat(message: string) {
    if (!this.sessionId) throw new Error('No active session');
    const response = await axios.post(
      `${this.baseUrl}/api/sessions/${this.sessionId}/chat`,
      { message }
    );
    return response.data.response;
  }

  async summarize() {
    if (!this.sessionId) throw new Error('No active session');
    const response = await axios.get(
      `${this.baseUrl}/api/sessions/${this.sessionId}/summarize`
    );
    return response.data.summary;
  }

  async extract(query: string) {
    if (!this.sessionId) throw new Error('No active session');
    const response = await axios.post(
      `${this.baseUrl}/api/sessions/${this.sessionId}/extract`,
      { query }
    );
    return response.data.result;
  }

  async getContent() {
    if (!this.sessionId) throw new Error('No active session');
    const response = await axios.get(
      `${this.baseUrl}/api/sessions/${this.sessionId}/content`
    );
    return response.data.content;
  }

  async screenshot() {
    if (!this.sessionId) throw new Error('No active session');
    const response = await axios.get(
      `${this.baseUrl}/api/sessions/${this.sessionId}/screenshot`
    );
    return response.data.screenshot;
  }

  async close() {
    if (!this.sessionId) throw new Error('No active session');
    await axios.delete(`${this.baseUrl}/api/sessions/${this.sessionId}`);
    this.sessionId = undefined;
  }
}

// Usage
async function example() {
  const client = new AIBrowserClient();

  await client.createSession();
  await client.navigate('https://example.com');

  const summary = await client.summarize();
  console.log('Summary:', summary);

  const response = await client.chat('What is this page about?');
  console.log('AI:', response);

  await client.close();
}
```

---

## Python Client Example

```python
import requests
import base64

class AIBrowserClient:
    def __init__(self, base_url='http://localhost:3000'):
        self.base_url = base_url
        self.session_id = None

    def create_session(self):
        response = requests.post(f'{self.base_url}/api/sessions')
        self.session_id = response.json()['sessionId']
        return self.session_id

    def navigate(self, url):
        response = requests.post(
            f'{self.base_url}/api/sessions/{self.session_id}/navigate',
            json={'url': url}
        )
        return response.json()

    def execute_task(self, task, url=None, max_steps=20):
        response = requests.post(
            f'{self.base_url}/api/sessions/{self.session_id}/task',
            json={'task': task, 'url': url, 'maxSteps': max_steps}
        )
        return response.json()['result']

    def chat(self, message):
        response = requests.post(
            f'{self.base_url}/api/sessions/{self.session_id}/chat',
            json={'message': message}
        )
        return response.json()['response']

    def summarize(self):
        response = requests.get(
            f'{self.base_url}/api/sessions/{self.session_id}/summarize'
        )
        return response.json()['summary']

    def extract(self, query):
        response = requests.post(
            f'{self.base_url}/api/sessions/{self.session_id}/extract',
            json={'query': query}
        )
        return response.json()['result']

    def screenshot(self, save_path=None):
        response = requests.get(
            f'{self.base_url}/api/sessions/{self.session_id}/screenshot'
        )
        screenshot_b64 = response.json()['screenshot']

        if save_path:
            with open(save_path, 'wb') as f:
                f.write(base64.b64decode(screenshot_b64))

        return screenshot_b64

    def close(self):
        requests.delete(f'{self.base_url}/api/sessions/{self.session_id}')
        self.session_id = None

# Usage
client = AIBrowserClient()
client.create_session()
client.navigate('https://example.com')
summary = client.summarize()
print('Summary:', summary)
client.close()
```

---

## Rate Limiting

Currently, there is no rate limiting implemented. It's recommended to:
- Be respectful of target websites
- Implement your own rate limiting if needed
- Monitor Claude API usage and costs

---

## Best Practices

1. **Always close sessions** when done to free up resources
2. **Use appropriate maxSteps** for tasks to avoid runaway automation
3. **Handle errors gracefully** - network issues and timeouts can occur
4. **Monitor costs** - AI API calls can accumulate quickly
5. **Respect robots.txt** - check if automation is allowed
6. **Use headless mode** in production for better performance

---

## Webhook Support (Coming Soon)

Future versions will support webhooks for:
- Task completion notifications
- Error alerts
- Progress updates

---

For more information, see the main [README.md](README.md)
