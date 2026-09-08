"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { HeartIcon } from "../../ui/Icons/Icons";
import styles from "./OrderCustomModal.module.css";

export default function OrderCustomModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  // Close on ESC + lock scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      setSent(false);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canSend = name.trim() && (phone.trim() || email.trim()) && message.trim();

  const handleSendMessage = async () => {
    if (!canSend) return;

    // TODO: wire this up to your actual send mechanism
    // (API route, email service, form handler, etc.)
    // Example placeholder using a mailto fallback:
    const body = [
      `Name: ${name.trim()}`,
      phone.trim() && `Phone: ${phone.trim()}`,
      email.trim() && `Email: ${email.trim()}`,
      "",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:yolandiesmit98@gmail.com?subject=Custom Order Idea from ${encodeURIComponent(
      name.trim()
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-custom-title"
      >
        <button className={styles.closeButton} onClick={onClose} aria-label="Close">
          <FiX />
        </button>

        <div className={styles.header}>
          <span className={styles.heart}>♡</span>
          <h2 id="order-custom-title">Tell us your idea</h2>
          <p>A birthday theme, a flavour you're craving, a colour palette anything. Write it down and send it our way, or head straight to the order page.</p>
        </div>

        <div className={styles.fieldRow}>
          <input
            type="text"
            className={styles.field}
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className={styles.fieldRow}>
          <input
            type="tel"
            className={styles.field}
            placeholder="Phone / WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="email"
            className={styles.field}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <textarea
          className={styles.messageBox}
          placeholder="e.g. 12 detailed cookies for a baby shower, soft pink and sage green, little bunnies if possible..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />

        {sent && <p className={styles.sentNote}>Your message is on its way! ♡</p>}

        <div className={styles.actions}>
          <Link href="/order" className={styles.orderButton} onClick={onClose}>
            GO TO ORDER PAGE
            <HeartIcon />
          </Link>

          <button
            type="button"
            className={styles.sendButton}
            onClick={handleSendMessage}
            disabled={!canSend}
          >
            SEND MESSAGE
          </button>
        </div>
      </div>
    </div>
  );
}