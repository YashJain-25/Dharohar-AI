# 🏛️ Dharohar AI — Digital Heritage Restoration

[![Deploy to GitHub Pages](https://github.com/YOUR_GITHUB_ID/dharohar-ai/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_GITHUB_ID/dharohar-ai/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![Gemini](https://img.shields.io/badge/AI-Gemini%20API-orange?logo=google-gemini)

**Dharohar AI** is a state-of-the-art preservation tool that leverages Generative AI to breathe life into historical ruins. By combining computer vision and architectural LLMs, it provides a portal to see the world as it once was.

## 🚀 Live Demo
Check out the live version here: `https://YOUR_GITHUB_ID.github.io/dharohar-ai/`

## ✨ Features

- **🏛️ Restoration Lab**: Advanced Image-to-Image synthesis for architectural reconstruction.
- **🌓 Visual Comparison**: Real-time slider to overlay the past and present.
- **🤖 Ancient Bot**: A context-aware scholar trained on global heritage data.
- **🏺 Historical Vault**: Persistent storage of your restoration projects using LocalStorage.
- **📱 Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.

## 🛠️ Installation & Setup

1. **Clone & Install**:
   ```bash
   git clone https://github.com/YOUR_GITHUB_ID/dharohar-ai.git
   cd dharohar-ai
   npm install
   ```

2. **API Configuration**:
   Create a `.env` file in the root:
   ```env
   VITE_API_KEY=your_gemini_api_key
   ```

3. **Run Development**:
   ```bash
   npm run dev
   ```

## 📦 Deployment

This project is configured for **GitHub Actions**. 

1. Push your code to the `main` branch.
2. Go to your GitHub Repo **Settings > Secrets and variables > Actions**.
3. Add a New Repository Secret named `API_KEY` with your Gemini key.
4. The site will automatically deploy to GitHub Pages via the workflow in `.github/workflows/deploy.yml`.

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---
*Developed for the preservation of cultural heritage and architectural wonder.*
