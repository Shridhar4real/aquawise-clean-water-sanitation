# 🛠 IBM Watsonx Assistant Setup Guide (Phase 1 Retrospective)

This document provides a comprehensive, step-by-step technical walkthrough of how the **AquaWise** chatbot was originally created in **IBM Watsonx Assistant** during the IBM SkillsBuild Masterclass.

---

## 🎯 Prerequisites

1. An **IBM Cloud Account** (Sign up at [cloud.ibm.com](https://cloud.ibm.com/login)).
2. Access to **IBM Watsonx Assistant** service instance (Lite or Trial Plan).
3. Project branding assets (Avatar icon, banner images uploaded to Cloud Object Storage).

---

## 📋 Step-by-Step Implementation

### Step 1: Provision Watsonx Assistant Service
1. Log into your **IBM Cloud Dashboard**.
2. Click **Create resource** and search for **watsonx Assistant** in the Catalog.
3. Select your preferred region (e.g. `Dallas` or `Sydney`).
4. Select the **Lite Plan** (Free tier) and agree to the license agreements.
5. Click **Create** to launch the instance.

### Step 2: Create Assistant Instance
1. On the Watsonx Assistant launch page, click **Launch watsonx Assistant**.
2. Name your assistant: `AquaWise` (or `FoodieBot` for restaurant templates).
3. Set Assistant language to **English (US)**.
4. Set channel deployment preference to **Web**.
5. Set industry to **N/A (Student)** and role to **Developer**.

### Step 3: Configure UI Customization
1. Navigate to **Customize your chat UI**.
2. Upload/Host your Avatar image (`avatar.png`) on **IBM Cloud Object Storage** with Public Read access.
3. Paste the image Public URL into the Assistant avatar field.
4. Choose Theme: `Light` or `Dark` (Accent Color: `#00b4d8`).

### Step 4: Design Conversational Actions
In Watsonx Assistant (Actions Architecture), conversational flows are defined using **Actions**, **Steps**, and **Conditions**:

#### Action 1: Water Saving Advice (`Customer starts with: "Easy ways to save water?"`)
- **Example Phrases**:
  - *"How can I conserve water at home?"*
  - *"Tips for reducing water usage"*
  - *"What's the easiest way to start saving water?"*
  - *"Daily habits for saving water"*
- **Step 1: Assistant Reply (Static Text + Image)**:
  - Text response listing 10 essential water-saving tips:
    1. Turn off the tap while brushing teeth or soaping hands.
    2. Fix leaks (a dripping faucet wastes gallons daily).
    3. Run full loads in dishwashers and washing machines.
    4. Take shorter showers (aim for 5 minutes).
    5. Reuse water for plants.
    6. Install water-saving showerheads / dual-flush toilets.
    7. Water plants early morning or late evening.
    8. Use a broom to clean driveways instead of a hose.
    9. Collect rainwater for garden/cleaning use.
    10. Be mindful of overall daily water consumption.
  - Image media block pointing to hosted water conservation infographic.

#### Action 2: Menu / Topic Selection Loop (`Customer starts with: "What would you like to know?"`)
- **Step 1: Assistant Option List**:
  - Option 1: `Easy ways to save water?`
  - Option 2: `How to keep water clean?`
  - Option 3: `Reducing water usage tips?`
- **Step 2: Step Variables & Conditions**:
  - Add condition: If user selects `Easy ways to save water?`, trigger Action 1.
  - Add condition: If user selects `How to keep water clean?`, show sanitation tips.
- **Step 3: Multi-turn Loop (`Re-ask previous step`)**:
  - Ask confirmation: *"Do you want to explore more topics?"* (`Yes` / `No`).
  - If `Yes` -> Jump back to Step 1 (re-ask previous step).
  - If `No` -> End Action with *"Thank you for conserving water! Every drop counts!"*

### Step 5: Web Integration Code Snippet
Once published to the **Live** environment, IBM Watsonx provides a web chat embed snippet to paste before the closing `</head>` tag:

```html
<script>
  window.watsonAssistantChatOptions = {
    integrationID: "7f3e662c-92c0-4f3d-8dcb-423ae2f1884f",
    region: "us-south",
    serviceInstanceID: "c152cb5c-205a-456a-947e-3a72ce748ffc",
    onLoad: async (instance) => { await instance.render(); }
  };
  setTimeout(function(){
    const t=document.createElement('script');
    t.src="https://web-chat.global.assistant.watson.appdomain.cloud/versions/" + (window.watsonAssistantChatOptions.clientVersion || 'latest') + "/WatsonAssistantChatEntry.js";
    document.head.appendChild(t);
  });
</script>
```

---

## ⚡ Cloud Instance Expiry & Phase 2 Transition

> [!WARNING]
> IBM Cloud Lite instances automatically expire after **30 days** of inactivity. When the service is deprovisioned, the `integrationID` script endpoints return 404/503 errors.
> 
> Refer to [PHASE2_SPEC.md](PHASE2_SPEC.md) for details on how we migrated this logic into a standalone JavaScript engine with 100% uptime on GitHub Pages.
