import styles from "./policy.module.css";
import Header from "../Header/Header";

export default function TermsAndConditions() {
  return (
    <main className={styles.page}>
      <Header />
      <div className={styles.container}>
        <h1>Terms &amp; Conditions</h1>
        <p className={styles.updated}>Last updated: [insert date]</p>

        <p>
          These terms apply whenever you place an order with Bake It
          Up through this website. By submitting an order, you agree
          to the terms below.
        </p>

        <h2>1. How Ordering Works</h2>
        <ol>
          <li>
            You submit your order request through the website,
            choosing either delivery or pickup.
          </li>
          <li>
            We review your request and reply by email confirming the
            ready time and the cost of your order.
          </li>
          <li>
            If you have chosen delivery, we send a second email adding
            the delivery fee, charged by our courier partner, Courier
            Guy, based on your location.
          </li>
          <li>
            Your order is only confirmed once we have replied and you have
            agreed to the price and time. Submitting the form is a
            request, not a guaranteed booking.
          </li>
        </ol>

        <h2>2. Pricing &amp; Payment</h2>
        <p>
          Prices are confirmed by email after we review your order, as
          ingredient and preparation costs can vary depending on the
          items requested. Payment details and method will be shared
          with you by email once your order is confirmed. Orders are
          only prepared once payment has been received, unless we've
          agreed otherwise with you directly.
        </p>

        <h2>3. Delivery</h2>
        <p>
          Deliveries are handled by our courier partner, Courier Guy.
          The delivery fee is calculated separately from your order
          total and communicated in the second confirmation email.
          Once your order has been handed to Courier Guy, delivery
          times and handling are subject to their service — Bake It Up
          is not responsible for delays or issues that occur once the
          order is in the courier's care, though we are happy to help
          you follow up if something goes wrong.
        </p>

        <h2>4. Pickup</h2>
        <p>
          If you choose pickup, your order will be ready at the time
          confirmed in our email. Please try to collect at the agreed
          time, as baked goods are best enjoyed fresh.
        </p>

        <h2>5. Order Changes &amp; Cancellations</h2>
        <p>
          If you need to change or cancel your order, contact us as
          soon as possible. Because items are baked to order, we may
          not be able to accommodate changes or cancellations made
          close to the ready/delivery time, and payment already made
          for items already in progress may not be refundable.
        </p>

        <h2>6. Allergies &amp; Ingredients</h2>
        <p>
          Our products are baked in a kitchen that handles common
          allergens (including gluten, dairy, eggs, and nuts). If you
          have any allergies or dietary requirements, please let us
          know when placing your order ,we will do our best to
          accommodate you, but we cannot guarantee an allergen-free
          environment.
        </p>

        <h2>7. Order Accuracy</h2>
        <p>
          Please double-check your order details (items, quantities,
          date, and address) before submitting. We prepare orders
          based on the information provided, so it is your
          responsibility to make sure it is correct.
        </p>

        <h2>8. Limitation of Liability</h2>
        <p>
          Bake It Up will take reasonable care in preparing and
          packaging your order. We aren't liable for issues arising
          after the order has left our care (including during courier
          delivery), or for damage caused by improper storage after
          delivery or pickup.
        </p>

        <h2>9. Governing Law</h2>
        <p>
          These terms are governed by the laws of South Africa.
        </p>

        <h2>10. Contact Us</h2>
        <p>
          Questions about an order or these terms? Reach us at{" "}
          <a href="mailto:bakeitup.orders@gmail.com">
            bakeitup.orders@gmail.com
          </a>{" "}
          or{" "}
          <a href="tel:0710406744">0710406744</a>.
        </p>
      </div>
    </main>
  );
}