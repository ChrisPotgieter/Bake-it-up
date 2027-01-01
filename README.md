# Bake It Up

Bake It Up is the website for a small bakery in the Alberton area. Customers browse the shop, build an order of cookies and brownies, or send a custom request. The bakery receives that order by email and replies with the price and timing. Prices are in South African rand.

There is no customer account, cart checkout, or card payment on the site. A submitted form is a request. The order is confirmed only after the bakery replies and the customer agrees to the price and time.

The published look is the Bakery theme. A Christmas theme is also built in. The admin page can preview either one in the browser.

![Bake It Up home page](docs/screenshots/home.png)

## How the project works

The project is two processes that work together.

**The website** is a Next.js app with a static export. `npm run build` writes HTML, CSS, and JavaScript into `out/`. That folder can be served by any static host. The site has no database and no Next.js API routes, because a static export cannot run server code.

**The order mail server** is a small Node process in `server/order-mail.mjs`. It keeps the Resend API key off the website. When a customer submits an order, the browser posts JSON to `/api/orders`. In development that is `http://127.0.0.1:8787/api/orders`. In production, nginx forwards `/api/orders` to the same process.

The mail server then:

1. Checks the request origin, rate-limits the connection, and validates the order.
2. Builds a reference number: `ORD-…` for a menu order, `CUS-…` for a custom request.
3. Emails the bakery at `ORDER_ADMIN_EMAIL`.
4. Emails the customer a confirmation when they left a real email address.

The bakery replies to that email to confirm the ready time, the order cost, and, for delivery, the courier fee. Courier Guy is the delivery partner named in the terms.

```text
Customer browser
    │
    │  menu order or custom request
    ▼
Static website  ──POST /api/orders──►  Order mail server  ──Resend──►  Bakery inbox
                                              │
                                              └──Resend──►  Customer confirmation
```

Menu prices, sizes, and quantity tiers live in `lib/menu.ts`. Theme copy, colours, and images live in `lib/theme/themes.ts`. The published theme is `ACTIVE_THEME` in that file.

## Who uses it

**Customers** use the public site. They read the home page, place a menu order, send a custom idea, get in touch, and can open the privacy policy and terms.

**The bakery** uses the order emails and the admin page. A new order arrives in the bakery inbox. The admin page switches the theme preview for that browser only. Sign-in and order management are not built yet.

## Pages

### Home

**Who uses it:** customers  
**Address:** `/`

The landing page. It introduces the bakery, shows the current theme artwork, and offers two paths: shop the menu, or open a custom order. A short promise row covers premium ingredients, bakes made fresh to order, and careful packing. Contact sits further down the same page.

![Home page](docs/screenshots/home.png)

### Make an order

**Who uses it:** customers  
**Address:** `/order`

The menu order form. The customer picks a category (royal iced cookies, various cookies, or brownies), a quantity, a flavour, and a size, then adds lines to a cart. Royal iced cookies can include a design note and an optional reference photo. They then enter their name and contact details, choose delivery or pickup, and pick a date and time.

The form keeps a draft in the browser, so a refresh does not wipe an unfinished order. Submitting sends the cart, customer details, fulfilment choice, and optional photo to the mail server. The page then shows the reference number.

![Order page](docs/screenshots/order.png)

### Contact

**Who uses it:** customers  
**Address:** `/#contact`

The contact block on the home page. It lists email (`bakeitup.orders@gmail.com`), WhatsApp, and the Alberton area, and it opens the same custom-order form as the home page button.

![Contact section](docs/screenshots/contact.png)

### Custom order

**Who uses it:** customers  
**Where:** a dialog opened from Home or Contact

A short form for orders that do not fit the menu: name, phone or email, and a message. Sending it creates a custom-order email with a `CUS-…` reference. The customer can also jump from this dialog to the full order page.

![Custom order dialog](docs/screenshots/custom-order.png)

### Privacy policy

**Who uses it:** customers  
**Address:** `/privacy`

Explains what the bakery collects on an order (name, email, phone, delivery address, and order details), why it is used, and that card details are not taken on this site.

![Privacy page](docs/screenshots/privacy.png)

### Terms and conditions

**Who uses it:** customers  
**Address:** `/terms`

Explains that a submitted form is a request, not a confirmed booking, and how pricing, payment, and delivery are agreed by email.

![Terms page](docs/screenshots/terms.png)

### Admin

**Who uses it:** the bakery  
**Address:** `/admin`

A staff page for previewing the Bakery or Christmas theme on this browser. The choice is stored in `localStorage` and does not change the theme for other visitors. The published default stays whatever `ACTIVE_THEME` is set to in `lib/theme/themes.ts`.

![Admin page](docs/screenshots/admin.png)

## Project layout

| Path | What it does |
| --- | --- |
| `app/(site)/` | Public pages: home, order, privacy, and terms |
| `app/admin/` | Theme preview page, without the shop header and footer |
| `components/` | Header, footer, home sections, order form, and theme picker |
| `lib/menu.ts` | Cookie and brownie menu, sizes, and rand prices |
| `lib/theme/themes.ts` | Bakery and Christmas themes, plus the published default |
| `lib/orders/` | Browser helpers that save the order draft and post to the mail server |
| `server/order-mail.mjs` | Validates orders and sends the bakery and customer emails |
| `server/validateOrder.mjs` | Checks names, items, addresses, dates, and reference photos |
| `server/emailTemplates.mjs` | HTML and plain-text order emails |
| `public/` | Logos, product photos, and theme artwork |
| `docs/screenshots/` | Page screenshots used in this README |

## Themes

Two themes are defined:

- **Bakery** — the current published default
- **Christmas** — festive copy, logo, and artwork, plus a snow effect

A visitor sees `ACTIVE_THEME` unless this browser has a preview saved from `/admin`. The preview is applied before paint from `localStorage`, then kept in sync on the page.

To publish a different theme, change `ACTIVE_THEME` in `lib/theme/themes.ts` and rebuild the site.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm run dev` starts the website and the order-email process together. Order email needs a `.env` or `.env.local` file:

```bash
RESEND_API_KEY=re_xxxxxxxxx
ORDER_FROM_EMAIL=Bake It Up <orders@bakeitup.org>
ORDER_ADMIN_EMAIL=bakeitup.orders@gmail.com
```

Without `RESEND_API_KEY`, the site still loads and the mail process will not send. `npm run mail` starts only the mail server. `npm run build` writes the static site to `out/`.

See `deploy.md` for how the live site and the mail process are set up.
