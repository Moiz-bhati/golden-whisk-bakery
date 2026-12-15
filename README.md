# The Golden Whisk (demo bakery website)
Run: `npm install`, then `npm run dev`. Production: `npm run build`.

## Deploy on Vercel
Push to GitHub, import the repo in Vercel (preset: Vite, output: dist), deploy. `vercel.json` makes direct routes work.

## Configure in src/data/site.js
WhatsApp number (placeholder now), phone, email, address, hours, social links, mapEmbed, portfolioUrl.
Photos: src/data/products.js (hero OG image: index.html). Check each loads and matches its product.
