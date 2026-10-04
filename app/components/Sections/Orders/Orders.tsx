"use client";

import { useEffect, useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./Order.module.css";
import Image from "next/image";
import {
  FiCalendar,
  FiClock,
  FiTrash2,
  FiMinus,
  FiPlus,
  FiHeart,
  FiTruck,
  FiShoppingBag,
  FiMail,
  FiUser,
  FiPackage,
  FiEdit3,
  FiClipboard,
   FiCheck,
} from "react-icons/fi";

import {
  CookieIcon,
  BrownieIcon,
  LeafSprigIcon,
} from "../../ui/Icons/Icons";

import {
  MENU,
  formatZAR,
  getPrice,
  variantsForTier,
  MenuCategory,
} from "../../../../public/data/menu";

import Button from "../../ui/Button/Button";
import Header from "../Header/Header";
import ImageUpload from "../../ui/ImageUpload/imageUpload";
import { clearOrderDraft, loadOrderDraft, saveOrderDraft } from "@/app/orderFormStorage";

type CartLine = {
  id: string;
  categoryName: string;
  variantLabel: string;
  sizeLabel: string;
  tierLabel: string;
  lineQty: number;
  unitPrice: number | "quote";
  designNote?: string;
  image?: string;
};

type EmailAttachment = {
  name: string;
  data: string;
};


const categoryIcon = (icon: MenuCategory["icon"]) =>
  icon === "brownie" ? <BrownieIcon /> : <CookieIcon />;

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;

const EMAILJS_TEMPLATE_NEW_ORDER =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_NEW_ORDER!;

const EMAILJS_TEMPLATE_ORDER_RECEIVED =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ORDER_RECEIVED!;

const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

export default function Order() {
  const [categoryId, setCategoryId] = useState(MENU[0].id);
  const category = MENU.find((c) => c.id === categoryId)!;
  const [justAdded, setJustAdded] = useState(false);
  const [designNote, setDesignNote] = useState("");
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [tierId, setTierId] = useState(
    category.quantityTiers[0].id
  );
const [hydrated, setHydrated] = useState(false);
  const availableVariants = variantsForTier(
    category,
    tierId
  );

  const [variantId, setVariantId] = useState(
    availableVariants[0]?.id ?? ""
  );

  const [sizeId, setSizeId] = useState(
    category.sizes[0].id
  );

  const [deliveryType, setDeliveryType] = useState<
    "delivery" | "pickup"
  >("delivery");

  const [cart, setCart] = useState<CartLine[]>([]);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [street, setStreet] = useState("");
  const [suburb, setSuburb] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const [deliveryInstructions, setDeliveryInstructions] =
    useState("");

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");

  const [note, setNote] = useState("");

  const [submitting, setSubmitting] = useState(false);

  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const [submitError, setSubmitError] = useState("");

  const tier = category.quantityTiers.find(
    (t) => t.id === tierId
  )!;

  const price = getPrice(
    category,
    tierId,
    variantId,
    sizeId
  );

  useEffect(() => {
  const draft = loadOrderDraft();
  if (draft) {
    setCategoryId(draft.categoryId);
    setTierId(draft.tierId);
    setVariantId(draft.variantId);
    setSizeId(draft.sizeId);
    setDesignNote(draft.designNote);
    setDeliveryType(draft.deliveryType);
    setCart(draft.cart);
    setCustomerName(draft.customerName);
    setCustomerEmail(draft.customerEmail);
    setCustomerPhone(draft.customerPhone);
    setStreet(draft.street);
    setSuburb(draft.suburb);
    setCity(draft.city);
    setPostalCode(draft.postalCode);
    setDeliveryInstructions(draft.deliveryInstructions);
    setDeliveryDate(draft.deliveryDate);
    setDeliveryTime(draft.deliveryTime);
    setNote(draft.note);
  }
  setHydrated(true);
}, []);

useEffect(() => {
  if (!hydrated) return; // don't save until initial load has finished

  saveOrderDraft({
    categoryId,
    tierId,
    variantId,
    sizeId,
    designNote,
    deliveryType,
    cart,
    customerName,
    customerEmail,
    customerPhone,
    street,
    suburb,
    city,
    postalCode,
    deliveryInstructions,
    deliveryDate,
    deliveryTime,
    note,
  });
}, [
  hydrated,
  categoryId,
  tierId,
  variantId,
  sizeId,
  designNote,
  deliveryType,
  cart,
  customerName,
  customerEmail,
  customerPhone,
  street,
  suburb,
  city,
  postalCode,
  deliveryInstructions,
  deliveryDate,
  deliveryTime,
  note,
]);

  /* ---------------- CATEGORY ---------------- */

  const handleCategoryChange = (id: string) => {
    const next = MENU.find((c) => c.id === id)!;

    setCategoryId(id);

    setTierId(next.quantityTiers[0].id);

    const nextVariants = variantsForTier(
      next,
      next.quantityTiers[0].id
    );

    setVariantId(nextVariants[0]?.id ?? "");

    setSizeId(next.sizes[0].id);
    setDesignNote("")
  };

  /* ---------------- QUANTITY ---------------- */

  const handleTierChange = (id: string) => {
    setTierId(id);

    const nextVariants = variantsForTier(
      category,
      id
    );

    if (!nextVariants.find((v) => v.id === variantId)) {
      setVariantId(nextVariants[0]?.id ?? "");
    }
  };

  /* ---------------- CART ---------------- */

  const addToOrder = () => {
    if (!variantId || price === undefined) return;

    const variant = category.variants.find(
      (v) => v.id === variantId
    );

    const size = category.sizes.find(
      (s) => s.id === sizeId
    );

    if (!variant || !size) return;

    setCart((current) => {
      const existing = current.find(
        (line) =>
          line.categoryName === category.name &&
          line.variantLabel === variant.label &&
          line.sizeLabel === size.label &&
          line.tierLabel === tier.label &&
        line.designNote === designNote
      );

      if (existing) {
        return current.map((line) =>
          line.id === existing.id
            ? {
                ...line,
                lineQty: line.lineQty + 1,
              }
            : line
        );
      }

      return [
        ...current,
        {
          id: `${Date.now()}`,
          categoryName: category.name,
          variantLabel: variant.label,
          sizeLabel: size.label,
          tierLabel: tier.label,
          lineQty: 1,
          unitPrice: price,
          designNote: category.requiresDesignNote ? designNote.trim() : undefined,
          image: variant.image ?? category.image,
        },
      ];
    });
     setJustAdded(true);
  window.setTimeout(() => setJustAdded(false), 1500);
  if (category.requiresDesignNote) setDesignNote("");
  };

  const updateLineQty = (
    id: string,
    delta: number
  ) => {
    setCart((current) =>
      current
        .map((line) =>
          line.id === id
            ? {
                ...line,
                lineQty: line.lineQty + delta,
              }
            : line
        )
        .filter((line) => line.lineQty > 0)
    );
  };

  const removeLine = (id: string) => {
    setCart((current) =>
      current.filter((line) => line.id !== id)
    );
  };

  /* ---------------- TOTAL ---------------- */

  const hasQuoteItems = cart.some(
    (line) => line.unitPrice === "quote"
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, line) =>
          sum +
          (line.unitPrice === "quote"
            ? 0
            : line.unitPrice * line.lineQty),
        0
      ),
    [cart]
  );

  /* ---------------- EMAIL ---------------- */

  const buildOrderItemsHtml = () =>
    cart
      .map(
        (line) => `
        <tr>
          <td style="
            padding:8px 0;
            border-bottom:1px solid #eee4d5;
          ">
            ${line.lineQty} × ${line.variantLabel}
          </td>

          <td style="
            padding:8px 0;
            border-bottom:1px solid #eee4d5;
            color:#75664f;
          ">
            ${line.categoryName}
            · ${line.sizeLabel}
            · ${line.tierLabel}
          </td>

          <td style="
            padding:8px 0;
            border-bottom:1px solid #eee4d5;
            text-align:right;
          ">
            ${
              line.unitPrice === "quote"
                ? "Quote"
                : formatZAR(
                    line.unitPrice *
                      line.lineQty
                  )
            }
          </td>
          <td style="padding:8px 0; border-bottom:1px solid #eee4d5; color:#75664f;">
           ${line.categoryName} · ${line.sizeLabel} · ${line.tierLabel}
           ${line.designNote ? `<br/><em>"${line.designNote}"</em>` : ""}
          </td>
        </tr>
      `
      )
      .join("");

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]); // strip "data:image/png;base64," prefix
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  
  const submitOrder = async () => {
    if (cart.length === 0) return;

    if (
      !customerName.trim() ||
      !customerEmail.trim()
    ) {
      setSubmitStatus("error");
      setSubmitError(
        "Please fill in your name and email address."
      );
      return;
    }

    if (
      deliveryType === "delivery" &&
      (
        !street.trim() ||
        !suburb.trim() ||
        !city.trim() ||
        !postalCode.trim()
      )
    ) {
      setSubmitStatus("error");
      setSubmitError(
        "Please fill in your full delivery address."
      );
      return;
    }

    if (!deliveryDate || !deliveryTime) {
      setSubmitStatus("error");
      setSubmitError(
        "Please select a delivery date and time."
      );
      return;
    }

    setSubmitting(true);
    setSubmitStatus("idle");
    setSubmitError("");
    clearOrderDraft();

    const orderRef = `ORD-${Date.now()
      .toString(36)
      .toUpperCase()}`;

    const orderDate = new Date().toLocaleString(
      "en-ZA",
      {
        dateStyle: "medium",
        timeStyle: "short",
      }
    );

    const address =
      deliveryType === "delivery"
        ? `${street}, ${suburb}, ${city}, ${postalCode}`
        : "";

    const commonParams = {
      orderRef,
      orderDate,
      name: customerName,
      email: customerEmail,
      phone:
        customerPhone || "Not provided",
    };

    let ownerParams = {
      ...commonParams,
      orderItemsHtml:
        buildOrderItemsHtml(),
      subtotal: formatZAR(subtotal),
      total: `${formatZAR(subtotal)}${
        hasQuoteItems ? " +" : ""
      }`,
      note:
        note.trim() ||
        "No note added",
      deliveryType:
        deliveryType === "delivery"
          ? "Delivery Details"
          : "Pickup",
      address:
        address ||
        "N/A — customer selected pickup",
      deliveryInstructions:
        deliveryInstructions.trim() ||
        "None",
      deliveryDate,
      deliveryTime,
      attachments: []as EmailAttachment[],
    };

    if (referenceImage) {
  try {
    const base64 = await fileToBase64(referenceImage);
    ownerParams.attachments = [
      {
        name: referenceImage.name,
        data: base64,
      },
    ];
  } catch (err) {
    console.error("Failed to read reference image:", err);
    // non-fatal — order still sends without the attachment
  }
    }
    const customerParams = {
      ...commonParams,
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_NEW_ORDER,
        ownerParams,
        {
          publicKey:
            EMAILJS_PUBLIC_KEY,
        }
      );

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ORDER_RECEIVED,
        customerParams,
        {
          publicKey:
            EMAILJS_PUBLIC_KEY,
        }
      );

      setSubmitStatus("success");
      setCart([]);
      setReferenceImage(null);
    } catch (error) {
      console.error(
        "EmailJS send failed:",
        error
      );

      setSubmitStatus("error");

      setSubmitError(
        "Something went wrong sending your order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <main className={styles.order}>
      <Header />

      {/* HERO DECORATION */}

      <div
        className={`${styles.decor} ${styles.decorTopRight}`}
      />

      <div
        className={`${styles.decor} ${styles.decorLeft}`}
      />

      <div
        className={`${styles.decor} ${styles.decorBottomRight}`}
      />

      {/* HERO */}

      <section className={styles.hero}>
        <div className={styles.heroEyebrow}>
          <span className={styles.lineIcon}>
              <Image src="/leftLeaf.png" alt="" width={26} height={22} />
            </span>

          <span>
            Made with love, just for you
          </span>

          <Image src="/rightLeaf.png" alt="" width={26} height={22} />
        </div>

        <h1>
          Let’s create something sweet
          <span>♡</span>
        </h1>

        <p>
          Tell us what you’d like and we’ll
          take care of the rest.
        </p>

        <div className={styles.heroDivider}>
          <span />
          <strong>♥</strong>
          <span />
        </div>
      </section>

      {/* MAIN ORDER BUILDER */}

      <section className={styles.orderBuilder}>

        {/* PROGRESS */}

        <div className={styles.progress}>
          {[
            {
              number: 1,
              label: "What's your cookie mood?",
              icon: <FiUser />,
            },
            {
              number: 2,
              label: "How many?",
              icon: <FiPackage />,
            },
            {
              number: 3,
              label: "Choose your flavour",
              icon: <FiEdit3 />,
            },
            {
              number: 4,
              label: "Pick a size",
              icon: <FiEdit3 />,
            },
            {
              number: 5,
              label: "Add a note",
              icon: <FiClipboard />,
            },
            {
              number: 6,
              label: "Your details",
              icon: <FiUser />,
            },
            {
              number: 7,
              label: "Delivery / Pickup",
              icon: <FiTruck />,
            },
            {
              number: 8,
              label: "When do you need it?",
              icon: <FiCalendar />,
            },
          ].map((step, index) => (
            <div
              className={styles.progressStep}
              key={step.number}
            >
              <div className={styles.progressCircle}>
                {step.icon}
              </div>

              <span className={styles.progressNumber}>
                {step.number}
              </span>

              <span className={styles.progressLabel}>
                {step.label}
              </span>

              {index < 7 && (
                <div className={styles.progressLine} />
              )}
            </div>
          ))}
        </div>

        {/* FORM GRID */}

        <div className={styles.formGrid}>

          {/* 1 */}

          <section className={styles.formSection}>
            <SectionHeading
              number="1"
              title="What's your cookie mood?"
            />

            <div className={styles.optionWrap}>
              {MENU.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    handleCategoryChange(
                      item.id
                    )
                  }
                  className={`${styles.optionPill} ${
                    item.id === categoryId
                      ? styles.selectedPill
                      : ""
                  }`}
                >
                 {item.image ? (
        <Image
          src={item.image}
          alt={item.name}
          width={30}
          height={30}
          className={styles.pillImage}
        />
      ) : (
        categoryIcon(item.icon)
      )}
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* 2 */}

          <section className={styles.formSection}>
            <SectionHeading
              number="2"
              title="How many?"
            />

            <div className={styles.optionWrap}>
              {category.quantityTiers.map(
                (item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      handleTierChange(
                        item.id
                      )
                    }
                    className={`${styles.optionPill} ${
                      item.id === tierId
                        ? styles.selectedPill
                        : ""
                    }`}
                  >
                    {item.label}
                  </button>
                )
              )}
            </div>
          </section>

          {/* 3 */}

          <section className={styles.formSection}>
            <SectionHeading
              number="3"
              title="Choose your flavour"
            />

            <div className={styles.styleGrid}>
              {availableVariants.map(
                (variant) => {
                  const selected =
                    variant.id ===
                    variantId;

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() =>
                        setVariantId(
                          variant.id
                        )
                      }
                      className={`${styles.styleCard} ${
                        selected
                          ? styles.styleSelected
                          : ""
                      }`}
                    >
                      {selected && (
                        <span
                          className={
                            styles.cardHeart
                          }
                        >
                          ♥
                        </span>
                      )}

                            <div className={styles.styleIcon}>
        {variant.image ? (
          <Image
            src={variant.image}
            alt={variant.label}
            width={100}
            height={100}
            className={styles.styleImage}
          />
        ) : (
          categoryIcon(category.icon)
        )}
      </div>

                      <span>
                        {variant.label}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
             {category.requiresDesignNote && (
    <div className={styles.designNoteWrapper}>
      <label>
        <span>Describe the design you'd like</span>
        <textarea
          placeholder="e.g. Pastel pink and gold, floral theme, 'Happy Birthday Sarah'"
          value={designNote}
          maxLength={200}
          onChange={(e) => setDesignNote(e.target.value)}
        />
      </label>
      <span className={styles.charCount}>{designNote.length}/200</span>
    </div>
  )}
          </section>

          {/* 4 */}

          <section className={styles.formSection}>
            <SectionHeading
              number="4"
              title="Pick a size"
            />

            <div className={styles.optionWrap}>
              {category.sizes.map(
                (size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() =>
                      setSizeId(
                        size.id
                      )
                    }
                    className={`${styles.optionPill} ${
                      size.id === sizeId
                        ? styles.selectedPill
                        : ""
                    }`}
                  >
                    {size.label}
                  </button>
                )
              )}
            </div>

            <div
              className={
                styles.priceDisplay
              }
            >
              {price === "quote" ? (
                <strong>
                  Ask for quote
                </strong>
              ) : price !== undefined ? (
                <>
                  <strong>
                    {formatZAR(price)}
                  </strong>

                  <span>
                    /{" "}
                    {tier.label.toLowerCase()}
                  </span>
                </>
              ) : (
                <span>
                  Select an option
                </span>
              )}
            </div>

            <button
  type="button"
  className={`${styles.addButton} ${
    justAdded ? styles.addButtonSuccess : ""
  }`}
  onClick={addToOrder}
  disabled={
    price === undefined
  }
>
  {justAdded ? (
    <>
      <FiCheck />
      Added!
    </>
  ) : (
    <>
      <FiPlus />
      Add to order
    </>
  )}
</button>
          </section>

          {/* 5 */}

          <section
            className={`${styles.formSection} ${styles.noteSection}`}
          >
            <SectionHeading
              number="5"
              title="Add a Note (Optional)"
            />

            <div
              className={
                styles.textareaWrapper
              }
            >
              <textarea
                placeholder="Any special requests?"
                value={note}
                maxLength={300}
                onChange={(e) =>
                  setNote(e.target.value)
                }
              />

              <span>
                {note.length}/300
              </span>
            </div>
             <ImageUpload
    label="Attach a reference image (optional)"
    value={referenceImage}
    onChange={setReferenceImage}
    maxSizeKB={500}
  />
          </section>

          {/* 6 */}

          <section
            className={`${styles.formSection} ${styles.detailsSection}`}
          >
            <SectionHeading
              number="6"
              title="Your Details"
            />

            <div
              className={styles.fieldStack}
            >
              <label>
                <span>Full Name *</span>

                <input
                  placeholder="e.g. Jane Smith"
                  value={customerName}
                  onChange={(e) =>
                    setCustomerName(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>
                  Email Address *
                </span>

                <input
                  type="email"
                  placeholder="e.g. jane@email.com"
                  value={customerEmail}
                  onChange={(e) =>
                    setCustomerEmail(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>
                  Phone Number
                </span>

                <input
                  type="tel"
                  placeholder="e.g. 082 123 4567"
                  value={customerPhone}
                  onChange={(e) =>
                    setCustomerPhone(
                      e.target.value
                    )
                  }
                />
              </label>
            </div>
          </section>

          {/* 7 */}

          <section
            className={`${styles.formSection} ${styles.deliverySection}`}
          >
            <SectionHeading
              number="7"
              title="Delivery / Pickup"
            />

            <div
              className={
                styles.deliveryOptions
              }
            >
              <button
                type="button"
                onClick={() =>
                  setDeliveryType(
                    "delivery"
                  )
                }
                className={
                  deliveryType ===
                  "delivery"
                    ? styles.deliverySelected
                    : ""
                }
              >
                <FiTruck />
                <span>Delivery</span>

                {deliveryType ===
                  "delivery" && (
                  <FiHeart />
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  setDeliveryType(
                    "pickup"
                  )
                }
                className={
                  deliveryType ===
                  "pickup"
                    ? styles.deliverySelected
                    : ""
                }
              >
                <FiShoppingBag />
                <span>Pickup</span>

                {deliveryType ===
                  "pickup" && (
                  <FiHeart />
                )}
              </button>
            </div>

            {deliveryType ===
              "delivery" && (
              <>
                <div
                  className={
                    styles.deliveryFields
                  }
                >
                  <input
                    placeholder="Street Address"
                    value={street}
                    onChange={(e) =>
                      setStreet(
                        e.target.value
                      )
                    }
                  />

                  <input
                    placeholder="Suburb"
                    value={suburb}
                    onChange={(e) =>
                      setSuburb(
                        e.target.value
                      )
                    }
                  />

                  <input
                    placeholder="City"
                    value={city}
                    onChange={(e) =>
                      setCity(
                        e.target.value
                      )
                    }
                  />

                  <input
                    placeholder="Postal Code"
                    value={postalCode}
                    onChange={(e) =>
                      setPostalCode(
                        e.target.value
                      )
                    }
                  />
                </div>

                <div
                  className={
                    styles.deliveryNotice
                  }
                >
                  <FiTruck />

                  <span>
                    Delivery fee depends
                    on your location and
                    will be confirmed
                    once we've reviewed
                    your order.
                  </span>
                </div>
              </>
            )}

            {deliveryType ===
              "pickup" && (
              <div
                className={
                  styles.deliveryNotice
                }
              >
                <FiShoppingBag />

                <span>
                  We'll send you the
                  pickup details once
                  your order has been
                  confirmed.
                </span>
              </div>
            )}
          </section>

          {/* 8 */}

          <section
            className={`${styles.formSection} ${styles.dateSection}`}
          >
            <SectionHeading
              number="8"
              title="When do you need it?"
            />

            <div
              className={styles.dateFields}
            >
              <label>
                <span>
                  Delivery Date *
                </span>

                <div>
                  <FiCalendar />

                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) =>
                      setDeliveryDate(
                        e.target.value
                      )
                    }
                  />
                </div>
              </label>

              <label>
                <span>
                  Delivery Time *
                </span>

                <div>
                  <FiClock />

                  <input
                    type="time"
                    value={deliveryTime}
                    onChange={(e) =>
                      setDeliveryTime(
                        e.target.value
                      )
                    }
                  />
                </div>
              </label>
            </div>

            <div
              className={
                styles.deliveryNotice
              }
            >
              <FiCalendar />

              <span>
                We'll do our best to
                accommodate your
                requested time.
              </span>
            </div>
          </section>
        </div>
      </section>

      {/* SUMMARY */}

      <section className={styles.summary}>
        <div className={styles.summaryHeader}>
          <h2>
            Your Order
            <span>♡</span>
          </h2>

          <div>
           <Image src="/leftLeaf.png" alt="" width={26} height={22} />
          </div>
        </div>

        {cart.length === 0 ? (
          <div
            className={
              styles.emptyCart
            }
          >
            Nothing added yet, pick
            something above and hit
            "Add to order".
          </div>
        ) : (
          <div
            className={styles.cartList}
          >
            {cart.map((line) => (
              <div
                className={
                  styles.orderItem
                }
                key={line.id}
              >
                <div className={styles.orderIcon}>
  {line.image ? (
    <Image
      src={line.image}
      alt={line.variantLabel}
      width={48}
      height={48}
      className={styles.orderImage}
    />
  ) : line.categoryName === "Brownies" ? (
    <BrownieIcon />
  ) : (
    <CookieIcon />
  )}
</div>

                <div
                  className={
                    styles.orderInfo
                  }
                >
                  <strong>
                    {line.variantLabel}
                  </strong>

                  <span>
                    {line.categoryName}
                    {" · "}
                    {line.sizeLabel}
                    {" · "}
                    {line.tierLabel}
                  </span>
                  {line.designNote && (
                  <span className={styles.designNoteText}>
                  "{line.designNote}"
                  </span>
                  )}
                </div>

                <div
                  className={
                    styles.quantity
                  }
                >
                  <button
                    type="button"
                    onClick={() =>
                      updateLineQty(
                        line.id,
                        -1
                      )
                    }
                  >
                    <FiMinus />
                  </button>

                  <span>
                    {line.lineQty}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      updateLineQty(
                        line.id,
                        1
                      )
                    }
                  >
                    <FiPlus />
                  </button>
                </div>

                <strong
                  className={
                    styles.itemPrice
                  }
                >
                  {line.unitPrice ===
                  "quote"
                    ? "Quote"
                    : formatZAR(
                        line.unitPrice *
                          line.lineQty
                      )}
                </strong>

                <button
                  type="button"
                  className={
                    styles.deleteButton
                  }
                  onClick={() =>
                    removeLine(line.id)
                  }
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          className={styles.summaryBottom}
        >
          <div
            className={styles.summaryRows}
          >
            <div>
              <span>Subtotal</span>

              <strong>
                {formatZAR(subtotal)}
              </strong>
            </div>

            <div>
              <span>Delivery</span>

              <strong>
                To be confirmed
              </strong>
            </div>

            <div
              className={styles.total}
            >
              <span>Total</span>

              <strong>
                {formatZAR(subtotal)}
                {hasQuoteItems
                  ? " +"
                  : ""}
              </strong>
            </div>
          </div>

          <p
            className={
              styles.quoteNote
            }
          >
            {hasQuoteItems
              ? "Some items need a custom quote and delivery will be confirmed after we review your order."
              : "Delivery fee isn't included above, we'll confirm it with you once your order is reviewed."}
          </p>
        </div>
      </section>

      {/* REVIEW / SUBMIT */}

      <section
        className={styles.submitArea}
      >
        <button
          type="button"
          className={styles.reviewButton}
          disabled={
            cart.length === 0 ||
            submitting
          }
          onClick={submitOrder}
        >
          <span>
            {submitting
              ? "Sending..."
              : "Review My Order"}
          </span>

          <span>→</span>
        </button>

        <div
          className={
            styles.submitMessage
          }
        >
          <span>〰</span>

          <em>
            Almost there! Let’s make it
            perfect
          </em>

          <span>♡</span>
        </div>

        {submitStatus ===
          "success" && (
          <div
            className={
              styles.confirmation
            }
          >
            <FiMail />

            <span>
              Order sent! We'll get
              back to you shortly to
              confirm your order and
              delivery cost.
            </span>
          </div>
        )}

        {submitStatus ===
          "error" && (
          <div
            className={
              styles.errorMessage
            }
          >
            <FiMail />

            <span>
              {submitError}
            </span>
          </div>
        )}
      </section>
    </main>
  );
}

/* ---------------- SECTION HEADING ---------------- */

function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div
      className={
        styles.sectionHeading
      }
    >
      <span>{number}</span>

      <h2>{title}</h2>

      <Image src="/rightLeaf.png" alt="" width={26} height={22} />
    </div>
  );
}