import React, { useEffect, useState, useRef } from "react";
import { MessageOutlined, SendOutlined } from "@ant-design/icons";
import "./Chat.scss";

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const messagesEndRef = useRef(null);

  // Lấy user hiện tại
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) setCurrentUser(JSON.parse(userData));
  }, []);

  // 🔹 Load lịch sử chat chung (mọi user + admin)
  useEffect(() => {
    const saved = localStorage.getItem("chat_global");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  // 🔹 Lưu lại chat vào storage
  useEffect(() => {
    localStorage.setItem("chat_global", JSON.stringify(messages));
  }, [messages]);

  // 🔹 Lắng nghe khi có người khác (tab khác) gửi tin nhắn
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "chat_global") {
        const updated = JSON.parse(e.newValue || "[]");
        setMessages(updated);
      }
      if (e.key === "user") {
        const userData = localStorage.getItem("user");
        setCurrentUser(userData ? JSON.parse(userData) : null);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // 🔄 Scroll cuối
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || !currentUser) return;

    const newMsg = {
      id: Date.now(),
      sender: currentUser.role === "admin" ? "admin" : currentUser.username,
      role: currentUser.role,
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updated = [...messages, newMsg];
    setMessages(updated);
    setInput("");
    localStorage.setItem("chat_global", JSON.stringify(updated));
  };

  return (
    <div className="chat-widget">
      <div className="chat-button" onClick={() => setIsOpen(!isOpen)}>
        <MessageOutlined style={{ fontSize: 24 }} />
      </div>

      {isOpen && (
        <div className="chat-box">
          <div className="chat-header">
            <span>Chăm sóc khách hàng</span>
            <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chat-body">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-message ${
                  msg.role === "admin"
                    ? "admin"
                    : currentUser?.username === msg.sender
                    ? "user"
                    : "other-user"
                }`}
              >
                {msg.role !== "admin" && msg.sender !== currentUser?.username && (
                  <div className="sender-name">{msg.sender}</div>
                )}
                <div className="message-text">{msg.text}</div>
                <div className="message-time">{msg.time}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={input}
              placeholder="Nhập tin nhắn..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>
              <SendOutlined />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatWidget;
