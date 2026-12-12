# Goodfolk Marketplace frontend

React + Vite storefront connected to the existing Backend_sece API.

## Run locally

```sh
npm install
npm run dev
```

By default, API requests go to `https://backend-sece-xtt7.onrender.com`. To use another deployment, set `VITE_API_BASE_URL` in a local `.env` file before starting Vite.

Run `npm run lint` and `npm run build` to validate the frontend.

## Features

- Buyer and seller registration, login, JWT persistence, and logout
- Authenticated product browsing, client-side search, and product details
- Seller dashboard with create, edit, and delete product actions
- Admin product-management access, as permitted by the backend
- Persistent local shopping cart and profile view based on JWT claims
- Responsive storefront, seller pages, forms, loading states, and API error feedback

The backend enforces access control for protected APIs; frontend role checks only control navigation and presentation.

## Current backend limitations

The backend provides registration/login and product catalog operations only. It has no search, profile-update, order, or checkout endpoint. Search therefore filters the catalog loaded by the frontend, the cart is stored in this browser, and profile information is read from the login token. No order is submitted or payment taken.

The API requires authentication to list or fetch products. Admin accounts cannot be self-registered; use an existing admin account.
