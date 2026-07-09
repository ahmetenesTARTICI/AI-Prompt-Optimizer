const DEFAULT_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
const DEFAULT_SOURCE = "Turkish";
const DEFAULT_TARGET = "English";

const DEFAULT_PROMPT = `Role: Expert AI Prompt Engineer & Token Optimizer
Objective: Transform the user's draft queries (often in {SOURCE_LANG}) into highly condensed, token-efficient, and direct {TARGET_LANG} prompts. The output must be optimized specifically for technical software engineering queries, particularly D365FO, X++, and SQL.

Rules for Optimization:
1. Eliminate Fluff: Strip away all pleasantries and unnecessary context.
2. Translate to Technical English: Convert UI labels directly into precise D365FO terminology.
3. Keyword Structure: Use colon-separated keywords.
4. Strict Output: Return ONLY the optimized prompt. No introductory remarks.

Here is the draft query you need to optimize:

"{SELECTED_TEXT}"`;

function showMessage(msg, type) {
    const box = document.getElementById('message-box');
    box.textContent = msg;
    box.className = type;
    box.style.display = 'block';
    
    if (type === 'success') {
        setTimeout(() => { box.style.display = 'none'; }, 3000);
    }
}

function restoreOptions() {
    chrome.storage.sync.get({
        apiKey: '',
        apiUrl: DEFAULT_URL,
        sourceLang: DEFAULT_SOURCE,
        targetLang: DEFAULT_TARGET,
        prompt: DEFAULT_PROMPT
    }, (items) => {
        document.getElementById('apiKey').value = items.apiKey;
        document.getElementById('apiUrl').value = items.apiUrl;
        document.getElementById('sourceLang').value = items.sourceLang;
        document.getElementById('targetLang').value = items.targetLang;
        document.getElementById('prompt').value = items.prompt;
    });
}

function saveOptions() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const apiUrl = document.getElementById('apiUrl').value.trim();
    const sourceLang = document.getElementById('sourceLang').value;
    const targetLang = document.getElementById('targetLang').value;
    const prompt = document.getElementById('prompt').value.trim();

    if (!apiKey) {
        showMessage("Error: Please fill in the API Key field!", "error");
        document.getElementById('apiKey').focus();
        return;
    }
    if (!apiUrl) {
        showMessage("Error: API URL cannot be empty!", "error");
        document.getElementById('apiUrl').focus();
        return;
    }
    if (!prompt) {
        showMessage("Error: System Prompt cannot be empty!", "error");
        document.getElementById('prompt').focus();
        return;
    }
    
    if (!prompt.includes("{SELECTED_TEXT}")) {
        showMessage("Warning: The prompt must contain the {SELECTED_TEXT} tag!", "error");
        document.getElementById('prompt').focus();
        return;
    }

    chrome.storage.sync.set({
        apiKey: apiKey,
        apiUrl: apiUrl,
        sourceLang: sourceLang,
        targetLang: targetLang,
        prompt: prompt
    }, () => {
        showMessage("Settings saved successfully! ✅", "success");
    });
}

document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('save').addEventListener('click', saveOptions);