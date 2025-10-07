const socket = io();

const usernamePopup = document.getElementById('username-popup');
const usernameInput = document.getElementById('username-input');
const usernameBtn = document.getElementById('username-btn');
const chatContainer = document.getElementById('chat-container');

const messageBox = document.getElementById('message-box');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const usersBox = document.getElementById('users-box');

let username = "";

// Set username
usernameBtn.addEventListener('click', () => {
  const name = usernameInput.value.trim();
  if (name) {
    username = name;
    socket.emit('new user', username);
    usernamePopup.style.display = 'none';
    chatContainer.style.display = 'flex';
  }
});

// Display message
function addMessage(msg, time, user) {
  const msgElement = document.createElement('div');
  msgElement.innerHTML = `<strong>${user}</strong> [${time}]: ${msg}`;
  messageBox.appendChild(msgElement);
  messageBox.scrollTop = messageBox.scrollHeight;
}

// Send message
sendBtn.addEventListener('click', () => {
  const msg = messageInput.value.trim();
  if (msg) {
    const now = new Date();
    const time = now.getHours().toString().padStart(2,'0') + ":" + now.getMinutes().toString().padStart(2,'0');
    socket.emit('chat message', { msg, user: username, time });
    messageInput.value = '';
  }
});

messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});

// Receive messages
socket.on('chat message', (data) => {
  addMessage(data.msg, data.time, data.user);
});

// Update online users
socket.on('online users', (users) => {
  usersBox.innerHTML = `<strong>Online:</strong> ${users.join(', ')}`;
});
