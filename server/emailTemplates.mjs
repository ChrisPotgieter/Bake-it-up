const FONT_HEADING = "'Playfair Display', Georgia, 'Times New Roman', serif";
const FONT_BODY = "Poppins, 'Segoe UI', Helvetica, Arial, sans-serif";

const SITE = "https://bakeitup.org";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function htmlText(value) {
  return escapeHtml(value).replace(/\n/g, "<br>");
}

function brandLockup() {
  return `
    <img src="cid:bakeitup-logo" alt="Bake It Up" width="168" height="161" style="display:block;margin:0 auto;border:0;width:168px;height:auto;">
    <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:14px auto 0;">
      <tr>
        <td style="padding-right:8px;">
          <img src="cid:left-leaf" alt="" width="42" height="32" style="display:block;border:0;width:42px;height:auto;">
        </td>
        <td style="font-family:${FONT_HEADING};font-style:italic;font-size:16px;line-height:1.2;color:#78815e;white-space:nowrap;">
          Made with love, just for you
        </td>
        <td style="padding-left:8px;">
          <img src="cid:right-leaf" alt="" width="42" height="33" style="display:block;border:0;width:42px;height:auto;">
        </td>
      </tr>
    </table>
  `;
}

function divider() {
  return `
    <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:18px auto;">
      <tr>
        <td width="88" style="border-top:1px solid #ded6c5;font-size:0;line-height:0;">&nbsp;</td>
      </tr>
    </table>
  `;
}

function itemRows(items) {
  return items
    .map((item) => {
      const design = item.designNote
        ? `<div style="padding-top:6px;font-family:${FONT_HEADING};font-style:italic;font-size:13px;line-height:1.4;color:#78815e;">“${htmlText(item.designNote)}”</div>`
        : "";

      return `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #eee4d5;vertical-align:top;">
            <div style="font-family:${FONT_HEADING};font-size:17px;line-height:1.3;color:#34291f;">
              ${item.quantity} × ${escapeHtml(item.name)}
            </div>
            <div style="padding-top:4px;font-family:${FONT_BODY};font-size:13px;line-height:1.45;color:#756955;">
              ${htmlText(item.details)}
            </div>
            ${design}
          </td>
          <td width="110" style="padding:14px 0 14px 12px;border-bottom:1px solid #eee4d5;vertical-align:top;text-align:right;font-family:${FONT_HEADING};font-size:16px;line-height:1.3;color:#533B1F;white-space:nowrap;">
            ${escapeHtml(item.priceLabel)}
          </td>
        </tr>
      `;
    })
    .join("");
}

function totalRows(order) {
  const delivery =
    order.fulfillment?.typeLabel === "Pickup" ? "Pickup" : "To be confirmed";

  return `
    <tr>
      <td style="padding:8px 0;font-family:${FONT_BODY};font-size:14px;color:#756955;">Subtotal</td>
      <td style="padding:8px 0;text-align:right;font-family:${FONT_BODY};font-size:14px;color:#34291f;">${escapeHtml(order.subtotal)}</td>
    </tr>
    <tr>
      <td style="padding:8px 0;font-family:${FONT_BODY};font-size:14px;color:#756955;">Delivery</td>
      <td style="padding:8px 0;text-align:right;font-family:${FONT_BODY};font-size:14px;color:#34291f;">${delivery}</td>
    </tr>
    <tr>
      <td style="padding:12px 0 0;border-top:1px solid #ded6c5;font-family:${FONT_HEADING};font-size:18px;color:#533B1F;">Total</td>
      <td style="padding:12px 0 0;border-top:1px solid #ded6c5;text-align:right;font-family:${FONT_HEADING};font-size:18px;color:#533B1F;">${escapeHtml(order.total)}</td>
    </tr>
  `;
}

