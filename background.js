const DEFAULT_PROMPT = `Role: Expert AI Prompt Engineer & Token Optimizer
Objective: Transform the user's draft queries (often in {SOURCE_LANG}) into highly condensed, token-efficient, and direct {TARGET_LANG} prompts. The output must be optimized specifically for technical software engineering queries, particularly D365FO, X++, and SQL.

Rules for Optimization:
1. Eliminate Fluff: Strip away all pleasantries and unnecessary context.
2. Translate to Technical English: Convert UI labels directly into precise D365FO terminology.
3. Keyword Structure: Use colon-separated keywords.
4. Strict Output: Return ONLY the optimized prompt. No introductory remarks.

Here is the draft query you need to optimize:

"{SELECTED_TEXT}"`;

chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "optimize-token",
        title: "Optimize Tokens (Rewrite)",
        contexts: ["selection"] 
    });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === "optimize-token") {
        const selectedText = info.selectionText;

        chrome.storage.sync.get({
            apiKey: '',
            apiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
            sourceLang: 'Turkish',
            targetLang: 'English',
            prompt: DEFAULT_PROMPT
        }, async (settings) => {
            
            if (!settings.apiKey) {
                chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: () => alert("Token Optimizer: Please go to the extension options and enter your API Key.")
                });
                return;
            }

            const API_URL = `${settings.apiUrl}?key=${settings.apiKey}`;
            
            // Değişkenler İngilizce halleriyle (.replace) değiştiriliyor
            let finalPrompt = settings.prompt
                .replace(/{SELECTED_TEXT}/g, selectedText)
                .replace(/{SOURCE_LANG}/g, settings.sourceLang)
                .replace(/{TARGET_LANG}/g, settings.targetLang);

            await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: ['content.js']
            }).catch(err => console.log("Script might already be loaded:", err));

            chrome.tabs.sendMessage(tab.id, { action: "showLoading" });

            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: finalPrompt }] }]
                    })
                });

                const data = await response.json();

                chrome.tabs.sendMessage(tab.id, { action: "hideLoading" });

                if (data.error) {
                    console.error("API Error:", data.error.message);
                    return; 
                }

                if (data.candidates && data.candidates.length > 0) {
                    const optimizedText = data.candidates[0].content.parts[0].text;
                    
                    chrome.tabs.sendMessage(tab.id, {
                        action: "replaceText",
                        newText: optimizedText.trim()
                    });
                } else {
                    console.error("Unexpected API response:", data);
                }

            } catch (error) {
                console.error("Request Error:", error);
                chrome.tabs.sendMessage(tab.id, { action: "hideLoading" });
            }
        });
    }
});