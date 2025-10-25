import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import "./styles/Footer.css";

export default function Footer({ totalPackages = 0 }) {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Simulate fetching footer content
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const socialLinks = [
    { icon: <FaFacebookF />, url: "#" },
    { icon: <FaInstagram />, url: "#" },
    { icon: <FaTwitter />, url: "#" },
    { icon: <FaYoutube />, url: "#" },
    { icon: <FaLinkedinIn />, url: "#" },
  ];

  const handleSubscribe = () => {
    if (email.trim() !== "") {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <AnimatePresence>
          {loading ? (
            <motion.div
              className="footer-skeletons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="skeleton logo-skeleton" />
              <div className="skeleton links-skeleton" />
              <div className="skeleton socials-skeleton" />
              <div className="skeleton newsletter-skeleton" />
            </motion.div>
          ) : (
            <>
              {/* Logo & Brand */}
              <motion.div
                className="footer-logo"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2>Navara</h2>
                <p>Discover, Explore, and Experience the World</p>
                {totalPackages > 0 && (
                  <p className="package-count">{totalPackages}+ packages waiting for you!</p>
                )}
              </motion.div>

              {/* Quick Links */}
              <motion.div
                className="footer-links"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h4>Quick Links</h4>
                <ul>
                  <li><a href="/packages">Packages</a></li>
                  <li><a href="/about">About Us</a></li>
                  <li><a href="/contact">Contact</a></li>
                  <li><a href="/faq">FAQ</a></li>
                </ul>
              </motion.div>

              {/* Newsletter */}
              <motion.div
                className="footer-newsletter"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h4>Subscribe to our Newsletter</h4>
                {!subscribed ? (
                  <div className="newsletter-form">
                    <input
                      type="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubscribe}
                    >
                      Subscribe
                    </motion.button>
                  </div>
                ) : (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="thank-you"
                  >
                    Thanks for subscribing!
                  </motion.p>
                )}
              </motion.div>

              {/* Social Icons */}
              <motion.div
                className="footer-socials"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <h4>Follow Us</h4>
                <div className="social-icons">
                  {socialLinks.map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.url}
                      whileHover={{ scale: 1.2, color: "#FF6347" }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Bottom */}
      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p>© 2025 Navara. All rights reserved.</p>
      </motion.div>
    </footer>
  );
}
