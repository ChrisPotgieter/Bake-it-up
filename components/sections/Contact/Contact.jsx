"use client";

import Image from "next/image";
import styles from "./Contact.module.css";
import {
  FiMail,
  FiClock,
  FiMapPin,
  FiChevronRight,
} from "react-icons/fi";
import OrderCustomModal from "@/components/sections/CustomOrders/OrderCustomModal";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import {
  HeartIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons/Icons";
import Button from "@/components/ui/Button/Button";
import { useThemeId } from "@/hooks/useThemeId";
import { themes } from "@/lib/theme/themes";

const CONTACT_OPTIONS = [
  {
    type: "email",
    title: "Email Us",
    value: "bakeitup.orders@gmail.com",
    description: "We'll get back to you as soon as we can!",
  },
  {
    type: "phone",
    title: "WhatsApp",
    value: "+27 71 040 6744",
    description: "Chat with us for quick questions or orders.",
  },
  {
    type: "location",
    title: "Find Us",
    value: "Alberton Area",
    description: "Find your way to something delicious.",
  },
];

function ContactIcon({ type }) {
  switch (type) {
    case "email":
      return <FiMail />;

    case "phone":
      return <FaWhatsapp />;

    case "hours":
      return <FiClock />;

    case "location":
      return <FiMapPin />;

    default:
      return null;
  }
}

export default function Contact() {
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
      const themeId = useThemeId();
      
  return (
    <section id="contact" className={styles.contact}>
      {/* Soft background glow */}
      <div className={styles.glow} />

      {/* Decorative branch — visible on desktop AND mobile now */}
      <div className={styles.branch} aria-hidden="true">
        <Image
          src={themes[themeId].images.longLeaf}
          alt=""
          width={200}
          height={550}
          className={styles.branchImage}
        />
      </div>

      {/* Decorative sparkles */}
      <span className={`${styles.sparkle} ${styles.sparkleOne}`}>✦</span>
      <span className={`${styles.sparkle} ${styles.sparkleTwo}`}>✧</span>
      <span className={`${styles.sparkle} ${styles.sparkleThree}`}>✦</span>

      <div className={styles.inner}>

        {/* =========================================
            LEFT SIDE
        ========================================= */}
        <div className={styles.left}>

          <div className={styles.eyebrow}>
            <span>♡</span>
            <p>Got a question, a craving, or</p>
            <span>♡</span>
          </div>

          <div className={styles.eyebrowSecond}>
            a custom idea in mind?
          </div>

          <h1 className={styles.heading}>
            <span className={styles.headingDark}>
              We're here
            </span>

            <span className={styles.headingScript}>
              for you
              <span className={styles.headingHeart}>♡</span>
            </span>
          </h1>

          <div className={styles.headingUnderline}>
            <span>♥</span>
          </div>

          <p className={styles.intro}>
            We’d love to hear from you!
            <br />
            Let’s create something sweet together.
          </p>

          {/* Left image */}
          <div className={styles.flourImage}>
            <Image
              src="/contact-flour.png"
              alt=""
              width={550}
              height={500}
            />
          </div>

          {/* Cookie in middle */}
          <div className={styles.cupcake}>
            <Image
              src={themes[themeId].images.cookie2}
              alt="Freshly baked cupcake"
              width={430}
              height={430}
              priority
            />
          </div>

          {/* Custom order note */}
          <div className={styles.orderNote}>
            <Image
              src="/paperclipImage.png"
              alt=""
              fill
              className={styles.orderNoteImage}
            />

            <div className={styles.orderNoteContent}>
              <div className={styles.noteHeart}>♡</div>

              <h3>
                Custom order or
                <br />
                event coming up?
              </h3>

              <p>
                Let us help make it extra special.
                <br />
                Share your ideas with us!
                <span> ♡</span>
              </p>

<Button
  className={styles.orderButton}   // was: className="orderButton"
  variant="secondary"
  onClick={() => setIsOrderModalOpen(true)}
  icon={<HeartIcon />}
>
  ORDER CUSTOM
</Button>
              
            </div>
          </div>
        </div>

        {/* =========================================
            RIGHT SIDE
        ========================================= */}
        <div className={styles.right}>

          <div className={styles.contactPanel}>

            <div className={styles.chooseHeading}>
              <Image
                src="/Christmas/ChristmasChalkBanner.png"
                alt="Choose your way"
                width={600}
                height={140}
                className={styles.chooseBanner}
              />
            </div>

            <div className={styles.contactOptions}>
              {CONTACT_OPTIONS.map((option) => (
                <div
                  className={styles.contactCard}
                  key={option.type}
                >
                  <div className={styles.cardIcon}>
                    <ContactIcon type={option.type} />

                    <span className={styles.iconHeart}>
                      ♡
                    </span>
                  </div>

                  <div className={styles.cardContent}>
                    <h3>{option.title}</h3>

                    <p className={styles.cardValue}>
                      {option.value}
                    </p>

                    <p className={styles.cardDescription}>
                      {option.description}
                    </p>
                  </div>

                  <FiChevronRight className={styles.cardArrow} />
                </div>
              ))}
            </div>

          </div>

          <div className={styles.thankYou}>
            Thank you for supporting
            <br />
            <span>small & sweet! ♡</span>
          </div>

          <div className={styles.coffeeImage}>
            <Image
              src={themes[themeId].images.cookie3}
              alt=""
              width={430}
              height={360}
            />
          </div>
        </div>
      </div>
       <OrderCustomModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </section>
  );
}