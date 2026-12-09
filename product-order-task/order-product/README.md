# Product and Order Management - Beginner Version

React + Node.js + Express + MongoDB

## How to run

1. Install Node.js (LTS): https://nodejs.org
2. Install MongoDB Community Server: https://www.mongodb.com/try/download/community
   (it runs on its own after installing)

Open 2 terminals.

Terminal 1 (backend):
```
cd backend
npm install
npm start
```
You should see "MongoDB connected" and "Server running on http://localhost:5000".

Terminal 2 (frontend):
```
cd frontend
npm install
npm run dev
```
Open the address it shows (http://localhost:5173) in your browser.

Settings are in backend/.env:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/simple_shop
```
Using MongoDB Atlas instead? Put your Atlas link in MONGO_URI.
(If you change PORT, also change the API address at the top of frontend/src/
- main.jsx               starts React
- App.jsx                one page with 4 boxes, talks to the backend
- components/ProductForm.jsx  box 1: add / edit a product
- components/OrderForm.jsx    box 2: place an order (shows the total while typing)
- components/ProductList.jsx  box 3: product list (with search, edit, delete)
- components/OrderList.jsx    box 4: order list (with status filter + action buttons)
- App.css                colours and layout

## How the rules are done (simple words)

PLACE ORDER (orderRoutes.js, POST):
1. check customer name, product id and quantity
2. find the product (if missing -> error)
3. if stock is 0 -> error. If quantity > stock -> error "Not enough stock" (stock stays the same)
4. stock = stock - quantity, save
5. save the order with amount = price x quantity, status "Pending"

CANCEL (orderRoutes.js, PATCH):
- if the order is already Cancelled -> error (so stock is NOT added again)
- if the order is Delivered -> error
- otherwise: stock = stock + quantity, then status = "Cancelled"

STATUS FLOW:
Pending -> Confirmed -> Delivered, and Pending or Confirmed -> Cancelled.
Any other word for status is rejected.

## Test the example
1. Add product: Wireless Mouse, price 500, quantity 10
2. Place order: Ravi, Wireless Mouse, quantity 3 -> stock becomes 7, amount is 1500
3. Click Cancel on the order -> stock becomes 10
4. Place order for quantity 12 -> message "Not enough stock. Only 10 available" -> stock stays 10
5. Try empty name, quantity 0 or -1 -> you get an error message

## Note
This version uses the simple way: find the product, check the stock, change it, save.
It is perfect for learning and for this assignment. (A big real shop with thousands of
customers ordering at the same second would need a safer method.)
