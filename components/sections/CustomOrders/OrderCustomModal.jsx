"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { HeartIcon } from "@/components/ui/Icons/Icons";
import { submitOrderRequest } from "@/lib/orders/orderApi";
import styles from "./OrderCustomModal.module.css";

const isValidEmail = (s) => /^\S+@\S+\.\S+$/.test(s);

export default function OrderCustomModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentRef, setSentRef] = useState("");
  const [error, setError] = useState("");

  // Keep the latest onClose without re-running the effect below
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Close on ESC + lock scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onCloseRef.current();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      setSent(false);
      setError("");
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const canSend =
    name.trim() && (phone.trim() || email.trim()) && message.trim();

  const handleSendMessage = async () => {
    if (!canSend || sending) return;

    if (email.trim() && !isValidEmail(email.trim())) {
      setError("That email address doesn't look right.");
      return;
    }

    setSending(true);
    setError("");

    try {
      const result = await submitOrderRequest({
        kind: "custom",
        customer: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        },
        message: message.trim(),
      });

      setSent(true);
      setSentRef(result.orderRef);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong sending your message. Please try again."
      );
    } finally {
      setSending(false);
    }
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
          <p>
            A birthday theme, a flavour you're craving, a colour palette,
            anything. Write it down and send it our way, or head straight to
            the order page.
          </p>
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
          maxLength={2000}
        />

        {sent && (
          <p className={styles.sentNote}>
            Your message is on its way! Your reference number is {sentRef} ♡
          </p>
        )}
        {error && <p className={styles.errorNote}>{error}</p>}

        <div className={styles.actions}>
          <Link href="/order" className={styles.orderButton} onClick={onClose}>
            GO TO ORDER PAGE
            <HeartIcon />
          </Link>

          <button
            type="button"
            className={styles.sendButton}
            onClick={handleSendMessage}
            disabled={!canSend || sending}
          >
            {sending ? "SENDING..." : "SEND MESSAGE"}
          </button>
        </div>
      </div>
    </div>
  );
}