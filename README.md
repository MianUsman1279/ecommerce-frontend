# FashionHub - Clothing Ecommerce Frontend

A modern, responsive clothing ecommerce website built with React, Vite, and Bootstrap 5.

## Features

- 🛍️ **Product Catalog** - Browse and view clothing products
- 🛒 **Shopping Cart** - Add, remove, and update quantities
- 💳 **Checkout** - Complete order placement
- 👤 **User Authentication** - Login and Signup
- 📱 **Responsive Design** - Mobile-friendly interface
- 🎨 **Modern UI** - Beautiful design with Bootstrap 5

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Bootstrap 5** - CSS framework
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Toastify** - Notifications

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/      # Reusable components
│   ├── Navbar/
│   ├── Footer/
│   └── ProductCard/
├── pages/          # Page components
│   ├── Home/
│   ├── ProductDetail/
│   ├── Cart/
│   ├── Checkout/
│   ├── Login/
│   └── Signup/
└── utils/          # Utility functions
    └── cartUtils.js
```

## API Endpoints

The frontend expects the following API endpoints:

- `GET /api/products/` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/users/login` - User login
- `POST /api/users/register` - User registration
- `POST /api/orders/create` - Create order

Make sure your backend server is running on `http://localhost:3000`

## Features in Detail

### Shopping Cart
- Add products to cart
- Update quantities
- Remove items
- Persistent cart using localStorage

### Product Display
- Product listings with images
- Product detail pages
- Category filtering
- Search functionality (ready for implementation)

### User Experience
- Toast notifications
- Loading states
- Error handling
- Responsive navigation

## License

MIT
