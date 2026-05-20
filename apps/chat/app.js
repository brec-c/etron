const form = document.getElementById('chat-form');
const input = document.getElementById('message-input');
const messagesEl = document.getElementById('messages');

let chatSessionMessageCount = 0;

const botReplies = [
  "That's interesting, tell me more!",
  "Got it.",
  "I'm just a demo bot, but thanks for chatting!",
  "Nice! What else is on your mind?",
  "Could you elaborate on that?",
  "Sounds good to me.",
  "Hmm, let me think about that...",
];

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.classList.add('message', sender);

  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  div.innerHTML = `${text}<div class="meta">${time}</div>`;

  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'self');
  input.value = '';
  chatSessionMessageCount++;
  const sendTimestamp = Date.now();

  pendo.track("chat_message_sent", {
    message_length: text.length,
    timestamp: new Date().toISOString(),
    chat_session_message_count: chatSessionMessageCount
  });

  setTimeout(() => {
    const reply = botReplies[Math.floor(Math.random() * botReplies.length)];
    addMessage(reply, 'other');

    pendo.track("chat_bot_reply_received", {
      response_time_ms: Date.now() - sendTimestamp,
      reply_length: reply.length,
      chat_session_message_count: chatSessionMessageCount
    });
  }, 600 + Math.random() * 800);
});
