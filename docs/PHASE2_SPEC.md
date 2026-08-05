# ⚡ Phase 2 Technical Specification: Antigravity Standalone Engine

## 🎯 Objective
Migrate the conversational logic and UI experience from the expired no-code **IBM Watsonx Assistant** setup into a lightweight, client-side JavaScript engine embedded directly within the project's static landing page.

---

## 🛠 Technology Stack

- **HTML5**: Semantic document structure, accessible ARIA dialog attributes.
- **Vanilla CSS3**: CSS custom properties (design tokens), Glassmorphism UI effects (`backdrop-filter`), Flexbox/Grid responsive layouts, keyframe animations.
- **JavaScript (ES6+)**: Custom Natural Language Processing (NLP) intent matcher, conversational state machine, DOM event handlers, typing indicators.

---

## ⚙️ Core Architecture & State Machine

```
                              ┌──────────────────────┐
                              │  User Opens Chatbot  │
                              └──────────┬───────────┘
                                         │
                                         ▼
                              ┌──────────────────────┐
                              │ Initial Greeting &   │
                              │ Suggestion Chips     │
                              └──────────┬───────────┘
                                         │
                 ┌───────────────────────┴───────────────────────┐
                 ▼                                               ▼
     ┌──────────────────────┐                        ┌──────────────────────┐
     │ Click Suggestion Chip│                        │ Free Text Query      │
     └──────────┬───────────┘                        └──────────┬───────────┘
                │                                               │
                └───────────────────────┬───────────────────────┘
                                        │
                                        ▼
                              ┌──────────────────────┐
                              │  Intent Matching     │
                              │  & Knowledge Engine  │
                              └──────────┬───────────┘
                                         │
                 ┌───────────────────────┼───────────────────────┐
                 ▼                       ▼                       ▼
     ┌──────────────────────┐┌──────────────────────┐┌──────────────────────┐
     │ Water Saving Advice  ││ Water Sanitation Tips││ Connect to Agent     │
     └──────────────────────┘└──────────────────────┘└──────────────────────┘
```

---

## 🔑 Key Functional Components

### 1. Intent Matcher (`js/chatbot.js`)
Uses normalized string parsing and keyword density matching to identify user intents:
- **Intents**:
  - `GREETING`: Match phrases like `"hi"`, `"hello"`, `"hey"`.
  - `WATER_SAVING`: Match `"save water"`, `"conserve"`, `"reduce usage"`, `"tips"`.
  - `SANITATION`: Match `"clean water"`, `"purify"`, `"sanitation"`, `"hygiene"`.
  - `RESTAURANT_ORIGIN`: Match `"restaurant"`, `"delicious den"`, `"menu"` (preserves backwards compatibility with masterclass demo exercises).
  - `HUMAN_AGENT`: Match `"agent"`, `"connect"`, `"support"`, `"talk to human"`.
  - `FALLBACK`: Default response with helpful follow-up suggestions.

### 2. Suggestion Chip Generator
Dynamically renders pill buttons after each bot response to guide user engagement:
- *"Example: Easy ways to save water?"*
- *"Example: How to keep water clean?"*
- *"Example: Reducing water usage tips?"*
- *"Talk to a human agent"*

### 3. Glassmorphic UI & Dark Mode (`css/styles.css`)
- Ocean Gradient Backdrop: `linear-gradient(135deg, #03045e, #0077b6, #00b4d8)`
- Translucent Chat Container: `background: rgba(255, 255, 255, 0.85)` with `backdrop-filter: blur(16px)`
- Dynamic Typing Indicator: Three pulsing dots (`.typing-dot`) with staggered CSS animations (`animation-delay`).

---

## 📊 Comparison: Watsonx vs. Phase 2 Standalone

| Metric | IBM Watsonx Assistant (Phase 1) | Antigravity Engine (Phase 2) |
| :--- | :--- | :--- |
| **Hosting** | IBM Cloud Lite Instance | GitHub Pages (Static Hosting) |
| **Uptime & Expiry** | 30 Days Inactivity Limit | 100% Unlimited Uptime |
| **Response Latency** | ~350ms (Cloud HTTP API) | < 10ms (Instant Local JS) |
| **Customizability** | Constrained to Watson Webchat SDK | 100% Full Design & Code Control |
| **Dependencies** | External Script & Watson Cloud Backend | Zero external runtime dependencies |
