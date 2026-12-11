# Ecommerce Website

## 1. Project Overview

Ecommerce is a frontend-based Online Shopping Website developed using React.js. It provides users with a platform to explore products by category, search products, manage shopping cart, place orders, and view cart details.

The main objective of this project is to develop an online shopping application with a user-friendly interface while implementing React concepts such as components, hooks, state management, routing, and localStorage.

## 2. Technologies Used

React.js
JavaScript (ES6+)
HTML5
CSS3
React Router DOM
Browser localStorage
Vite
DummyJSON API

## 3. Features

### 3.1 Home Page

Ecommerce branding and navigation bar.
Hero section with image.
Shop Now option.
Product categories.
Womens Fashion, Mens Fashion, Watches, Mobiles categories.
Category images with navigation to category pages.

### 3.2 Womens Fashion Page

Display womens products with images and prices.
Search products by name.
View products like sarees, dresses and tops.
Add products to cart.

### 3.3 Mens Fashion Page

Display mens products with images and prices.
Search products by name.
View products like shirts, t-shirts and pants.
Add products to cart.

### 3.4 Watches Page

Display watch products with images and prices.
Search products by name.
View different types of watches.
Add products to cart.

### 3.5 Mobiles Page

Display mobile products with images and prices.
Search products by name.
View different mobiles.
Add products to cart.

### 3.6 Shopping Cart

Display selected products.
Remove products from cart.
Calculate total price.
Proceed to checkout.
Cart count in navbar.

### 3.7 Checkout

Place an order.
Order saved in LocalStorage.
Cart becomes empty after checkout.
If checkout is not clicked, cart remains same.

### 3.8 Search Functionality

Search products by name in every category page.
Display only matching products.
Helps user to find products easily.

### 3.9 Navbar

Display Home link and category links.
Display Cart icon with cart count.
When product is added, cart count increases.
When product is removed, cart count decreases.

## 4. React Concepts Implemented

Functional Components.
JSX.
Props.
useState Hook.
useEffect Hook.
useMemo Hook.
React Router DOM.
useNavigate Hook.
Conditional Rendering.
List Rendering using map().
Event Handling.
Array Methods such as map(), filter(), and reduce().
Form Handling.
Browser localStorage.
Component-Based Architecture.
API Fetching using fetch().

## 5. Project Structure
ecommerce/
    src/
        assets/
        App.jsx
        App.css
        main.jsx
        index.css
        Womensfanshion.jsx
        mensfanshion.jsx
        Watches.jsx
        mobiles.jsx
        Addtocart.jsx
        AddtoCart.css
        Womens.css
    public/
    index.html
    package.json
    vite.config.js
    README.md
## 6. Installation and Setup

Step 1: Clone the Repository
git clone https://github.com/deepu1234567891011/e-commerce.git
Step 2: Navigate to the Project Folder
cd e-commerce
Step 3: Install Dependencies
npm install
Step 4: Start the Development Server
npm run dev
Step 5: Open in Browser
http://localhost:5173/
## 7. How LocalStorage Works In This Project

This project uses browser localStorage to save cart data.

First step is Load Cart. When the website is opened, old cart is taken from LocalStorage. If cart is already saved, it is shown again. If no cart is saved, empty cart is shown.

Second step is Save Cart. Whenever cart changes, new cart is saved in LocalStorage. When user adds a product, cart is saved. When user removes a product, cart is saved again. Because of this, after refresh also cart remains same.

First time page load is skipped while saving. This is done to protect the old cart. If we save empty cart on first load, old saved cart will be deleted. So first render is skipped.

Third step is Checkout. When checkout button is clicked, the order is saved in orders list in LocalStorage and cart is made empty. After checkout, cart becomes empty. If checkout is not clicked, cart remains as it is even after refresh.

In short, if you click checkout, cart will be cleared. If you do not click checkout, cart will remain.

## 8. Data Storage

The application uses browser localStorage to store demo application data.

Cart products.
Orders details.
Current order total.

## 9. Live Demo

Live Link : 
(https://e-commerce-deepu-970d.vercel.app/)
For Vercel deployment, push the code to GitHub, login to Vercel with GitHub, import the repository and click Deploy. After deployment, copy the live link and paste it here.

## 10. Author

Project Name: Ecommerce Website

Domain: Ecommerce

Technology: React.js

Project Type: Frontend Web Application

---

Paste this in your e-commerce repo README file Deepu.
