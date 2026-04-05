# 💸 Finance Dashboard UI

A modern, responsive finance dashboard built using React.js to help users track, analyze, and understand their financial activity in a clean and intuitive way.

---

## 📌 Overview

This project is a frontend-focused implementation of a finance dashboard that allows users to:

* Monitor overall financial summary
* Track income and expenses
* Analyze spending patterns
* View smart financial insights

The goal of this project was to focus on **UI/UX design, state management, and component architecture** rather than backend complexity.

---

## ✨ Features

### 📊 Dashboard Overview

* Combined **Financial Overview Panel** (Balance, Income, Expenses)
* Interactive **balance trend chart**
* **Spending breakdown visualization**

### 💳 Transactions Management

* View all transactions with:

  * Date
  * Amount
  * Category
  * Type (Income/Expense)
* Features:

  * 🔍 Search transactions
  * 🎯 Filter by category/type
  * ↕️ Sort by amount/date
* Modern UI with hover effects and improved readability

### 🔐 Role-Based UI (Frontend Simulation)

* Toggle between:

  * **Viewer** → Read-only access
  * **Admin** → Can add & delete transactions
* Demonstrates conditional rendering and UI control based on roles

## 📂 Folder Structure

```
src/
│── components/
│   ├── Dashboard/
│   ├── Transactions/
│   ├── Insights/
│   ├── RoleToggle/
│
│── context/
│   └── AppContext.js
│
│── data/
│   └── mockData.js
│
│── styles/
│   └── global.css
│
│── App.js
│── index.js
```
## 📱 Responsiveness

* Fully responsive design
* Optimized for:

  * Mobile 📱
  * Tablet 💻
  * Desktop 🖥️

---

## ⚡ Challenges Faced

* Avoiding generic dashboard UI patterns
* Maintaining clean state while handling filters + roles
* Designing a responsive layout without using UI libraries

