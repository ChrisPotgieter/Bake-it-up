import { Resend } from "resend";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "./loadEnv.mjs";
import { OrderError, parseOrder } from "./validateOrder.mjs";
import { renderOrderEmail, renderOrderText } from "./emailTemplates.mjs";

loadEnv();

const host = process.env.ORDER_API_HOST || "127.0.0.1";
const port = Number(process.env.ORDER_API_PORT || 8787);
const MAX_BODY_BYTES = 8 * 1024 * 1024;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 20;
const hits = new Map();

function isAllowedOrigin(origin) {
  if (!origin) return false;

  try {
    const url = new URL(origin);
    const local =
      url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1");
    const site =
      url.protocol === "https:" &&
      (url.hostname === "bakeitup.org" || url.hostname === "www.bakeitup.org");

    return local || site;
  } catch {
    return false;
  }
}

function corsHeaders(origin) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };

  if (isAllowedOrigin(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

function sendJson(res, status, body, origin) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    ...corsHeaders(origin),
  });
  res.end(JSON.stringify(body));
}

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];

  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }

  return req.socket.remoteAddress || "unknown";
}

function limited(ip) {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_HITS;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooBig = false;

    req.on("data", (chunk) => {
      size += chunk.length;

      if (size > MAX_BODY_BYTES) {
        tooBig = true;
        return;
      }

      chunks.push(chunk);
    });

    req.on("end", () => {
      if (tooBig) {
        reject(
          new OrderError(
            "The reference image is too large to email. Please choose a smaller photo.",
            413
          )
        );
        return;
      }

      resolve(Buffer.concat(chunks).toString("utf8"));
    });

    req.on("error", reject);
  });
}

function friendlyResendError(error) {
  const message = String(error?.message || "");

  if (/domain|verif/i.test(message)) {
    return "Email could not be sent yet. bakeitup.org still needs to finish verification in Resend.";
  }

  if (/api key|unauthorized|invalid api/i.test(message)) {
    return "Email could not be sent. Check the Resend API key in .env.local.";
  }

  return "Something went wrong sending your order. Please try again.";
}

const emailAssetsDir = join(dirname(fileURLToPath(import.meta.url)), "email-assets");

function brandImage(filename, contentId) {
  return {
    filename,
    content: readFileSync(join(emailAssetsDir, filename)).toString("base64"),
    contentType: "image/png",
    contentId,
  };
}

const brandAttachments = [
  brandImage("logo.png", "bakeitup-logo"),
  brandImage("left-leaf.png", "left-leaf"),
  brandImage("right-leaf.png", "right-leaf"),
];

function attachmentsFor(order) {
  const attachments = [...brandAttachments];

  if (order.attachment) {
    attachments.push({
      filename: order.attachment.filename,
      content: order.attachment.data,
      contentType: order.attachment.contentType,
      contentId: "reference-image",
    });
  }

  return attachments;
}

async function sendEmails(order) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_FROM_EMAIL || "Bake It Up <orders@bakeitup.org>";
  const admin = process.env.ORDER_ADMIN_EMAIL || "bakeitup.orders@gmail.com";

  if (!apiKey) {
    throw new OrderError(
      "Order email is not configured yet. Add RESEND_API_KEY to .env.local and restart.",
      500
    );
  }

  const resend = new Resend(apiKey);
  const attachments = attachmentsFor(order);

  const adminResult = await resend.emails.send({
    from,
    to: [admin],
    replyTo: order.customer.emailIsReal ? order.customer.email : undefined,
    subject: `New order ${order.orderRef} from ${order.customer.name}`,
    html: renderOrderEmail({ audience: "admin", order }),
    text: renderOrderText({ audience: "admin", order }),
    attachments,
  });

  if (adminResult.error) {
    console.error("Resend admin email failed:", adminResult.error);
    throw new OrderError(friendlyResendError(adminResult.error), 502);
  }

  let customerEmailSent = false;

  if (order.customer.emailIsReal) {
    const customerResult = await resend.emails.send({
      from,
      to: [order.customer.email],
      replyTo: admin,
      subject: `Your Bake It Up order ${order.orderRef}`,
      html: renderOrderEmail({ audience: "customer", order }),
      text: renderOrderText({ audience: "customer", order }),
      attachments,
    });

    if (customerResult.error) {
      console.error("Resend customer email failed:", customerResult.error);
    } else {
      customerEmailSent = true;
    }
  }

  console.log(
    `Sent ${order.orderRef} (${order.kind}${order.attachment ? ", with image" : ""})`
  );

  return { orderRef: order.orderRef, customerEmailSent };
}

const server = createServer(async (req, res) => {
  const origin = typeof req.headers.origin === "string" ? req.headers.origin : "";
  const path = (req.url || "").split("?")[0];

  if (req.method === "OPTIONS" && (path === "/api/orders" || path === "/api/orders/")) {
    res.writeHead(204, corsHeaders(origin));
    res.end();
    return;
  }

  if (req.method === "GET" && (path === "/api/orders" || path === "/api/orders/")) {
    sendJson(res, 200, { ok: true }, origin);
    return;
  }

  if (req.method !== "POST" || (path !== "/api/orders" && path !== "/api/orders/")) {
    sendJson(res, 404, { ok: false, error: "Not found." }, origin);
    return;
  }

  if (limited(clientIp(req))) {
    sendJson(
      res,
      429,
      {
        ok: false,
        error: "Too many orders were sent from this connection. Please wait a few minutes and try again.",
      },
      origin
    );
    return;
  }

  try {
    const raw = await readBody(req);
    const body = JSON.parse(raw);
    const order = parseOrder(body);
    const result = await sendEmails(order);

    sendJson(res, 200, { ok: true, ...result }, origin);
  } catch (error) {
    if (error instanceof SyntaxError) {
      sendJson(res, 400, { ok: false, error: "The order could not be read." }, origin);
      return;
    }

    const status = error instanceof OrderError ? error.status : 500;
    const message =
      error instanceof OrderError
        ? error.message
        : "Something went wrong sending your order. Please try again.";

    if (!(error instanceof OrderError)) {
      console.error("Order mail failed:", error);
    }

    sendJson(res, status, { ok: false, error: message }, origin);
  }
});

server.listen(port, host, () => {
  console.log(`Order mail server listening on http://${host}:${port}`);
});
