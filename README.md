# ShopEase – Online Shopping Web App

ShopEase is a responsive online store front-end built with **React** and **Vite**. Shoppers can browse a product catalogue, open a product to see its details, and build a cart: adding items, changing quantities and removing what they no longer want.


---

## About the Project

ShopEase recreates the core experience of an e-commerce site on the client side. It was built to practise:

- Splitting a UI into small, reusable React components
- Managing app state (the cart) with React hooks
- Passing data between components with props
- Writing responsive layouts with plain CSS
- Using Vite for fast development and production builds

---

## Features

| Feature | Description | Status |
|---------|-------------|--------|
| Product catalogue | Shows every product as a card with its image, name and price | Planned |
| Product detail view | Opens a single product with a full description | Planned |
| Add to cart | Puts the chosen product into the shopping cart | Planned |
| Quantity controls | + / − buttons to change how many of an item you want | Planned |
| Remove from cart | Deletes an item from the cart | Planned |
| Cart total | Works out the total price automatically | Planned |
| Responsive layout | Adapts to mobile, tablet and desktop screens | Planned |

*(Change "Planned" to "Done" as each feature is finished.)*

---

## Built With

- **React** – component-based user interface
- **Vite** – dev server with hot reload, and production bundler
- **JavaScript (ES6+)** – application logic
- **HTML5 & CSS3** – page structure, styling and media queries
- **ESLint** – keeps the code clean and consistent
- **Node.js & npm** – runtime and package management
- **Git & GitHub** – version control and hosting

---

## Project Structure

```
shopease/
├── public/                 # Static files served as-is
├── src/
│   ├── assets/             # Images and icons
│   ├── components/         # Reusable UI pieces
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── CartItem.jsx
│   ├── pages/              # Full screens
│   │   ├── Home.jsx
│   │   ├── ProductPage.jsx
│   │   └── CartPage.jsx
│   ├── data/
│   │   └── products.js     # Sample product list
│   ├── App.jsx             # Root component
│   ├── App.css             # App styles
│   ├── index.css           # Global styles
│   └── main.jsx            # Entry point
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── README.md
```

> The `components`, `pages` and `data` folders show the planned layout. Update this tree as the project grows.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) version 20.19 or newer (npm comes with it)
- [Git](https://git-scm.com/)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/shopease.git
   ```
2. **Go into the project folder**
   ```bash
   cd shopease
   ```
3. **Install the packages**
   ```bash
   npm install
   ```
4. **Start the development server**
   ```bash
   npm run dev
   ```
5. **Open the app.** Visit **http://localhost:5173** in your web browser.
   Keep the terminal running while you use the app.

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimised production build in `dist/` |
| `npm run preview` | Serves the production build locally to test it |
| `npm run lint` | Checks the code with ESLint |

---

## Screenshots

Screenshots will be added once the main pages are complete.

| Home | Product | Cart |
|------|---------|------|
| `screenshots/home.png` | `screenshots/product.png` | `screenshots/cart.png` |

---

## Future Enhancements

- Search bar and category filters
- Wishlist
- Sign up and login
- Checkout page with payment integration
- Order history and tracking
- Dark mode

---

## Author

**<Your Name>**
- GitHub: [<your-username>](<https://github.com/Mythilikalidhasan>)
- LinkedIn: [<Your Name>](<www.linkedin.com/in/mythili-k-392843378>)

---

## License

This project was created for learning and portfolio purposes. You are free to use it as a reference.