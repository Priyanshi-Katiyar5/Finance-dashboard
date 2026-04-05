# 💸 Finance Dashboard UI

A modern, responsive finance dashboard built using React.js to help users track, analyze, and understand their financial activity in a clean and intuitive way.

---

## 🚀 Live Demo

🔗 [Add your deployed link here]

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

### 🧠 Insights Section

* Smart insights such as:

  * Highest spending category
  * Monthly comparison
  * Expense vs Income analysis

### 🌙 Dark Mode

* Fully implemented dark theme
* Carefully chosen colors for readability and aesthetics

### 💾 Data Persistence

* Transactions stored using **localStorage**
* Data remains even after page refresh

---

## 🛠️ Tech Stack

* **Frontend:** React.js (Functional Components)
* **Styling:** Plain CSS (Custom design system)
* **State Management:** React Hooks (useState / useContext)
* **Charts:** (Mention if you used any, e.g., Chart.js / Recharts)
* **Storage:** LocalStorage

---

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

---

## ⚙️ Setup Instructions

1. Clone the repository

```
git clone https://github.com/your-username/finance-dashboard.git
```

2. Navigate to project folder

```
cd finance-dashboard
```

3. Install dependencies

```
npm install
```

4. Start development server

```
npm start
```

5. Open in browser

```
http://localhost:3000
```

---

## 🎯 Design Approach

Instead of using a traditional dashboard layout, this project focuses on:

* **Non-generic UI structure** to stand out from common templates
* **Asymmetric layout** for better visual hierarchy
* **Card-based modular design**
* Thoughtful use of spacing, typography, and color

The aim was to create a UI that feels closer to a **real fintech product** rather than a typical student project.

---

## 🧠 State Management Approach

* Centralized state handled using React hooks
* Managed:

  * Transactions data
  * Filters & search
  * User role
* Ensured smooth UI updates and predictable behavior

---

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

---

## 🚀 Future Improvements

* Backend integration (Node.js / Firebase)
* Authentication system
* Export transactions (CSV/PDF)
* Advanced analytics
* Drag-and-drop dashboard customization

---

## 👨‍💻 Author

**Ishaan Kumar**
Frontend Developer

* 🔗 GitHub: https://github.com/Ishaan1606
* 🔗 LinkedIn: https://www.linkedin.com/in/ishaankumar1606

---

## ⭐ Final Note

This project is built with a focus on **clean UI, usability, and real-world frontend practices**.
It demonstrates how a simple idea can be transformed into a polished and recruiter-ready application.

If you like this project, feel free to ⭐ the repo!
