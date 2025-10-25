import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiUserPlus } from "react-icons/fi";
import { AiOutlineMessage } from "react-icons/ai";
import api from "../utils/api";

const ChatList = () => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [startingChat, setStartingChat] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();

  const userEmail = localStorage.getItem("email") || "";

  useEffect(() => {
    const fetchChats = async () => {
      if (!userEmail) return setLoading(false);

      try {
        const res = await api.get("chats/threads/");
        const filtered = res.data.filter(chat => {
          const u1 = chat.user1?.email || "";
          const u2 = chat.user2?.email || "";
          return u1 === userEmail || u2 === userEmail;
        });
        setChats(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
    const interval = setInterval(fetchChats, 5000);
    return () => clearInterval(interval);
  }, [userEmail]);

  useEffect(() => {
    if (!search.trim()) return setSearchResults([]);
    const fetchUsers = async () => {
      try {
        const res = await api.get(`/host-search/?search=${search}`);
        setSearchResults(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    const delay = setTimeout(fetchUsers, 300);
    return () => clearTimeout(delay);
  }, [search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSearchResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const startChat = async (hostId) => {
    try {
      setStartingChat(true);
      const res = await api.post("/chat-utils/start_or_get_thread/", { receiver_id: hostId });
      navigate(`/chat/${res.data.id}`);
      setSearch("");
      setSearchResults([]);
    } catch (err) {
      console.error(err);
    } finally {
      setStartingChat(false);
    }
  };

  const handleOpenChat = (chat) => {
    const otherUser = chat.user1?.email === userEmail ? chat.user2 : chat.user1;
    navigate(`/chat/${otherUser?.id}`);
  };

  const getOtherUserName = (chat) =>
    chat.user1?.email === userEmail
      ? chat.user2?.display_name || chat.user2?.email
      : chat.user1?.display_name || chat.user1?.email;

  const getOtherUserAvatar = (chat) =>
    chat.user1?.email === userEmail ? chat.user2?.profile_image : chat.user1?.profile_image;

  return (
    <div className="chatlist-container" style={{ maxWidth: 600, margin: "auto", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <motion.div
        className="chatlist-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem",
          fontSize: "1.5rem",
          fontWeight: "700",
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          marginBottom: "1rem"
        }}
      >
        Messages
        <FiUserPlus size={24} color="#4f46e5" style={{ cursor: "pointer" }} />
      </motion.div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "1rem" }} ref={dropdownRef}>
        <FiSearch
          size={18}
          color="#666"
          style={{ position: "absolute", top: "50%", left: "12px", transform: "translateY(-50%)" }}
        />
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "0.5rem 2.5rem",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "0.95rem",
            outline: "none",
            background: "#f7f9fb"
          }}
        />
        <AnimatePresence>
          {(searchResults.length > 0 || startingChat) && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                position: "absolute",
                top: "110%",
                left: 0,
                right: 0,
                background: "#fff",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                zIndex: 10,
                overflow: "hidden",
              }}
            >
              {startingChat && (
                <div style={{ padding: "0.5rem", textAlign: "center", color: "#666" }}>
                  Starting chat...
                </div>
              )}
              {searchResults.map(user => (
                <div
                  key={user.id}
                  onClick={() => startChat(user.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "0.5rem",
                    cursor: "pointer",
                    borderBottom: "1px solid #eee",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f0f4ff"}
                  onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                >
                  <img
                    src={user.profile_image || "/default-avatar.png"}
                    alt={user.username}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      marginRight: "0.5rem",
                      objectFit: "cover",
                    }}
                  />
                  <div>
                    <p style={{ margin: 0, fontWeight: "bold" }}>
                      {user.display_name || user.username}
                    </p>
                    <p style={{ margin: 0, fontSize: "0.8rem", color: "#666" }}>
                      {user.email}
                    </p>
                  </div>
                </div>
              ))}
              {!startingChat && searchResults.length === 0 && search.trim() && (
                <div style={{ padding: "0.5rem", textAlign: "center", color: "#999" }}>
                  No users found
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat threads */}
      {loading ? (
        <p style={{ textAlign: "center", color: "#666" }}>Loading chats...</p>
      ) : chats.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "3rem", color: "#777" }}>
          <AiOutlineMessage size={50} color="#bbb" />
          <p>No chats yet. Start a conversation!</p>
        </div>
      ) : (
        chats.map(chat => {
          const otherUser = getOtherUserName(chat);
          const avatar = getOtherUserAvatar(chat);
          const lastMessage = chat.last_message?.message
            ? chat.last_message.message.slice(0, 40) + (chat.last_message.message.length > 40 ? "..." : "")
            : "No messages yet";

          return (
            <motion.div
              key={chat.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleOpenChat(chat)}
              style={{
                display: "flex",
                alignItems: "center",
                background: "#fff",
                padding: "0.8rem 1rem",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                marginBottom: "0.7rem",
                cursor: "pointer",
                transition: "background 0.2s"
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#f0f4ff"}
              onMouseLeave={e => e.currentTarget.style.background = "#fff"}
            >
              <div
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: "50%",
                  overflow: "hidden",
                  marginRight: "0.8rem",
                  background: avatar ? "transparent" : "#4f46e5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "1rem"
                }}
              >
                {avatar ? (
                  <img
                    src={avatar}
                    alt={otherUser}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  otherUser?.[0]?.toUpperCase() || "U"
                )}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: "bold" }}>{otherUser}</p>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#666" }}>{lastMessage}</p>
              </div>
            </motion.div>
          );
        })
      )}
    </div>
  );
};

export default ChatList;
