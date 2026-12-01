# Cartsmart website (BIS 375, Phase III)

React + Vite site for Cartsmart: a landing page, a clickable app demo, and an account page.
All prices and aisles are demo data in `src/data.js`.

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

Pages:
- `#/` home page (what Cartsmart is, how it works, pricing, privacy, for stores)
- `#/app` clickable phone demo (search, item prices by store, shopping list, store comparison, in-store map, deals, upgrade, settings)
- `#/account` website account page (sign in, manage subscription, delete data)

## Host it on AWS Amplify

1. Push this folder to a GitHub repo.
2. In the AWS console, open Amplify > Create new app > GitHub, and pick the repo and branch.
3. Amplify reads `amplify.yml`, runs `npm run build`, and serves the `dist` folder.
4. Save and deploy. You get a public `amplifyapp.com` link.

## Change the demo data

Edit `src/data.js` to change stores, items, prices, aisles or deals.
