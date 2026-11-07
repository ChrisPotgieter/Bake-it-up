export class OrderError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024;

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

function cleanLine(value, max, label) {
  if (typeof value !== "string") {
    throw new OrderError(`${label} is missing.`);
  }

  const text = value.replace(/[\r\n\t]+/g, " ").trim();

  if (!text) throw new OrderError(`${label} is missing.`);
  if (text.length > max) throw new OrderError(`${label} is too long.`);

  return text;
}

function optionalLine(value, max) {
  if (value == null || value === "") return "";
  if (typeof value !== "string") {
    throw new OrderError("Something in the order is not valid.");
  }

  const text = value.replace(/[\r\n\t]+/g, " ").trim();
  if (text.length > max) throw new OrderError("One of the order details is too long.");
  return text;
}

function cleanNote(value, max, { required = false, label = "Note" } = {}) {
  if (value == null || value === "") {
    if (required) throw new OrderError(`${label} is missing.`);
    return "";
  }

  if (typeof value !== "string") {
    throw new OrderError(`${label} is not valid.`);
  }

  const text = value.replace(/\r\n/g, "\n").trim();
  if (required && !text) throw new OrderError(`${label} is missing.`);
  if (text.length > max) throw new OrderError(`${label} is too long.`);
  return text;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 120;
}

function makeRef(prefix) {
  const time = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${time}${rand}`;
}

function formatPlacedAt(date) {
  return date.toLocaleString("en-ZA", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatWhen(date, time) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) throw new OrderError("Please choose a delivery date.");

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    throw new OrderError("Please choose a valid delivery date.");
  }

  const timeMatch = /^([01]\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/.exec(time);

  if (!timeMatch) {
    throw new OrderError("Please choose a delivery time.");
  }

  return {
    date: parsed.toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    time: `${timeMatch[1]}:${timeMatch[2]}`,
  };
}

function parseAttachment(attachment) {
  if (attachment == null) return null;

  if (typeof attachment !== "object" || Array.isArray(attachment)) {
    throw new OrderError("The reference image could not be read.");
  }

  const contentType = optionalLine(attachment.contentType, 40).toLowerCase();
  const extension = IMAGE_TYPES[contentType];

  if (!extension) {
    throw new OrderError("Please attach a JPG, PNG, WEBP, or GIF image.");
  }

  if (typeof attachment.data !== "string") {
    throw new OrderError("The reference image could not be read.");
  }

  const data = attachment.data.replace(/\s/g, "");

  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(data)) {
    throw new OrderError("The reference image could not be read.");
  }

  const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0;
  const bytes = (data.length * 3) / 4 - padding;

  if (bytes <= 0 || bytes > MAX_ATTACHMENT_BYTES) {
    throw new OrderError(
      "The reference image is too large to email. Please choose a smaller photo."
    );
  }

  const rawName = optionalLine(attachment.filename, 120) || "reference";
  const base = rawName
    .split(/[/\\]/)
    .pop()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .slice(0, 40);

  return {
    filename: `${base || "reference"}.${extension}`,
    contentType,
    data,
  };
}

function parseCustomer(customer, { emailRequired }) {
  if (!customer || typeof customer !== "object" || Array.isArray(customer)) {
    throw new OrderError("Please add your contact details.");
  }

  const name = cleanLine(customer.name, 80, "Your name");
  const email = optionalLine(customer.email, 120);
  const phone = optionalLine(customer.phone, 40);

  if (email && !isEmail(email)) {
    throw new OrderError("That email address doesn't look right.");
  }

  if (emailRequired && !email) {
    throw new OrderError("Please add your email address.");
  }

  if (!emailRequired && !email && !phone) {
    throw new OrderError("Please add a phone number or email address.");
  }

  return {
    name,
    email,
    phone: phone || "Not provided",
    emailIsReal: Boolean(email),
  };
}

function parseItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new OrderError("Add something to your order before sending it.");
  }

  if (items.length > 30) {
    throw new OrderError("That order has too many items.");
  }

  return items.map((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new OrderError("One of the order items is not valid.");
    }

    const quantity = item.quantity;

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      throw new OrderError("One of the item quantities is not valid.");
    }

    return {
      quantity,
      name: cleanLine(item.name, 80, "An item name"),
      details: [
        cleanLine(item.category, 80, "An item category"),
        cleanLine(item.size, 80, "An item size"),
        cleanLine(item.tier, 80, "An item quantity"),
      ].join(" · "),
      priceLabel: cleanLine(item.priceLabel, 40, "An item price"),
      designNote: optionalLine(item.designNote, 200),
    };
  });
}

function parseFulfillment(fulfillment) {
  if (!fulfillment || typeof fulfillment !== "object" || Array.isArray(fulfillment)) {
    throw new OrderError("Please choose delivery or pickup.");
  }

  const type = fulfillment.type;

  if (type !== "delivery" && type !== "pickup") {
    throw new OrderError("Please choose delivery or pickup.");
  }

  const when = formatWhen(
    optionalLine(fulfillment.date, 20),
    optionalLine(fulfillment.time, 8)
  );

  const instructions = cleanNote(fulfillment.instructions, 500);

  if (type === "pickup") {
    return {
      typeLabel: "Pickup",
      address: "We'll send the pickup details once your order is confirmed.",
      instructions,
      date: when.date,
      time: when.time,
    };
  }

  const street = cleanLine(fulfillment.street, 120, "Street address");
  const suburb = cleanLine(fulfillment.suburb, 80, "Suburb");
  const city = cleanLine(fulfillment.city, 80, "City");
  const postalCode = cleanLine(fulfillment.postalCode, 12, "Postal code");

  return {
    typeLabel: "Delivery",
    address: `${street}, ${suburb}, ${city}, ${postalCode}`,
    instructions,
    date: when.date,
    time: when.time,
  };
}

export function parseOrder(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new OrderError("The order could not be read.");
  }

  const placedAt = formatPlacedAt(new Date());

  if (body.kind === "custom") {
    const customer = parseCustomer(body.customer, { emailRequired: false });
    const message = cleanNote(body.message, 2000, {
      required: true,
      label: "Your idea",
    });

    return {
      kind: "custom",
      orderRef: makeRef("CUS"),
      placedAt,
      customer,
      items: [
        {
          quantity: 1,
          name: "Custom order",
          details: message,
          priceLabel: "Quote",
          designNote: "",
        },
      ],
      subtotal: "To be quoted",
      total: "To be quoted",
      note: "",
      fulfillment: null,
      attachment: null,
    };
  }

  if (body.kind !== "menu") {
    throw new OrderError("The order could not be read.");
  }

  const customer = parseCustomer(body.customer, { emailRequired: true });

  return {
    kind: "menu",
    orderRef: makeRef("ORD"),
    placedAt,
    customer,
    items: parseItems(body.items),
    subtotal: cleanLine(body.subtotal, 40, "Subtotal"),
    total: cleanLine(body.total, 40, "Total"),
    note: cleanNote(body.note, 300),
    fulfillment: parseFulfillment(body.fulfillment),
    attachment: parseAttachment(body.attachment),
  };
}
