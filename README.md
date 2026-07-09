# 🚀 Token Optimizer - Chrome Extension

Token Optimizer is a powerful Google Chrome extension designed to reduce token costs and improve the efficiency of your AI prompts. By utilizing the Google Gemini API, it automatically rewrites and condenses your selected text into highly optimized, technical English prompts.

Perfect for software engineers, database administrators, and developers working with complex codebases, large SQL queries, or detailed system architectures like D365FO and X++.

## 📸 Screenshots

### 1. Quick Context Menu Integration
Simply select any draft text or query on the web, right-click, and hit **Optimize Tokens**. The extension handles the rest in the background.

![Context Menu Integration](assets/context-menu.png)

### 2. Fully Customizable Settings You can easily switch source/target languages and customize the system prompt to fit your specific engineering needs.

![Extension Settings](assets/settings-page.png)

## ✨ Features
* **Token Reduction:** Strips away fluff and unnecessary context from your draft queries.
* **Dynamic Languages:** Select your source and target languages directly from the extension settings.
* **Seamless UI:** Non-intrusive loading indicators and a clean settings page.

## 🛠️ How to Install (Developer Mode)
Since this extension is open-source, you can easily install it locally on your browser:

1. Download this repository as a `.zip` file and extract it.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **"Developer mode"** in the top right corner.
4. Click **"Load unpacked"** and select the extracted folder.
5. Go to the extension's **Options** page, enter your Google Gemini API Key, and save.
6. Select any text on the web, right-click, and choose **"Optimize Tokens (Rewrite)"**.

## 💻 Tech Stack
* JavaScript (ES6+)
* HTML5 & CSS3
* Chrome Extension APIs (`scripting`, `contextMenus`, `storage`)
* Google Gemini API REST endpoints
