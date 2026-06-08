# 💸 Smart Expense Tracker

A responsive, full-featured Expense Tracker web application built with HTML, CSS, and Vanilla JavaScript (ES6 Modules). Manage your income and expenses with real-time analytics, pagination, filters, and REST API integration via MockAPI.

---

## 🚀 Features

- **Add / Edit / Delete Expenses** — Full CRUD operations with a single form and inline edit support
- **Income vs Expense Tracking** — Categorize entries as Income or Expense; income rows are visually highlighted
- **Balance Validation** — Prevents adding an expense if it exceeds the available balance
- **Category Analytics** — Tracks spending by Food, Travel, and Shopping; highlights the highest spending category
- **Search & Filter** — Filter by title, category, and date with one-click clear buttons
- **Pagination** — Configurable items-per-page (3 / 5 / 10 / 20) with dynamic page controls
- **REST API Integration** — Data is persisted via MockAPI (POST, GET, PUT, DELETE)
- **Custom Toast Notifications** — Animated success/error toasts replace default browser alerts
- **Custom Confirm & Alert Modals** — Styled modal dialogs using Promises for async user confirmation
- **Loader Overlay** — Blur backdrop loader shown during every API call
- **Responsive Design** — Fully mobile-friendly with adaptive layouts for all screen sizes

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Structure & Markup |
| CSS3 | Styling & Responsive Layout |
| JavaScript ES6 Modules | Logic, DOM, API calls |
| Bootstrap 5 | Grid & UI Components |
| Bootstrap Icons | Iconography |
| Google Fonts (Inter) | Typography |
| MockAPI | REST API backend (CRUD) |
| Day.js | Date formatting |

---

## 📁 Project Structure

```
Task3_Smart_Expenses_Tracker/
├── index.html       # Main HTML file
├── index.css        # Stylesheet
├── main.js          # App entry point & event handling
├── api.js           # API calls (GET, POST, PUT, DELETE)
├── ui.js            # DOM rendering, modals, toasts, analytics
├── utils.js         # Pagination logic & helpers
└── storage.js       # localStorage utility (fallback)
```

---

## ⚙️ How It Works

1. On load, expenses are fetched from MockAPI and rendered with pagination
2. Fill in the form (Title, Amount, Type, Category, Date) and click **Add Expense**
3. Click ✏️ to edit an existing entry — form pre-fills; click **Save** to update
4. Click 🗑️ to delete — a confirm modal appears before deletion
5. Use Search, Category filter, or Date filter to narrow down the list
6. The Analytics section shows live balance, total income, total expenses, and category-wise breakdown

---

## 📱 Responsive Behavior

| Screen | Behavior |
|---|---|
| Desktop | Side-by-side form grid, full analytics layout |
| Mobile (<480px) | Stacked form, column filters, compact table, grid analytics |

---

## 🔧 Setup & Run

No build tools required. Uses ES6 modules so must be served via a local server.

```bash
git clone https://github.com/your-username/smart-expense-tracker.git
cd smart-expense-tracker/Task3_Smart_Expenses_Tracker

# Open with Live Server (VS Code) or:
npx serve .
```

---

## 🎨 Color Palette

| Role | Color |
|---|---|
| Primary Accent | `#965DFF` |
| Dark Background | `#1a283a` |
| Success / Income | `#0da05c` |
| Danger / Delete | `#dc3545` |
| Toast Success | `#16ad4d` |

---

## 🙋‍♂️ Author

**Arun Prasath**  
Software Developer

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
