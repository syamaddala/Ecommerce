# ShopHub - E-Commerce Cart App

A complete mock e-commerce application built with Next.js 15, React, SQLite, and TailwindCSS.

## Features

- **Product Catalog** - Browse 8 mock products with images and descriptions
- **Shopping Cart** - Add/remove items, persistent storage with SQLite
- **Checkout** - Form validation and order processing
- **Order Receipt** - Confirmation modal with order details
- **Responsive Design** - Mobile and desktop optimized
- **Error Handling** - Graceful error states and loading indicators

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with better-sqlite3
- **Deployment**: Ready for Vercel

## Getting Started

### Installation

\`\`\`bash
# Clone or download the project
cd ecommerce-cart-app

# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── products/route.ts      # GET products
│   │   ├── cart/route.ts          # GET/POST cart items
│   │   ├── cart/[id]/route.ts     # DELETE cart item
│   │   └── checkout/route.ts      # POST checkout
│   ├── products/page.tsx          # Products listing page
│   ├── cart/page.tsx              # Shopping cart page
│   ├── checkout/page.tsx          # Checkout form page
│   ├── page.tsx                   # Home page
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
├── components/
│   ├── product-card.tsx           # Product card component
│   ├── cart-item.tsx              # Cart item component
│   └── receipt-modal.tsx          # Order receipt modal
├── lib/
│   └── db.ts                      # SQLite database setup
└── ecommerce.db                   # SQLite database (auto-created)
\`\`\`

## API Endpoints

### Products
- **GET** `/api/products` - Fetch all products

### Cart
- **GET** `/api/cart` - Fetch cart items and total
- **POST** `/api/cart` - Add item to cart
  - Body: `{ productId: number, qty: number }`
- **DELETE** `/api/cart/:id` - Remove item from cart

### Checkout
- **POST** `/api/checkout` - Process checkout
  - Body: `{ name: string, email: string, cartItems: array }`
  - Returns: Receipt with order ID, timestamp, and total

## Features Implemented

✅ Product listing with mock data
✅ Add to cart with quantity selection
✅ Cart management (view, update, remove)
✅ Checkout form with validation
✅ Order receipt modal
✅ Persistent SQLite database
✅ Responsive mobile/desktop layout
✅ Error handling and loading states
✅ Clean, modern UI with TailwindCSS

## Deployment

Deploy to Vercel with zero configuration:

\`\`\`bash
npm run build
vercel deploy
\`\`\`

The SQLite database will be created automatically on first run.

## Notes

- Products are seeded automatically on first run
- Cart data persists in SQLite database
- All prices are in USD
- Mock checkout doesn't process real payments
