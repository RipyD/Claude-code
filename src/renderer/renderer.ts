const { ipcRenderer } = require('electron');

// DOM Elements
const urlBar = document.getElementById('urlBar') as HTMLInputElement;
const goBtn = document.getElementById('goBtn') as HTMLButtonElement;
const backBtn = document.getElementById('backBtn') as HTMLButtonElement;
const forwardBtn = document.getElementById('forwardBtn') as HTMLButtonElement;
const reloadBtn = document.getElementById('reloadBtn') as HTMLButtonElement;
const screenshotContainer = document.getElementById('screenshotContainer') as HTMLDivElement;
const chatMessages = document.getElementById('chatMessages') as HTMLDivElement;
const chatInput = document.getElementById('chatInput') as HTMLInputElement;
const sendBtn = document.getElementById('sendBtn') as HTMLButtonElement;
const taskInput = document.getElementById('taskInput') as HTMLTextAreaElement;
const executeTaskBtn = document.getElementById('executeTaskBtn') as HTMLButtonElement;
const taskResult = document.getElementById('taskResult') as HTMLDivElement;
const featureResult = document.getElementById('featureResult') as HTMLDivElement;

// Tab handling
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');

        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        tabContents.forEach(content => {
            content.style.display = 'none';
        });

        const targetContent = document.getElementById(`${targetTab}-tab`);
        if (targetContent) {
            targetContent.style.display = 'block';
        }
    });
});

// Navigation
goBtn.addEventListener('click', async () => {
    const url = urlBar.value.trim();
    if (url) {
        await navigate(url);
    }
});

urlBar.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
        const url = urlBar.value.trim();
        if (url) {
            await navigate(url);
        }
    }
});

backBtn.addEventListener('click', async () => {
    const result = await ipcRenderer.invoke('go-back');
    if (result.success) {
        await refreshScreenshot();
        await updateUrlBar();
    }
});

forwardBtn.addEventListener('click', async () => {
    const result = await ipcRenderer.invoke('go-forward');
    if (result.success) {
        await refreshScreenshot();
        await updateUrlBar();
    }
});

reloadBtn.addEventListener('click', async () => {
    const result = await ipcRenderer.invoke('reload');
    if (result.success) {
        await refreshScreenshot();
    }
});

async function navigate(url: string) {
    // Check if it's a URL or a natural language request
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        // If it doesn't look like a URL, treat it as an AI task
        if (url.includes('.')) {
            url = 'https://' + url;
        } else {
            // It's a natural language request
            addChatMessage('user', url);
            const response = await ipcRenderer.invoke('chat', url);
            if (response.success) {
                addChatMessage('assistant', response.response);
            }
            return;
        }
    }

    showLoading();
    const result = await ipcRenderer.invoke('navigate', url);

    if (result.success) {
        urlBar.value = result.result.url;
        await refreshScreenshot();
    } else {
        showError(result.error || 'Navigation failed');
    }
}

async function refreshScreenshot() {
    showLoading();
    const result = await ipcRenderer.invoke('screenshot');

    if (result.success) {
        screenshotContainer.innerHTML = `<img src="data:image/png;base64,${result.screenshot}" alt="Page Screenshot">`;
    } else {
        showError(result.error || 'Failed to capture screenshot');
    }
}

async function updateUrlBar() {
    const result = await ipcRenderer.invoke('get-url');
    if (result.success && result.url) {
        urlBar.value = result.url;
    }
}

function showLoading() {
    screenshotContainer.innerHTML = '<div class="loading">Loading...</div>';
}

function showError(message: string) {
    screenshotContainer.innerHTML = `<div class="loading" style="color: #e74c3c;">Error: ${message}</div>`;
}

// Chat
sendBtn.addEventListener('click', async () => {
    await sendChatMessage();
});

chatInput.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
        await sendChatMessage();
    }
});

async function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addChatMessage('user', message);
    chatInput.value = '';

    const result = await ipcRenderer.invoke('chat', message);

    if (result.success) {
        addChatMessage('assistant', result.response);
    } else {
        addChatMessage('assistant', `Error: ${result.error}`);
    }
}

function addChatMessage(role: 'user' | 'assistant', content: string) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    messageDiv.textContent = content;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Task Execution
executeTaskBtn.addEventListener('click', async () => {
    const task = taskInput.value.trim();
    if (!task) return;

    executeTaskBtn.disabled = true;
    executeTaskBtn.textContent = 'Executing...';
    taskResult.innerHTML = '<div class="status">⏳ Task execution in progress...</div>';

    const result = await ipcRenderer.invoke('execute-task', { task });

    if (result.success) {
        const taskData = result.result;
        let html = `<div class="status">✅ Task completed</div>`;
        html += `<div class="result-box"><strong>Result:</strong>\n${taskData.finalResult}</div>`;

        if (taskData.steps && taskData.steps.length > 0) {
            html += '<div class="result-box"><strong>Steps:</strong>\n';
            taskData.steps.forEach((step: any) => {
                html += `${step.stepNumber}. ${step.action} - ${step.result}\n`;
            });
            html += '</div>';
        }

        taskResult.innerHTML = html;
        await refreshScreenshot();
    } else {
        taskResult.innerHTML = `<div class="status" style="background: #ffebee; color: #c62828;">❌ Error: ${result.error}</div>`;
    }

    executeTaskBtn.disabled = false;
    executeTaskBtn.textContent = 'Execute Task';
});

// Features
document.getElementById('summarizeBtn')?.addEventListener('click', async () => {
    featureResult.innerHTML = '<div class="status">⏳ Generating summary...</div>';
    const result = await ipcRenderer.invoke('summarize');

    if (result.success) {
        featureResult.innerHTML = `<div class="result-box">${result.summary}</div>`;
    } else {
        featureResult.innerHTML = `<div class="status" style="background: #ffebee; color: #c62828;">Error: ${result.error}</div>`;
    }
});

document.getElementById('analyzeBtn')?.addEventListener('click', async () => {
    const query = prompt('What would you like to know about this page?');
    if (!query) return;

    featureResult.innerHTML = '<div class="status">⏳ Analyzing page...</div>';
    const result = await ipcRenderer.invoke('analyze', query);

    if (result.success) {
        featureResult.innerHTML = `<div class="result-box">${result.result}</div>`;
    } else {
        featureResult.innerHTML = `<div class="status" style="background: #ffebee; color: #c62828;">Error: ${result.error}</div>`;
    }
});

document.getElementById('extractBtn')?.addEventListener('click', async () => {
    const query = prompt('What information would you like to extract?');
    if (!query) return;

    featureResult.innerHTML = '<div class="status">⏳ Extracting information...</div>';
    const result = await ipcRenderer.invoke('extract', query);

    if (result.success) {
        featureResult.innerHTML = `<div class="result-box">${result.result}</div>`;
    } else {
        featureResult.innerHTML = `<div class="status" style="background: #ffebee; color: #c62828;">Error: ${result.error}</div>`;
    }
});

document.getElementById('screenshotBtn')?.addEventListener('click', async () => {
    await refreshScreenshot();
    featureResult.innerHTML = '<div class="status">✅ Screenshot refreshed</div>';
});
