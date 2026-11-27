# Paradise Nursery

Paradise Nursery is a React and Redux Toolkit shopping app for houseplants. Users can browse plants by category, add them to a cart, change quantities, remove items, and see the running total.

## Features

- Landing page with the company name and a **Get Started** button
- About Us section with company details
- Product listing with three categories (Indoor Plants, Succulents, Flowering Plants), six plants each, showing a thumbnail, name, and price
- **Add to Cart** buttons that add the plant, disable after adding, and update the cart icon count
- Shopping Cart page with per-item totals, quantity controls, delete, overall total, a Checkout button (shows "Coming Soon"), and a Continue Shopping link
- Navbar with Home, Plants, and Cart links, shown on every page

## Tech Stack

- React 18
- Redux Toolkit and React Redux
- React Router
- Vite

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
src/
  App.jsx                 Routes and page layout
  App.css                 Styles, including the landing page background image
  main.jsx                App entry point
  store.js                Redux store
  redux/CartSlice.jsx     Cart slice (add, increase, decrease, remove, totals)
  data/plants.js          Plant categories and products
  components/
    Navbar.jsx            Navigation bar and cart icon
    AboutUs.jsx           Company details
    ProductList.jsx       Plant listing page
    CartItem.jsx          Cart item row and Shopping Cart page
```
