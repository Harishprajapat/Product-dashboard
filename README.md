# Product Inventory Dashboard

A full-stack product inventory dashboard built using ReactJS and Google Apps Script.

The application fetches live product data from the DummyJSON Products API through a custom Google Apps Script backend, processes the data, and displays it in a searchable and sortable dashboard UI.

---

# Live Demo

Frontend (Vercel):  
https://product-dashboard-sigma-lilac.vercel.app/

Backend API (Google Apps Script):  
https://script.google.com/macros/s/AKfycbzW2RBGWrQumCgEFKqMqAafpaMWAB7G1umFCtDOx88BE0Oy7l6YW92a8OSwFAVyO8EoQg/exec

---

# Features

## Backend (Google Apps Script)

- Fetches live products data from DummyJSON API
- Transforms raw API response
- Calculates discounted product prices
- Generates stock status dynamically
- Returns summary metrics
- Validates accessToken for lightweight security
- Returns structured JSON response for frontend consumption

## Frontend (ReactJS)

- Responsive dashboard UI
- Summary cards
- Search functionality
- Sorting functionality
- Loading state handling
- Error state handling
- Empty state handling
- Displays raw and computed product values
- Consumes Google Apps Script API securely

---

# Tech Stack

## Frontend
- ReactJS
- Vite
- Tailwind CSS

## Backend
- Google Apps Script

## API Source
- DummyJSON Products API

---

# Project Structure

```bash
src
│
├── pages
│   └── Dashboard.jsx
│
├── services
│   └── app.js
│
├── App.jsx
└── main.jsx
```

---

# How the Application Works

## Layer 1 — Google Apps Script Backend

The backend works as an API layer between the frontend and DummyJSON API.

Flow:

React Frontend  
↓  
Google Apps Script API  
↓  
DummyJSON Products API

The backend:
- fetches product data
- transforms the response
- calculates business fields
- validates accessToken
- sends structured JSON response

### Computed Fields

- discountedPrice
- status

### Status Logic

- Quantity > 10 → In Stock
- Quantity between 1 and 10 → Low Stock
- Quantity = 0 → Out Of Stock

---

## Layer 2 — ReactJS Frontend

The React frontend consumes the Apps Script endpoint and displays the data in a dashboard interface.

Features:
- Summary cards
- Search products
- Sort products
- Responsive table
- Loading state
- Error state
- Empty state

---

# API Security

A lightweight token validation system is implemented.

Each request must include:

```json
{
  "accessToken": "MAGIPROP123"
}
```

Unauthorized requests return a structured error response.

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Run Development Server

```bash
npm run dev
```

---

## 4. Build Production Version

```bash
npm run build
```

---

# Deployment

## Frontend
Deployed using Vercel.

## Backend
Deployed using Google Apps Script Web App Deployment.

---

# Assumptions Made

- Product quantity is generated manually because DummyJSON does not provide inventory quantity.
- Lightweight token validation is used instead of full authentication to keep the solution simple and practical.

---

# Future Improvements

- Pagination
- Product filtering by status
- Charts and analytics
- Dark mode
- Export to CSV

---

# Author

Harish Prajapat
