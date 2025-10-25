// import React, { useEffect, useState, useRef } from "react";
// import { useParams } from "react-router-dom";
// import api from "../utils/api";
// import { FiSend, FiImage } from "react-icons/fi";
// import { motion } from "framer-motion";

// const ChatDetail = () => {
//   const { receiverId } = useParams();
//   const [messages, setMessages] = useState([]);
//   const [threadId, setThreadId] = useState(null);
//   const [input, setInput] = useState("");
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [receiver, setReceiver] = useState(null);
//   const messagesEndRef = useRef(null);
//   const userEmail = localStorage.getItem("email");

//   // Fetch messages + receiver info
//   const fetchMessages = async () => {
//     if (!receiverId) return;
//     try {
//       let id = threadId;

//       // Get or create thread
//       if (!id) {
//         const threadRes = await api.post("chat-utils/start_or_get_thread/", {
//           receiver_id: receiverId,
//         });
//         id = threadRes.data.id;
//         setThreadId(id);
//         setReceiver(threadRes.data.receiver || threadRes.data.user2 || threadRes.data.user1);
//       }

//       const res = await api.get(`chats/${id}/messages/`);
//       setMessages(
//         res.data.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
//       );
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchMessages();
//     const interval = setInterval(fetchMessages, 4000);
//     return () => clearInterval(interval);
//   }, [receiverId]);

//   const sendMessage = async () => {
//     if (!input && !file) return;
//     if (!threadId) return;

//     try {
//       const formData = new FormData();
//       formData.append("message", input || "");
//       if (file)
//         formData.append(file.type.startsWith("image/") ? "image" : "video", file);

//       const res = await api.post(`chats/${threadId}/send/`, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setMessages((prev) => [...prev, res.data]);
//       setInput("");
//       setFile(null);
//       scrollToBottom();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const deleteMessage = async (msg) => {
//     if (msg.sender.email !== userEmail) return;
//     if (!window.confirm("Delete this message?")) return;

//     try {
//       await api.delete(`chats/${msg.id}/`);
//       setMessages((prev) => prev.filter((m) => m.id !== msg.id));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   return (
//     <div
//       style={{
//         maxWidth: "600px",
//         margin: "auto",
//         display: "flex",
//         flexDirection: "column",
//         height: "90vh",
//         borderRadius: "12px",
//         overflow: "hidden",
//         background: "#efeae2",
//       }}
//     >
//       {/* Header */}
//       {receiver && (
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             padding: "0.8rem 1rem",
//             background: "#fff",
//             borderBottom: "1px solid #ddd",
//             position: "sticky",
//             top: 0,
//             zIndex: 10,
//             gap: "0.6rem",
//           }}
//         >
//           <div
//             style={{
//               width: 40,
//               height: 40,
//               borderRadius: "50%",
//               overflow: "hidden",
//               background: receiver.profile_image ? "transparent" : "#4f46e5",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               color: "#fff",
//               fontWeight: "bold",
//               fontSize: "1rem",
//             }}
//           >
//             {receiver.profile_image ? (
//               <img
//                 src={receiver.profile_image}
//                 alt={receiver.display_name || receiver.username}
//                 style={{ width: "100%", height: "100%", objectFit: "cover" }}
//               />
//             ) : (
//               (receiver.display_name || receiver.username)?.[0]?.toUpperCase()
//             )}
//           </div>
//           <p style={{ margin: 0, fontWeight: "bold", fontSize: "1rem" }}>
//             {receiver.display_name || receiver.username}
//           </p>
//         </div>
//       )}

//       {/* Chat messages */}
//       <div
//         style={{
//           flex: 1,
//           overflowY: "auto",
//           padding: "1rem",
//           background: "#efeae2",
//         }}
//       >
//         {loading ? (
//           <p style={{ textAlign: "center", color: "#666" }}>Loading chat...</p>
//         ) : messages.length === 0 ? (
//           <p style={{ textAlign: "center", color: "#777", marginTop: "2rem" }}>
//             No messages yet — start the conversation!
//           </p>
//         ) : (
//           messages.map((msg) => {
//             const isSender = msg.sender.email === userEmail;
//             return (
//               <motion.div
//                 key={msg.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.2 }}
//                 onContextMenu={(e) => {
//                   e.preventDefault();
//                   deleteMessage(msg);
//                 }}
//                 style={{
//                   display: "flex",
//                   justifyContent: isSender ? "flex-end" : "flex-start",
//                   marginBottom: "0.8rem",
//                 }}
//               >
//                 <div
//                   style={{
//                     maxWidth: "70%",
//                     padding: "0.7rem 1rem",
//                     borderRadius: "16px",
//                     background: isSender ? "#4f46e5" : "#fff",
//                     color: isSender ? "#fff" : "#000",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//                     wordWrap: "break-word",
//                     textAlign: "left",
//                   }}
//                 >
//                   {msg.message && <p style={{ margin: 0 }}>{msg.message}</p>}
//                   {msg.image && (
//                     <img
//                       src={msg.image}
//                       alt="img"
//                       style={{ maxWidth: "100%", borderRadius: "10px", marginTop: "0.5rem" }}
//                     />
//                   )}
//                   {msg.video && (
//                     <video
//                       controls
//                       style={{ width: "100%", borderRadius: "10px", marginTop: "0.5rem" }}
//                     >
//                       <source src={msg.video} />
//                     </video>
//                   )}
//                   <span
//                     style={{
//                       display: "block",
//                       fontSize: "0.7rem",
//                       color: isSender ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.6)",
//                       marginTop: "0.3rem",
//                       textAlign: "right",
//                     }}
//                   >
//                     {new Date(msg.created_at).toLocaleTimeString([], {
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })}
//                   </span>
//                 </div>
//               </motion.div>
//             );
//           })
//         )}
//         <div ref={messagesEndRef}></div>
//       </div>

