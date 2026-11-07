The website is still a static export. Order email is a separate Node process so the Resend API key never ships in the browser bundle.

## Website

```
npm run build
ssh root@156.155.250.142 "rm -rf /var/www/bakeitup/*"
scp -r .\out\* root@156.155.250.142:/var/www/bakeitup/
ssh root@156.155.250.142 "chmod -R a+rX /var/www/bakeitup"
```

## Order email

On the server, from a checkout that has `npm install` and a `.env` file:

```
RESEND_API_KEY=re_xxxxxxxxx
ORDER_FROM_EMAIL=Bake It Up <orders@bakeitup.org>
ORDER_ADMIN_EMAIL=bakeitup.orders@gmail.com
```

```
node server/order-mail.mjs
```

Keep that process running (systemd or another process manager). It listens on `127.0.0.1:8787`.

Nginx needs to forward `/api/orders` to it, and allow the reference image:

```
location /api/orders {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    client_max_body_size 8m;
}
```

`orders@bakeitup.org` has to be on the verified Resend domain. The pending `rsend` CNAME (`rsend-euw1.forge.rmta.net`) still needs to be added at the DNS host before Resend will mark the domain verified.
