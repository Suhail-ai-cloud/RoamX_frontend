import { useState, useEffect } from "react";
import api from "../utils/api";
import "./styles/ChatBox.css";

export default function ChatBox({ bookingId }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    api.get(`chats/?booking=${bookingId}`)
      .then(res => setMessages(res.data))
      .catch(err => console.error(err));
  }, [bookingId]);

  const sendMessage = async () => {
    if (!text.trim()) return;
    const res = await api.post("chats/", { booking: bookingId, message: text });
    setMessages([...messages, res.data]);
    setText("");
  };

  return (
    <div className="chatbox">
      <div className="chat-messages">
        {messages.map((m) => (
          <div key={m.id} className={`chat-msg ${m.sender === "host" ? "host" : "guest"}`}>
            <p>{m.message}</p>
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message..." />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