//       {/* Input */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: "0.6rem",
//           padding: "0.6rem 0.8rem",
//           background: "#fff",
//           borderRadius: "30px",
//           boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
//           margin: "0.6rem",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Type a message..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           style={{
//             flex: 1,
//             padding: "0.6rem 1rem",
//             borderRadius: "25px",
//             border: "1px solid #ddd",
//             outline: "none",
//             fontSize: "0.95rem",
//           }}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />

//         <label>
//           <FiImage size={22} style={{ cursor: "pointer", color: "#4f46e5" }} />
//           <input
//             type="file"
//             accept="image/*,video/*"
//             onChange={(e) => setFile(e.target.files[0])}
//             style={{ display: "none" }}
//           />
//         </label>

//         <motion.button
//           whileTap={{ scale: 0.9 }}
//           onClick={sendMessage}
//           style={{
//             background: "#4f46e5",
//             color: "#fff",
//             borderRadius: "50%",
//             padding: "0.5rem",
//             border: "none",
//             cursor: "pointer",
//           }}
//         >
//           <FiSend size={20} />
//         </motion.button>
//       </div>
//     </div>
//   );
// };

// export default ChatDetail;
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";
import { FiSend, FiImage } from "react-icons/fi";
import { motion } from "framer-motion";
import "./styles/ChatDetail.css";

const ChatDetail = () => {
  const { receiverId } = useParams();
  const [messages, setMessages] = useState([]);
  const [threadId, setThreadId] = useState(null);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [receiver, setReceiver] = useState(null);
  const messagesEndRef = useRef(null);
  const userEmail = localStorage.getItem("email");

  const fetchMessages = async () => {
    if (!receiverId) return;
    try {
      let id = threadId;

      if (!id) {
        const threadRes = await api.post("chat-utils/start_or_get_thread/", {
          receiver_id: receiverId,
        });
        id = threadRes.data.id;
        setThreadId(id);
        setReceiver(threadRes.data.receiver || threadRes.data.user2 || threadRes.data.user1);
      }

      const res = await api.get(`chats/${id}/messages/`);
      setMessages(
        res.data.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 4000);
    return () => clearInterval(interval);
  }, [receiverId]);

  const sendMessage = async () => {
    if (!input && !file) return;
    if (!threadId) return;

    try {
      const formData = new FormData();
      formData.append("message", input || "");
      if (file)
        formData.append(file.type.startsWith("image/") ? "image" : "video", file);

      const res = await api.post(`chats/${threadId}/send/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessages((prev) => [...prev, res.data]);
      setInput("");
      setFile(null);
      scrollToBottom();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMessage = async (msg) => {
    if (msg.sender.email !== userEmail) return;
    if (!window.confirm("Delete this message?")) return;

    try {
      await api.delete(`chats/${msg.id}/`);
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
    } catch (err) {
      console.error(err);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-container">
      {receiver && (
        <div className="chat-header">
          <div className="receiver-avatar">
            {receiver.profile_image ? (
              <img
                src={receiver.profile_image}
                alt={receiver.display_name || receiver.username}
              />
            ) : (
              (receiver.display_name || receiver.username)?.[0]?.toUpperCase()
            )}
          </div>
          <div className="receiver-info">
            <p className="receiver-name">{receiver.display_name || receiver.username}</p>
            <p className="receiver-email">{receiver.email}</p>
          </div>
        </div>
      )}

      <div className="chat-messages">
        {loading ? (
          <p className="loading-text">Loading chat...</p>
        ) : messages.length === 0 ? (
          <p className="no-messages">No messages yet — start the conversation!</p>
        ) : (
          messages.map((msg) => {
            const isSender = msg.sender.email === userEmail;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  deleteMessage(msg);
                }}
                className={`chat-bubble ${isSender ? "sender" : "receiver"}`}
              >
                {msg.message && <p>{msg.message}</p>}
                {msg.image && <img src={msg.image} alt="img" className="chat-media" />}
                {msg.video && (
                  <video controls className="chat-media">
                    <source src={msg.video} />
                  </video>
                )}
                <span className="chat-time">
                  {new Date(msg.created_at).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </motion.div>
            );
          })
        )}
        <div ref={messagesEndRef}></div>
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="chat-input"
        />
        <label>
          <FiImage className="chat-icon" />
          <input
            type="file"
            accept="image/*,video/*"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ display: "none" }}
          />
        </label>
        <motion.button whileTap={{ scale: 0.9 }} onClick={sendMessage} className="send-btn">
          <FiSend size={20} />
        </motion.button>
      </div>
    </div>
  );
};

export default ChatDetail;
