# E-Commerce Microservices Platform

A fully functional microservices architecture for an E-commerce / Shopping platform built with **Node.js** and **Express**.  
Each service runs independently, owns its own in-memory data store, and exposes Swagger API documentation.


## Folder Structure

```
ecommerce-microservices/
├── api-gateway/
│   ├── package.json
│   └── index.js
├── product-service/
│   ├── package.json
│   ├── index.js              ← entry point (server setup & middleware)
│   ├── data.js               ← in-memory data store with sample products
│   ├── swagger.js            ← Swagger/OpenAPI configuration
│   └── routes/
│       ├── addProduct.js     ← POST   /products
│       ├── getProducts.js    ← GET    /products & /products/:id
│       ├── updateProduct.js  ← PUT    /products/:id
│       └── removeProduct.js  ← DELETE /products/:id
├── customer-service/
│   ├── package.json
│   ├── index.js
│   ├── data.js
│   ├── swagger.js
│   └── routes/
│       ├── registerCustomer.js  ← POST   /customers
│       ├── getCustomers.js      ← GET    /customers & /customers/:id
│       ├── updateCustomer.js    ← PUT    /customers/:id
│       └── removeCustomer.js    ← DELETE /customers/:id
├── order-service/
│   ├── package.json
│   ├── index.js
│   ├── data.js
│   ├── swagger.js
│   └── routes/
│       ├── placeOrder.js     ← POST   /orders
│       ├── getOrders.js      ← GET    /orders & /orders/:id
│       ├── updateOrder.js    ← PUT    /orders/:id
│       └── cancelOrder.js    ← DELETE /orders/:id
├── cart-service/
│   ├── package.json
│   ├── index.js
│   ├── data.js
│   ├── swagger.js
│   └── routes/
│       ├── addToCart.js        ← POST   /cart
│       ├── getCartItems.js    ← GET    /cart & /cart/:id
│       ├── updateCartItems.js ← PUT    /cart/:id
│       └── removeCart.js      ← DELETE /cart/:id
└── README.md
```

---

## Installation

### Prerequisites

- **Node.js** v16 or later
- **npm** (bundled with Node.js)

### Install all dependencies

Run the following commands from the project root (`ecommerce-microservices/`):

```bash
cd product-service  && npm install && cd ..
cd customer-service && npm install && cd ..
cd order-service    && npm install && cd ..
cd cart-service     && npm install && cd ..
cd api-gateway      && npm install && cd ..
```

Or as a one-liner (PowerShell):

```powershell
$services = @("product-service","customer-service","order-service","cart-service","api-gateway")
foreach ($s in $services) { Push-Location $s; npm install; Pop-Location }
```

---

## Running the Services

Start **each service in its own terminal** (order does not matter, but all 4 services must be running before the gateway can proxy to them):

| Terminal | Command                              |
| -------- | ------------------------------------ |
| 1        | `cd product-service  && npm start`   |
| 2        | `cd customer-service && npm start`   |
| 3        | `cd order-service    && npm start`   |
| 4        | `cd cart-service     && npm start`   |
| 5        | `cd api-gateway      && npm start`   |

After all are running you should see:

```
Product Service  running on http://localhost:3001
Customer Service running on http://localhost:3002
Order Service    running on http://localhost:3003
Cart Service     running on http://localhost:3004

🚀  API Gateway running on http://localhost:3000
```

---

## Swagger Documentation

Each microservice serves interactive Swagger UI docs at `/api-docs`:

| Service          | Swagger URL                          |
| ---------------- | ------------------------------------ |
| Product Service  | http://localhost:3001/api-docs       |
| Customer Service | http://localhost:3002/api-docs       |
| Order Service    | http://localhost:3003/api-docs       |
| Cart Service     | http://localhost:3004/api-docs       |

---

## API Endpoints

### Product Service

| Method   | Native URL (direct)            | Gateway URL                         | Description            |
| -------- | ------------------------------ | ----------------------------------- | ---------------------- |
| `GET`    | `http://localhost:3001/products`     | `http://localhost:3000/products`     | List all products      |
| `GET`    | `http://localhost:3001/products/:id` | `http://localhost:3000/products/:id` | Get product by ID      |
| `POST`   | `http://localhost:3001/products`     | `http://localhost:3000/products`     | Create a new product   |
| `PUT`    | `http://localhost:3001/products/:id` | `http://localhost:3000/products/:id` | Update a product       |
| `DELETE` | `http://localhost:3001/products/:id` | `http://localhost:3000/products/:id` | Delete a product       |

