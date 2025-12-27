const chat = document.getElementById("chat");
const input = document.getElementById("input");
const send = document.getElementById("send");

/* PRELOADED AI CHAT */
const history = [
  { role: "system", text: "AI Tutor initialized successfully." },
  { role: "user", text: "What is Artificial Intelligence?" },
  {
    role: "ai",
    text: "Artificial Intelligence is a branch of computer science that enables machines to perform tasks that normally require human intelligence."
  },
  { role: "user", text: "Give a real-world example." },
  {
    role: "ai",
    text: "Examples include voice assistants, recommendation systems, self-driving cars, and chatbots."
  }
];

function render() {
  chat.innerHTML = "";
  history.forEach(m => {
    const div = document.createElement("div");
    div.className = `msg ${m.role}`;
    div.textContent = m.text;
    chat.appendChild(div);
  });
  chat.scrollTop = chat.scrollHeight;
}

send.onclick = () => {
  const q = input.value.trim();
  if (!q) return;

  history.push({ role: "user", text: q });
  input.value = "";
  render();

  setTimeout(() => {
    history.push({
      role: "ai",
      text: "This is a simulated AI response. Real AI API can be integrated later."
    });
    render();
  }, 900);
};

render();
