

# 🍕 Pizzeria — The Modern Pizza Ordering Experience

> **“From oven to your screen — smooth, fast, and irresistibly delicious.”**
> A visually rich pizza ordering app built with **React, Vite, Redux Toolkit, and Tailwind CSS**, blending real-time animations, API integration, and a delightful user journey.

---

## 🎥 Live Preview
<p align="center"> <img src="public/pizzeria.gif" alt="Pizzeria App Demo" width="700" style="border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.3);" /> </p>
---

## 🚀 Live Demo

🔗 **[Live Preview ](https://github.com/eslamsamy2002/pizzeria)**

---
🎥 Live Preview
<p align="center"> <img src="https://github.com/eslamsamy2002/pizzeria/assets/your-gif-file.gif" alt="Pizzeria App Demo" width="700" style="border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.3);" /> </p>
---

## 🧠 Overview

Pizzeria is a **fully interactive pizza ordering platform** that combines performance, clean design, and animations for an engaging user experience.
Users can browse a live menu, customize their orders, view their cart, and confirm purchases — all while enjoying smooth motion and cheerful visuals.

---

## 🖥️ Tech Stack

| Technology                 | Description                                    |
| -------------------------- | ---------------------------------------------- |
| ⚛️ **React + Vite**        | Super-fast frontend framework and bundler      |
| 🧭 **React Router v6.22+** | Modern routing with loaders and actions        |
| 🧩 **Redux Toolkit**       | Centralized state for user and cart            |
| 🎨 **Tailwind CSS**        | Responsive, modern UI styling                  |
| 🎞 **Lottie Animations**   | Engaging chef and pizza delivery animations    |
| 🌍 **BigDataCloud API**    | Reverse geolocation for auto-filling addresses |
| 🍕 **Fast Pizza API**      | Fetch, create, and update pizza orders         |

---

## ✨ Features at a Glance

### 🏠 Home Page

* Animated **chef and pizza carousel** 🍕
* Personalized greeting with saved username
* “Continue Ordering” triggers a **delivery Lottie animation**

### 📋 Menu Page

* Real-time pizza menu from API
* Add/remove pizzas to your cart with instant feedback
* Overlay animation when a pizza is added

### 🛒 Cart System

* Update quantities or clear cart instantly
* Dynamic “Cart Opened” animation overlay
* Total updates in real time

### 🧾 Order Form

* Full validation (name, phone, and address)
* Auto-detect address using browser **geolocation** 🌍
* Optional **priority order** with cost adjustment
* Animated confirmation once submitted

---

## 🧱 Project Structure

```
src/
│   App.jsx              # Main app entry with routing setup
│   main.jsx             # React root & Redux provider
│   store.js             # Redux store configuration
│   index.css            # Global Tailwind styles
│
├── features/            # 🍕 Core app logic grouped by feature
│   ├── cart/            # 🛒 Shopping cart system
│   │   ├── Cart.jsx
│   │   ├── CartItem.jsx
│   │   ├── CartOverview.jsx
│   │   ├── EmptyCart.jsx
│   │   ├── UpdateItem.jsx
│   │   └── cartSlice.js
│   │
│   ├── menu/            # 📋 Pizza menu & items
│   │   ├── Menu.jsx
│   │   └── MenuItem.jsx
│   │
│   ├── order/           # 🧾 Order creation & management
│   │   ├── CreateOrder.jsx
│   │   ├── Order.jsx
│   │   ├── OrderItem.jsx
│   │   ├── SearchOrder.jsx
│   │   └── UpdateOrder.jsx
│   │
│   └── user/            # 👤 User state & username logic
│       ├── CreateUser.jsx
│       ├── UserName.jsx
│       └── userSlice.js
│
├── services/            # 🌐 API calls and integrations
│   ├── apiGeocoding.js  # Get user address via coordinates
│   └── apiRestaurant.js # Fetch menu & manage orders
│
├── ui/                  # 🎨 Reusable UI components
│   ├── AppLayout.jsx
│   ├── Button.jsx
│   ├── DeleteButton.jsx
│   ├── Error.jsx
│   ├── Header.jsx
│   ├── Home.jsx
│   ├── LinkButton.jsx
│   ├── Loading.jsx
│   └── Testimonial.jsx
│
└── utils/
    └── helpers.js       # Utility functions (formatting, etc.)

```

---

## ⚙️ Installation & Setup

```bash
# 1️⃣ Clone the repository
git clone https://github.com/eslamsamy2002/pizzeria.git

# 2️⃣ Navigate into the project
cd pizzeria

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start the development server
npm run dev
```

> App runs on: [http://localhost:5173](http://localhost:5173)

---

## 🏗️ Production Build

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 🌐 API References

### 🍕 Fast Pizza API

```js
const API_URL = 'https://react-fast-pizza-api.jonas.io/api';
```

| Method  | Endpoint     | Description           |
| ------- | ------------ | --------------------- |
| `GET`   | `/menu`      | Fetch pizza list      |
| `GET`   | `/order/:id` | Get existing order    |
| `POST`  | `/order`     | Create new order      |
| `PATCH` | `/order/:id` | Update existing order |

###  BigDataCloud API

Used for **reverse geolocation** (latitude → human-readable address).

```js
https://api.bigdatacloud.net/data/reverse-geocode-client
```

---

## 👨‍💻 Developer

**Eslam Samy**
💻 Software Engineer | ⚡ React Developer 


[![LinkedIn](https://img.shields.io/badge/LinkedIn-Eslam_Samy-0077B5?logo=linkedin)](https://www.linkedin.com/in/eslam-samy-mohamed/)

---




