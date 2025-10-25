// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import api from "../utils/api";
// import { motion } from "framer-motion";

// const HostProfilePage = () => {
//   const { id } = useParams(); // host ID from URL
//   const [host, setHost] = useState(null);
//   const [message, setMessage] = useState("");
//   const [sending, setSending] = useState(false);

//   // Fetch host details
//   useEffect(() => {
//     const fetchHost = async () => {
//       try {
//         const res = await api.get(`/hosts/${id}/`);
//         setHost(res.data);
//       } catch (err) {
//         console.error("Failed to fetch host:", err);
//       }
//     };
//     fetchHost();
//   }, [id]);

//   // Send chat message
//   const handleSendMessage = async () => {
//     if (!message.trim()) return;
//     setSending(true);

//     try {
//       await api.post("/chats/", {
//         receiver_id: host.user,
//         message: message.trim(),
//       });
//       setMessage("");
//       alert("Message sent!");
//     } catch (err) {
//       console.error("Failed to send message:", err);
//       alert("Failed to send message.");
//     } finally {
//       setSending(false);
//     }
//   };

//   if (!host) return <p>Loading host profile...</p>;

//   return (
//     <div
//       style={{
//         maxWidth: "600px",
//         margin: "2rem auto",
//         padding: "1rem",
//         background: "#f7f7f7",
//         borderRadius: "10px",
//       }}
//     >
//       {/* Host info */}
//       <div style={{ textAlign: "center", marginBottom: "2rem" }}>
//         <img
//           src={host.profile_image || "/default-avatar.png"}
//           alt={host.username}
//           style={{
//             width: 120,
//             height: 120,
//             borderRadius: "50%",
//             objectFit: "cover",
//           }}
//         />
//         <h2 style={{ margin: "1rem 0 0.5rem" }}>
//           {host.display_name || host.username}
//         </h2>
//         <p style={{ color: "#666", margin: 0 }}>{host.email}</p>
//         {host.host_profile?.bio && (
//           <p style={{ marginTop: "1rem", color: "#444" }}>{host.host_profile.bio}</p>
//         )}
//       </div>

//       {/* Send Message */}
//       <div>
//         <textarea
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Send a message to this host..."
//           style={{
//             width: "100%",
//             minHeight: "80px",
//             padding: "0.5rem",
//             borderRadius: "8px",
//             border: "1px solid #ccc",
//             resize: "none",
//           }}
//         />
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={handleSendMessage}
//           disabled={sending}
//           style={{
//             marginTop: "0.5rem",
//             padding: "0.6rem 1rem",
//             background: "#4f46e5",
//             color: "#fff",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//           }}
//         >
//           {sending ? "Sending..." : "Send Message"}
//         </motion.button>
//       </div>
//     </div>
//   );
// };

// export default HostProfilePage;
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";
import { motion } from "framer-motion";

const HostProfilePage = () => {
  const { id } = useParams(); // host id from URL
  const [host, setHost] = useState(null);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  // Fetch host details
  useEffect(() => {
    const fetchHost = async () => {
      try {
        const res = await api.get(`/hosts/${id}/`);
        setHost(res.data);
      } catch (err) {
        console.error("Failed to fetch host:", err);
      }
    };
    fetchHost();
  }, [id]);

  // Send chat message
  const handleSendMessage = async () => {
    if (!message.trim() || !host?.user?.id) return;
    setSending(true);
    try {
      await api.post("/chats/", {
        receiver_id: host.user.id, // ✅ fix: send actual user id
        message: message.trim(),
      });
      setMessage("");
      alert("Message sent!");
    } catch (err) {
      console.error("Failed to send message:", err.response?.data || err);
      alert("Failed to send message.");
    } finally {
      setSending(false);
    }
  };

  if (!host) return <p>Loading host profile...</p>;

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "1rem",
        background: "#f7f7f7",
        borderRadius: "10px",
      }}
    >
      {/* Host info */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <img
          src={host.profile_image || "/default-avatar.png"}
          alt={host.display_name || host.username}
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
        <h2 style={{ margin: "1rem 0 0.5rem" }}>
          {host.display_name || host.username}
        </h2>
        <p style={{ color: "#666", margin: 0 }}>{host.email}</p>
        {host.host_profile?.bio && (
          <p style={{ marginTop: "1rem", color: "#444" }}>
            {host.host_profile.bio}
          </p>
        )}
      </div>

      {/* Send Message */}
      <div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Send a message to this host..."
          style={{
            width: "100%",
            minHeight: "80px",
            padding: "0.5rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            resize: "none",
          }}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSendMessage}
          disabled={sending}
          style={{
            marginTop: "0.5rem",
            padding: "0.6rem 1rem",
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {sending ? "Sending..." : "Send Message"}
        </motion.button>
      </div>
    </div>
  );
};

export default HostProfilePage;
