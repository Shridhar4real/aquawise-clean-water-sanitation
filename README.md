# 🌊 AquaWise — Clean Water & Sanitation AI Assistant

[![UN SDG 6](https://img.shields.io/badge/UN%20SDG-Goal%206%3A%20Clean%20Water%20%26%20Sanitation-00b4d8.svg)](https://sdgs.un.org/goals/goal6)
[![IBM Watsonx](https://img.shields.io/badge/IBM-Watsonx%20Assistant-blue.svg)](https://www.ibm.com/products/watsonx-assistant)
[![Phase 2 Live Rebuild](https://img.shields.io/badge/Phase%202-Antigravity%20Interactive%20Engine-0077b6.svg)](https://shridhar4real.github.io/aquawise-clean-water-sanitation)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**AquaWise** is an AI-powered conversational assistant designed to educate communities about water conservation techniques, sustainable sanitation practices, and water pollution prevention. Originally designed as a no-code virtual assistant on **IBM Watsonx Assistant** during an IBM Masterclass / Call for Code initiative, the project has been expanded in **Phase 2** into a full-fledged, interactive, standalone Web AI Chatbot powered by **Antigravity**.

---

## 📌 Project Overview

### Problem Statement (SDG 6: Clean Water & Sanitation)
Access to safe drinking water and effective sanitation is a fundamental human need. However, unsustainable consumption, agricultural runoff, and lack of awareness lead to severe water scarcity and waterborne illnesses globally.

**AquaWise** solves this by providing:
- 💡 **Actionable Water-Saving Advice**: 10+ practical daily steps citizens can take to reduce household water usage.
- 🚿 **Sanitation & Hygiene Guidelines**: Best practices for water purification, rainwater harvesting, and safe disposal.
- 🤖 **Interactive Assistance**: Instant responses, suggestion chips, and automated escalation flows.

---

## 👥 Credits & Team Recognition

### Phase 1 Original Concept & IBM Watsonx Build
**Team Name**: `TEAM INTERNUNITY`  
Developed under the **IBM SkillsBuild / Call for Code Masterclass**:

- 🌟 **Shridhar Naik** (Lead / Developer) — [@shridhar4real](https://github.com/shridhar4real)
- 🌟 **Asmita Choudhry** (Team Member)
- 🌟 **Vaibhavi Shinde** (Team Member)
- 🌟 **Sanjana Choudhary** (Team Member)

*Special acknowledgments to IBM and CSR Box for providing the masterclass training and IBM Cloud platform access.*

---

## 🏗 Project Architecture & Evolution

```
┌─────────────────────────────────────────────────────────────────┐
│                     AquaWise Project Lifecycle                 │
├─────────────────────────────────────────────────────────────────┤
│  PHASE 1: IBM Watsonx Assistant (No-Code Prototype)             │
│  - Built on IBM Cloud Lite Tier with Watsonx Actions & Steps    │
│  - Configured Intents, Entities, and Multi-turn Dialog Loops    │
│  - Status: Service Deprovisioned (IBM Cloud Lite 30-day limit)  │
│                                                                 │
│  PHASE 2: Antigravity Standalone Rebuild (Extended Work)        │
│  - Fully custom HTML5 / Vanilla CSS / JS Conversational Engine │
│  - Glassmorphic Web App with Interactive Chatbot Interface      │
│  - Zero External Cloud Dependencies — 100% Live on GitHub Pages │
└─────────────────────────────────────────────────────────────────┘
```

> [!NOTE]
> **IBM Cloud Service Status Note**: The initial Phase 1 chatbot was deployed on an IBM Cloud Lite instance, which automatically expires after 30 days of inactivity. To ensure long-term portfolio availability and interactive accessibility for recruiters and visitors, **Phase 2** recreates and extends the exact conversational logic using Antigravity into a permanent, open-source web application.

---

## 🚀 Phase 2 Features (Live Interactive Web App)

- 💬 **Interactive Chat Drawer**: Floating trigger button with slide-out responsive chat window.
- 🎯 **Quick Suggestion Chips**: One-click topic buttons (e.g. *"Easy ways to save water?"*, *"How to keep water clean?"*, *"Reducing water usage tips?"*).
- 🧠 **Conversational Intelligence**: Handles multi-turn questions, water quality FAQs, and conservation strategies.
- 🤝 **Simulated Agent Transfer**: Fallback mechanism offering human expert escalation when needed.
- 🎨 **Modern Ocean Aesthetics**: Custom glassmorphism styling, oceanic color palettes (`#00b4d8`, `#0077b6`), and micro-animations.
- 📱 **Mobile Responsive**: Fully optimized for desktop, tablet, and mobile screens.

---

## 📁 Repository Structure

```
aquawise-clean-water-sanitation/
├── README.md                 # Project Overview & Portfolio Write-up
├── index.html                # Web Landing Page & Live Interactive Chatbot App
├── LICENSE                   # MIT License
├── .gitignore                # Git ignore configuration
├── css/
│   └── styles.css            # Custom Glassmorphism UI & Layout Styling
├── js/
│   └── chatbot.js            # Client-side Chat Engine & Intent Handler
├── docs/
│   ├── SETUP_GUIDE.md        # Step-by-step Watsonx Assistant Recreation Guide
│   └── PHASE2_SPEC.md        # Technical Spec for Antigravity Phase 2 Rebuild
└── screenshots/              # Original IBM Watsonx Assistant Screenshots
    ├── chatbot_preview_1.png
    ├── chatbot_preview_2.png
    ├── chatbot_preview_3.png
    └── chatbot_preview_4.png
```

---

## 💻 Quick Start & Deployment

### Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/shridhar4real/aquawise-clean-water-sanitation.git
   cd aquawise-clean-water-sanitation
   ```
2. Open `index.html` in your favorite web browser (or use a live server extension):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Or using Node serve
   npx serve .
   ```
3. Visit `http://localhost:8000` to interact with **AquaWise**!

### Deploying to GitHub Pages
1. Push this repository to GitHub under `shridhar4real/aquawise-clean-water-sanitation`.
2. Go to **Settings** > **Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Set the branch to `main` (or `master`) and directory to `/ (root)`.
5. Click **Save**. Your live site will be accessible at:  
   `https://shridhar4real.github.io/aquawise-clean-water-sanitation/`

---

## 📖 Documentation Links

- 📚 [Phase 1 IBM Watsonx Assistant Setup Guide](docs/SETUP_GUIDE.md)
- ⚙️ [Phase 2 Technical Specification Document](docs/PHASE2_SPEC.md)

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
