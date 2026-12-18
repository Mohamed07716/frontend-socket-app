const socket = io("https://mohamed07716.github.io/socket.io-app/");

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const typingStatus = document.getElementById("typing-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value) {
    socket.emit("message", input.value);
    input.value = "";
  }
});
socket.on("send_messages_to_all_users", (data) => {
  // console.log("Data", data);
  const item = document.createElement("li");
  item.textContent = data;
  messages.appendChild(item);
  window.scrollTo(0, document.body.scrollHeight);
});

input.addEventListener("keydown", () => {
  socket.emit("typing");
});

socket.on("show_typing_status", () => {
  typingStatus.innerHTML = "User Is Typing...";
});

input.addEventListener("keyup", () => {
  socket.emit("stop_typing");
});

socket.on("clear_typing_status", () => {
  setTimeout(() => {
    typingStatus.innerHTML = "";
  }, 3000);
});