### Customer Service

| Method   | Native URL (direct)              | Gateway URL                           | Description             |
| -------- | -------------------------------- | ------------------------------------- | ----------------------- |
| `GET`    | `http://localhost:3002/customers`     | `http://localhost:3000/customers`     | List all customers      |
| `GET`    | `http://localhost:3002/customers/:id` | `http://localhost:3000/customers/:id` | Get customer by ID      |
| `POST`   | `http://localhost:3002/customers`     | `http://localhost:3000/customers`     | Register a new customer |
| `PUT`    | `http://localhost:3002/customers/:id` | `http://localhost:3000/customers/:id` | Update a customer       |
| `DELETE` | `http://localhost:3002/customers/:id` | `http://localhost:3000/customers/:id` | Remove a customer       |

### Order Service

| Method   | Native URL (direct)           | Gateway URL                        | Description          |
| -------- | ----------------------------- | ---------------------------------- | -------------------- |
| `GET`    | `http://localhost:3003/orders`     | `http://localhost:3000/orders`     | List all orders      |
| `GET`    | `http://localhost:3003/orders/:id` | `http://localhost:3000/orders/:id` | Get order by ID      |
| `POST`   | `http://localhost:3003/orders`     | `http://localhost:3000/orders`     | Place a new order    |
| `PUT`    | `http://localhost:3003/orders/:id` | `http://localhost:3000/orders/:id` | Update an order      |
| `DELETE` | `http://localhost:3003/orders/:id` | `http://localhost:3000/orders/:id` | Cancel an order      |

### Cart Service

| Method   | Native URL (direct)         | Gateway URL                      | Description        |
| -------- | --------------------------- | -------------------------------- | ------------------ |
| `GET`    | `http://localhost:3004/cart`     | `http://localhost:3000/cart`     | List all carts     |
| `GET`    | `http://localhost:3004/cart/:id` | `http://localhost:3000/cart/:id` | Get cart by ID     |
| `POST`   | `http://localhost:3004/cart`     | `http://localhost:3000/cart`     | Add items to cart  |
| `PUT`    | `http://localhost:3004/cart/:id` | `http://localhost:3000/cart/:id` | Update cart items  |
| `DELETE` | `http://localhost:3004/cart/:id` | `http://localhost:3000/cart/:id` | Remove a cart      |

### API Gateway

| Method | URL                          | Description                                   |
| ------ | ---------------------------- | --------------------------------------------- |
| `GET`  | `http://localhost:3000/`     | Service directory — lists all available routes |

---

## Sample Data

Each microservice is preloaded with meaningful sample data so you can test immediately:

- **Products**: 5 products (headphones, tea, shoes, water bottle, keyboard)
- **Customers**: 5 customers (Alice, Bob, Carol, David, Eva)
- **Orders**: 4 orders (various statuses: pending, processing, shipped, delivered)
- **Carts**: 3 active shopping carts

---

## Testing with cURL

### Create a product via the Gateway

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB-C Hub","description":"7-in-1 adapter","price":34.99,"category":"Electronics","stock":200}'
```

### Get all customers via the Gateway

```bash
curl http://localhost:3000/customers
```

### Place an order via the Gateway

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"customerId":"c1","items":[{"productId":"p1","productName":"Wireless Bluetooth Headphones","quantity":2,"price":79.99}]}'
```

### Add items to a new cart via the Gateway

```bash
curl -X POST http://localhost:3000/cart \
  -H "Content-Type: application/json" \
  -d '{"customerId":"c2","items":[{"productId":"p3","productName":"Running Shoes","quantity":1,"price":129.99}]}'
```

---

## Why an API Gateway?

| Concern                  | Without Gateway                            | With Gateway                        |
| ------------------------ | ------------------------------------------ | ----------------------------------- |
| Client must know ports   | Yes (3001, 3002, 3003, 3004)               | No – only port 3000                 |
| CORS configuration       | Needed on every service                    | Single CORS config on the gateway   |
| Centralised logging      | Must add to each service                   | One place                           |
| Auth / Rate-limiting     | Duplicated logic                           | Applied once at the gateway         |
| Service URL changes      | Client code must update                    | Only the proxy table changes        |

---

## License

This project is for educational / assignment purposes.
