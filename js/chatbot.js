/**
 * AquaWise — Standalone Client-Side AI Chatbot Engine (Phase 2)
 * Developed by Shridhar Naik & Team Internunity
 */

document.addEventListener('DOMContentLoaded', () => {
  // UI Elements
  const chatTrigger = document.getElementById('chat-trigger');
  const chatDrawer = document.getElementById('chat-drawer');
  const closeChat = document.getElementById('close-chat');
  const chatMessages = document.getElementById('chat-messages');
  const chipsContainer = document.getElementById('chips-container');
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');

  let isInitialized = false;

  // Toggle Chat Drawer
  function toggleChat() {
    chatDrawer.classList.toggle('active');
    if (chatDrawer.classList.contains('active') && !isInitialized) {
      initChatSession();
      isInitialized = true;
    }
  }

  chatTrigger.addEventListener('click', toggleChat);
  closeChat.addEventListener('click', toggleChat);

  // Send message on click or Enter key
  sendBtn.addEventListener('click', handleUserSendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserSendMessage();
  });

  function handleUserSendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    
    appendMessage(text, 'user');
    chatInput.value = '';
    
    // Simulate Bot Response delay
    showTypingIndicator();
    setTimeout(() => {
      removeTypingIndicator();
      processBotResponse(text);
    }, 600);
  }

  // Append Message Bubble
  function appendMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);

    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('message-avatar');
    avatarDiv.innerHTML = sender === 'bot' ? '💧' : '👤';

    const bubbleDiv = document.createElement('div');
    bubbleDiv.classList.add('message-bubble');
    
    // Support markdown-like list formatting
    if (typeof content === 'string') {
      bubbleDiv.innerHTML = content.replace(/\n/g, '<br>');
    } else {
      bubbleDiv.appendChild(content);
    }

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(bubbleDiv);
    chatMessages.appendChild(messageDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Typing Indicator Logic
  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'bot', 'typing-indicator-msg');
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
      <div class="message-avatar">💧</div>
      <div class="message-bubble" style="color: #64748b; font-style: italic;">
        AquaWise is typing...
      </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
  }

  // Render Suggestion Chips
  function renderChips(chipsList) {
    chipsContainer.innerHTML = '';
    chipsList.forEach(chipText => {
      const btn = document.createElement('button');
      btn.classList.add('chip-btn');
      btn.innerText = chipText;
      btn.addEventListener('click', () => {
        chatInput.value = chipText;
        handleUserSendMessage();
      });
      chipsContainer.appendChild(btn);
    });
  }

  // Initial Welcome Session
  function initChatSession() {
    const welcomeMsg = `Hello! 👋 I'm **AquaWise**, your friendly water conservation assistant.\n\nHow can I help you protect our water resources today?`;
    appendMessage(welcomeMsg, 'bot');
    
    renderChips([
      "Easy ways to save water?",
      "How to keep water clean?",
      "Reducing water usage tips?",
      "Connect to human agent"
    ]);
  }

  // Knowledge Engine & Intent Router
  function processBotResponse(query) {
    const q = query.toLowerCase();

    // Intent 1: Easy Ways to Save Water (10 Key Tips)
    if (q.includes('save water') || q.includes('conserve') || q.includes('easy ways') || q.includes('habits')) {
      const response = `Here are **10 simple daily steps** to conserve water:\n
1. 🪥 **Turn off the tap**: Don't leave water running while brushing teeth or soaping hands.
2. 🔧 **Fix leaks immediately**: A single dripping faucet can waste over 3,000 gallons per year.
3. 🧺 **Full loads only**: Wait until dishwashers and washing machines are completely full before running.
4. ⏱️ **Shorter showers**: Aim for 5-minute showers instead of long baths.
5. 🪴 **Reuse water**: Collect water used while waiting for the shower to heat up and use it for houseplants.
6. 🚿 **Install low-flow devices**: Use aerators on faucets and dual-flush toilet valves.
7. 🌅 **Water plants early or late**: Irrigate during early morning or evening to reduce evaporation.
8. 🧹 **Use a broom, not a hose**: Clean driveways and sidewalks with a broom to save water.
9. 🌧️ **Collect rainwater**: Set up barrels to harvest rainwater for gardening or washing outdoors.
10. 🧠 **Be mindful**: Stay aware of daily consumption—every drop counts!`;

      appendMessage(response, 'bot');
      renderChips(["How to keep water clean?", "Reducing water usage tips?", "Connect to human agent"]);
      return;
    }

    // Intent 2: Water Cleanliness & Sanitation (SDG 6)
    if (q.includes('clean water') || q.includes('sanitation') || q.includes('keep water clean') || q.includes('purify')) {
      const response = `Keeping water clean is essential for public health and sanitation:\n
• 🚯 **Prevent Pollution**: Never pour toxic chemicals, oil, or non-biodegradable waste down household drains.
• 🚰 **Boil or Filter**: Always boil or use certified filtration systems for drinking water in areas with unsafe supply.
• 🧼 **Safe Sanitation**: Ensure proper maintenance of septic systems and sewers to prevent groundwater contamination.
• 🍃 **Eco-friendly Soap**: Use natural, phosphate-free cleaning agents to protect local aquatic ecosystems.`;

      appendMessage(response, 'bot');
      renderChips(["Easy ways to save water?", "Reducing water usage tips?", "Connect to human agent"]);
      return;
    }

    // Intent 3: Reducing Water Usage Tips
    if (q.includes('reducing') || q.includes('tips') || q.includes('usage')) {
      const response = `💡 **Pro-Tip**: Over 60% of indoor household water usage happens in the bathroom! Switching to a low-flow showerhead can save up to 2,900 gallons per year per household.`;

      appendMessage(response, 'bot');
      renderChips(["Easy ways to save water?", "How to keep water clean?", "Connect to human agent"]);
      return;
    }

    // Intent 4: Restaurant / Delicious Den (IBM Masterclass Compatibility)
    if (q.includes('restaurant') || q.includes('delicious den') || q.includes('menu') || q.includes('food')) {
      const response = `Welcome! While AquaWise focuses on Water Conservation, this module also references our masterclass exercise **Delicious Den**! We recommend trying our eco-friendly local organic menu options. 🍲`;
      appendMessage(response, 'bot');
      renderChips(["Easy ways to save water?", "How to keep water clean?"]);
      return;
    }

    // Intent 5: Connect to Agent
    if (q.includes('agent') || q.includes('human') || q.includes('connect') || q.includes('support')) {
      const response = `🤝 **Human Agent Escalation**: All of our automated water conservation advisors are currently assisting other citizens. You can contact Team Internunity at ` + `[shridhar4real@github](https://github.com/shridhar4real) for further assistance!`;
      appendMessage(response, 'bot');
      renderChips(["Easy ways to save water?", "How to keep water clean?"]);
      return;
    }

    // Default Fallback
    const fallbackResponse = `I'm not quite sure about that specific query. However, I can help you with water conservation methods, clean water sanitation tips, or connecting with our team!`;
    appendMessage(fallbackResponse, 'bot');
    renderChips([
      "Easy ways to save water?",
      "How to keep water clean?",
      "Connect to human agent"
    ]);
  }
});
