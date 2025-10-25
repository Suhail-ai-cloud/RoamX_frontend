import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch } from "react-icons/fi";

const HostSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [startingChat, setStartingChat] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  useEffect(() => {
    if (!query.trim()) return setResults([]);

    const fetchHosts = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/host-search/?search=${query}`);
        setResults(res.data);
      } catch (err) {
        console.error("Failed to fetch hosts:", err);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchHosts, 300);
    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const startChat = async (hostId) => {
    try {
      setStartingChat(true);
      const res = await api.post("/chat-utils/start_or_get_thread/", {
        receiver_id: hostId,
      });
      navigate(`/chat/${res.data.id}`);
      setQuery("");
      setResults([]);
    } catch (err) {
      console.error(err);
    } finally {
      setStartingChat(false);
    }
  };

  return (
    <div style={{ position: "relative", width: 300 }} ref={dropdownRef}>
      {/* Search Input */}
      <div style={{ position: "relative" }}>
        <FiSearch
          size={18}
          color="#666"
          style={{
            position: "absolute",
            top: "50%",
            left: "12px",
            transform: "translateY(-50%)",
          }}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search hosts..."
          style={{
            width: "100%",
            padding: "0.55rem 0.5rem 0.55rem 2.5rem",
            borderRadius: "12px",
            border: "1px solid #ccc",
            outline: "none",
            background: "#f7f9fb",
            fontSize: "0.95rem",
            transition: "all 0.2s",
          }}
        />
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {(results.length > 0 || loading) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: "absolute",
              top: "110%",
              left: 0,
              width: "100%",
              background: "#fff",
              boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
              borderRadius: "12px",
              zIndex: 1000,
              overflow: "hidden",
            }}
          >
            {loading && (
              <div
                style={{
                  padding: "0.5rem",
                  textAlign: "center",
                  color: "#666",
                  fontStyle: "italic",
                }}
              >
                Searching...
              </div>
            )}
            {!loading &&
              results.map((host) => (
                <div
                  key={host.id}
                  onClick={() => startChat(host.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "0.6rem",
                    cursor: "pointer",
                    borderBottom: "1px solid #eee",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#f0f4ff")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      marginRight: "0.6rem",
                      overflow: "hidden",
                      background: host.profile_image ? "transparent" : "#4f46e5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontWeight: "bold",
                      fontSize: "0.9rem",
                    }}
                  >
                    {host.profile_image ? (
                      <img
                        src={host.profile_image}
                        alt={host.username}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      (host.display_name || host.username)?.[0]?.toUpperCase() || "H"
                    )}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: "bold" }}>
                      {host.display_name || host.username}
                    </p>
                    <p style={{ margin: 0, fontSize: "0.8rem", color: "#666" }}>
                      {host.email}
                    </p>
                  </div>
                </div>
              ))}
            {!loading && results.length === 0 && query && (
              <div
                style={{
                  padding: "0.5rem",
                  textAlign: "center",
                  color: "#999",
                  fontStyle: "italic",
                }}
              >
                No hosts found
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HostSearch;
