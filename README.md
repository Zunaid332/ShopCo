# SHOP.CO

SHOP.CO is an online clothing store for shirts, t-shirts and polos, with prices in Bangladeshi Taka (৳).
It is built from a Figma e-commerce template and turns that design into a working shop with a cart,
checkout, user accounts and an admin panel.

**Live demo:** https://shopco-shop1.vercel.app

## Purpose

I built this project during the Aspire Internship Program at NexGenix. The goal was to learn React
by taking a Figma design and turning it into a real, working shop: pages, routing, shared state,
a database and a responsive layout.

## Tech stack

- React (with Vite)
- React Router
- Context API for the logged-in user, the cart and the product list
- Plain CSS with media queries (one CSS file per component or page)
- Firebase Authentication
- Cloud Firestore

## Features

- **Shop page** with filters (type, price, colour, size, dress style), sorting and search
- **Product page** where you choose colour, size and quantity; the photos change with the colour
- **Cart** with a discount, a delivery fee and promo codes
- **Checkout** with Cash on Delivery, as a guest or while logged in
- **Sign up, log in and My Account**, where customers see their orders
- **Admin panel** with a live dashboard (orders, pending, delivered, revenue, products), an orders list with
  status filter and search (Pending → Processing → Delivered / Cancelled), and product management
  (add, edit, delete, stock, discount, pictures by link or upload)
- **Fully responsive** for phone, tablet and desktop

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/shop` | All products, with filters, sorting and search |
| `/product/:id` | Product details |
| `/cart` | Cart |
| `/checkout` | Checkout (Cash on Delivery) |
| `/login` | Log in |
| `/signup` | Sign up |
| `/account` | My Account and order history (logged-in users) |
| `/admin` | Admin panel (admin users only) |

There are also footer pages under `/info/:page`, for example `/info/about`.

## Project structure

```
ShopCo/
├── public/              favicon and redirect file
├── src/
│   ├── assets/          fonts, icons and images
│   ├── components/      shared parts: Header, Footer, ProductCard, ...
│   ├── context/         AuthContext, CartContext, ProductsContext
│   ├── data/            built-in products, reviews, districts, info page text
│   ├── hooks/           small reusable hooks
│   ├── lib/             Firestore helpers for orders, products and images
│   ├── pages/           one file per page (admin/, product/, shop/ for bigger pages)
│   ├── styles/          global styles, fonts and colours
│   ├── App.jsx          routes
│   ├── firebase.js      Firebase connection
│   └── main.jsx         entry point
├── firestore.rules      database security rules
├── vercel.json          sends every URL to index.html on Vercel
├── .env.example         template for your Firebase settings
└── package.json
```

## Getting started

You need Node.js 20.19 or newer.

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/Zunaid332/ShopCo.git
   cd ShopCo
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in the values from your Firebase project
   (**Firebase console → Project settings → Your apps → Web app**):

   ```bash
   cp .env.example .env
   ```

3. Start the development server and open http://localhost:5173:

   ```bash
   npm run dev
   ```

4. Build for production (the output goes to `dist/`):

   ```bash
   npm run build
   ```

### Firebase setup

In the Firebase console:

1. Under **Authentication**, turn on the **Email/Password** sign-in method.
2. Under **Firestore Database**, create a database.
3. Open **Firestore Database → Rules**, paste in the contents of `firestore.rules` and click **Publish**.
   The rules let only admins change products and orders, and let customers read only their own orders.

The app uses three collections: `users`, `products` and `orders`.

### Making an admin

1. Sign up on the site.
2. In the Firebase console, open **Firestore Database → users** and find your user document.
3. Change the `role` field from `customer` to `admin`.
4. Log out and log in again. The account menu now shows **Admin Panel**.

Until the `products` collection has data, the shop shows the built-in products from `src/data/products.js`.
In the admin panel, open **Products** and click **Import products** once to copy them into Firestore.
Products that are already in Firestore are skipped, so pressing it twice does not create duplicates.

The shop's phone number and email for the Customer Support page go in `SUPPORT` at the top of
`src/data/infoPages.js`. Empty values are not shown.

## Known limitations

- Cash on Delivery is the only payment method.
- Order totals (discount, delivery fee, promo codes) are calculated in the browser, not on a server.
- Stock is set by the admin and is not reduced automatically when an order is placed. A product with stock 0 shows "Out of Stock".
- The product reviews are sample data.

## Author

**Zunaid Zihan**, Front-end Developer Intern, NexGenix