function fulfillmentBlock(order) {
  if (!order.fulfillment) {
    return `
      <tr>
        <td style="padding:22px 36px 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#faf7ef;border:1px solid #ded6c5;border-radius:16px;">
            <tr>
              <td style="padding:16px 18px;font-family:${FONT_BODY};font-size:14px;line-height:1.5;color:#756955;">
                We'll confirm delivery or pickup with you.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `;
  }

  const { typeLabel, address, instructions, date, time } = order.fulfillment;
  const instructionRow = instructions
    ? `<div style="padding-top:8px;font-family:${FONT_BODY};font-size:13px;line-height:1.5;color:#756955;"><strong style="color:#533B1F;">Instructions:</strong> ${htmlText(instructions)}</div>`
    : "";

  return `
    <tr>
      <td style="padding:22px 36px 0;">
        <p style="margin:0 0 10px;font-family:${FONT_HEADING};font-size:20px;color:#533B1F;">When &amp; where</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#faf7ef;border:1px solid #ded6c5;border-radius:16px;">
          <tr>
            <td style="padding:16px 18px;">
              <div style="font-family:${FONT_BODY};font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#8d9670;">${escapeHtml(typeLabel)}</div>
              <div style="padding-top:6px;font-family:${FONT_HEADING};font-size:16px;line-height:1.4;color:#34291f;">${escapeHtml(date)} at ${escapeHtml(time)}</div>
              <div style="padding-top:6px;font-family:${FONT_BODY};font-size:14px;line-height:1.5;color:#756955;">${escapeHtml(address)}</div>
              ${instructionRow}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

function noteBlock(order) {
  if (!order.note) return "";

  return `
    <tr>
      <td style="padding:22px 36px 0;">
        <p style="margin:0 0 8px;font-family:${FONT_HEADING};font-size:20px;color:#533B1F;">Note</p>
        <p style="margin:0;font-family:${FONT_HEADING};font-style:italic;font-size:15px;line-height:1.5;color:#756955;">“${htmlText(order.note)}”</p>
      </td>
    </tr>
  `;
}

function referenceBlock(order) {
  if (!order.attachment) return "";

  return `
    <tr>
      <td style="padding:22px 36px 0;">
        <p style="margin:0 0 10px;font-family:${FONT_HEADING};font-size:20px;color:#533B1F;">Reference image</p>
        <img src="cid:reference-image" alt="Reference image from your order" width="480" style="display:block;width:100%;max-width:480px;height:auto;border:0;" />
        <p style="margin:8px 0 0;font-family:${FONT_BODY};font-size:12px;line-height:1.5;color:#756955;">
          ${escapeHtml(order.attachment.filename)}
        </p>
      </td>
    </tr>
  `;
}

function customerCard(order) {
  const email = order.customer.emailIsReal
    ? `<a href="mailto:${escapeHtml(order.customer.email)}" style="color:#533B1F;text-decoration:none;">${escapeHtml(order.customer.email)}</a>`
    : "Not provided";

  return `
    <tr>
      <td style="padding:8px 36px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#faf7ef;border:1px solid #ded6c5;border-radius:16px;">
          <tr>
            <td style="padding:16px 18px;font-family:${FONT_BODY};font-size:14px;line-height:1.6;color:#34291f;">
              <strong style="font-family:${FONT_HEADING};font-size:18px;font-weight:500;">${escapeHtml(order.customer.name)}</strong><br>
              ${email}<br>
              ${escapeHtml(order.customer.phone)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

export function renderOrderEmail({ audience, order }) {
  const isAdmin = audience === "admin";
  const title = isAdmin ? "A new order just came in" : "We've got your order";
  const intro = isAdmin
    ? `${escapeHtml(order.customer.name)} placed an order. Reply to this email to reach them directly.`
    : `Hi ${escapeHtml(order.customer.name)}, thank you for ordering from Bake It Up. Keep your reference number handy. We'll confirm the details and the delivery cost shortly.`;
  const preheader = isAdmin
    ? `New order ${order.orderRef} from ${order.customer.name}.`
    : `Your Bake It Up reference is ${order.orderRef}.`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:#fcf4eb;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#fcf4eb;">
    ${escapeHtml(preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#fcf4eb;">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#fffdf8;border:1px solid #ded6c5;border-radius:28px;overflow:hidden;">
          <tr>
            <td height="8" style="height:8px;background:#8d9670;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td align="center" style="padding:28px 36px 0;">
              ${brandLockup()}
              ${divider()}
              <h1 style="margin:0;font-family:${FONT_HEADING};font-size:30px;line-height:1.2;font-weight:500;color:#533B1F;">
                ${escapeHtml(title)}
              </h1>
              <p style="margin:12px 0 0;font-family:${FONT_BODY};font-size:15px;line-height:1.6;color:#756955;">
                ${intro}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 36px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6e3c8;border-radius:16px;">
                <tr>
                  <td align="center" style="padding:16px 18px;">
                    <div style="font-family:${FONT_BODY};font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#6f5140;">Reference number</div>
                    <div style="padding-top:4px;font-family:${FONT_HEADING};font-size:28px;letter-spacing:0.5px;color:#533B1F;">${escapeHtml(order.orderRef)}</div>
                    <div style="padding-top:4px;font-family:${FONT_BODY};font-size:12px;color:#756955;">Placed ${escapeHtml(order.placedAt)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          ${isAdmin ? customerCard(order) : ""}
          <tr>
            <td style="padding:26px 36px 0;">
              <p style="margin:0 0 4px;font-family:${FONT_HEADING};font-size:22px;color:#533B1F;">Your order</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${itemRows(order.items)}
              </table>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">
                ${totalRows(order)}
              </table>
              <p style="margin:12px 0 0;font-family:${FONT_BODY};font-size:12px;line-height:1.5;color:#91856f;">
                Delivery isn't included above. We'll confirm it once the order has been reviewed.
              </p>
            </td>
          </tr>
          ${fulfillmentBlock(order)}
          ${noteBlock(order)}
          ${referenceBlock(order)}
          <tr>
            <td align="center" style="padding:28px 36px 32px;">
              ${divider()}
              <p style="margin:0;font-family:${FONT_BODY};font-size:13px;line-height:1.6;color:#756955;">
                Bake It Up · Alberton<br>
                <a href="${SITE}" style="color:#6f5140;text-decoration:none;">bakeitup.org</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function renderOrderText({ audience, order }) {
  const isAdmin = audience === "admin";
  const lines = [
    "Bake It Up",
    "Made with love, just for you",
    "",
    isAdmin ? "A new order just came in" : "We've got your order",
    `Reference number: ${order.orderRef}`,
    `Placed: ${order.placedAt}`,
    "",
  ];

  if (isAdmin) {
    lines.push(
      `Name: ${order.customer.name}`,
      `Email: ${order.customer.emailIsReal ? order.customer.email : "Not provided"}`,
      `Phone: ${order.customer.phone}`,
      ""
    );
  } else {
    lines.push(
      `Hi ${order.customer.name}, thank you for your order. We'll confirm the details and the delivery cost shortly.`,
      ""
    );
  }

  lines.push("Your order");

  for (const item of order.items) {
    lines.push(`${item.quantity} x ${item.name} — ${item.priceLabel}`);
    lines.push(item.details);
    if (item.designNote) lines.push(`"${item.designNote}"`);
    lines.push("");
  }

  const delivery =
    order.fulfillment?.typeLabel === "Pickup" ? "Pickup" : "To be confirmed";

  lines.push(
    `Subtotal: ${order.subtotal}`,
    `Delivery: ${delivery}`,
    `Total: ${order.total}`,
    ""
  );

  if (order.fulfillment) {
    lines.push(
      order.fulfillment.typeLabel,
      `${order.fulfillment.date} at ${order.fulfillment.time}`,
      order.fulfillment.address
    );
    if (order.fulfillment.instructions) {
      lines.push(`Instructions: ${order.fulfillment.instructions}`);
    }
    lines.push("");
  } else {
    lines.push("We'll confirm delivery or pickup with you.", "");
  }

  if (order.note) {
    lines.push(`Note: ${order.note}`, "");
  }

  if (order.attachment) {
    lines.push(`Reference image attached: ${order.attachment.filename}`, "");
  }

  lines.push("Bake It Up · Alberton", "https://bakeitup.org");

  return lines.join("\n");
}
