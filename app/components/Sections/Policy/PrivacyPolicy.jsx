import styles from "./policy.module.css";
import Header from "../Header/Header";

export default function PrivacyPolicy() {
  return (
    <main className={styles.page}>
      <Header />
      <div className={styles.container}>
        <h1>Privacy Policy</h1>
        <p className={styles.updated}>Last updated: [insert date]</p>

        <p>
          Bake It Up ("we", "us", "our") respects your privacy and is
          committed to protecting the personal information you share
          with us when you place an order or contact us through this
          website. This policy explains what we collect, why, and how
          it's used.
        </p>

        <h2>1. Information We Collect</h2>
        <p>When you place an order or get in touch, we may collect:</p>
        <ul>
          <li>Your name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Address (only for delivery purposes)</li>
          <li>Details of your order (items, quantities, occasion, special requests)</li>
        </ul>
        <p>
          We only collect what we need to process your order and get
          back to you. We don't collect payment card details through
          this website.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>We use the information you provide to:</p>
        <ul>
          <li>Confirm and prepare your order</li>
          <li>Email you back with a quoted price and ready time</li>
          <li>
            Arrange delivery, including passing your name, phone
            number, and delivery address to our courier partner,
            Courier Guy, so they can complete the delivery
          </li>
          <li>Respond to questions or requests you send us</li>
          <li>Keep basic records of past orders for our own reference</li>
        </ul>
        <p>We do not sell or rent your personal information to anyone.</p>

        <h2>3. How Orders Work (and What That Means for Your Data)</h2>
        <p>
          When you submit an order request, we review it and reply by
          email with the ready time and total cost. If you have chosen
          delivery, we will follow up with a second email that adds the
          Courier Guy delivery fee. Your order and contact details are
          kept only for as long as needed to fulfil the order and for
          our basic business records afterward.
        </p>

        <h2>4. Sharing Your Information</h2>
        <p>
          We share the minimum information necessary with the
          following third party:
        </p>
        <ul>
          <li>
            <strong>Courier Guy</strong> — for delivery orders only, we
            share your name, phone number, and delivery address so
            they can deliver your order. Courier Guy processes this
            information under their own privacy policy.
          </li>
        </ul>
        <p>
          We do not share your information with anyone else except
          where required by law.
        </p>

        <h2>5. Data Security</h2>
        <p>
          We take reasonable steps to keep your information secure,
          but no method of storage or transmission over the internet
          is 100% secure. If you have concerns about how your data is
          handled, please contact us using the details below.
        </p>

        <h2>6. Your Rights</h2>
        <p>You can ask us at any time to:</p>
        <ul>
          <li>Tell you what information we hold about you</li>
          <li>Correct inaccurate information</li>
          <li>Delete your information, where we're not required to keep it</li>
        </ul>
        <p>To do so, contact us using the details below.</p>

        <h2>7. Cookies</h2>
        <p>
          This website may use basic cookies to help it function
          properly (for example, remembering items in your order form).
          We do not use cookies to track you across other websites.
        </p>

        <h2>8. Changes to This Policy</h2>
        <p>
          We may update this policy from time to time. Changes will be
          posted on this page.
        </p>

        <h2>9. Contact Us</h2>
        <p>
          If you have any questions about this policy or how your
          information is handled, contact us at{" "}
          <a href="mailto:info@blueberrygoose.co.za">
            info@blueberrygoose.co.za
          </a>{" "}
          or{" "}
          <a href="tel:0748090774">074 809 0774</a>.
        </p>
      </div>
    </main>
  );
}