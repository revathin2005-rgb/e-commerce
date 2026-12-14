# ShopEase – E-Commerce Storefront

A responsive e-commerce storefront built using React. ShopEase allows users to browse products, search and filter items, view product details, and manage a shopping cart.

## Live Demo

https://e-commerce-mu-lac-57.vercel.app

## Features

- Fetches product data from the Fake Store API.
- Displays products with images, names, prices, and ratings.
- Search products by title.
- Filter products by category.
- Sort products by price.
- View individual product details.
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- Displays cart item count in the navigation bar.
- Calculates subtotal and grand total.
- Saves cart data using LocalStorage.
- Responsive design for desktop and mobile screens.
- Includes loading and error states.
- Includes Home, Product Details, Cart, and 404 routes.
## Screenshots

### Desktop View
![Desktop Screenshot](screenshots/desktop.png)

### Mobile View
![Mobile Screenshot](screenshots/mobile.png)

## Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- React Hooks (useState, useEffect, useContext)
- Context API
- Fake Store API
- LocalStorage
- Vite

## API

Product data is fetched from:

https://fakestoreapi.com/products

Categories:

https://fakestoreapi.com/products/categories

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/revathin2005-rgb/e-commerce.git
```

### 2. Open the project folder

```bash
cd e-commerce
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal.

### 5. Build for production

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
│   ├── Cart.jsx
│   └── ProductDetails.jsx
├── CartContext/
│   └── CartContext.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Deployment

Deployed using Vercel.

Live Website: https://e-commerce-mu-lac-57.vercel.app

## AI Assistance

AI tools were used for learning support, debugging guidance, and improving the project during development. The application was implemented and tested as part of the individual milestone project.

## Author

Revathi N

GitHub: https://github.com/revathin2005-rgb