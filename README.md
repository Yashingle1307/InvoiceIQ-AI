# 🧾 InvoiceIQ AI

### AI-Powered Invoice Generator & Finance Assistant (MERN + Gemini AI)

**Invoice AI** is a full-stack web application that helps freelancers and small businesses automate invoice generation and financial workflows.

The system converts plain text (emails, notes, or messages) into structured invoices, generates AI-powered payment reminders, and provides revenue insights through an intuitive dashboard.

This project demonstrates how modern **AI APIs can be integrated into a full-stack MERN application**.

---

###  Dashboard Overview
![Dashboard](./screenshots/dashboard.png)


###  AI-Generated Invoice
![AI Invoice](./screenshots/ai-generated.png)

###  AI Payment Reminder Email
![Payment Reminder](./screenshots/reminder.png)

###  Profile Settings
![Profile Settings](./screenshots/profile.png)

# 🚀 Features

### 🔐 Authentication

* Secure user signup and login
* JWT-based authentication
* Password hashing with bcrypt

### 🧾 Invoice Management

* Create, edit, delete invoices
* Track paid and unpaid invoices
* Export invoices as PDF

### 🧠 AI-Powered Tools

* **AI Invoice Generator:** Convert text → structured invoice
* **AI Payment Reminder:** Generate reminder emails automatically
* **AI Insights:** Dashboard showing revenue statistics

### 📱 Modern UI

* Responsive interface built with React
* Styled with Tailwind CSS
* Clean dashboard experience

---

# 🛠 Tech Stack

| Layer            | Technology                 |
| ---------------- | -------------------------- |
| Frontend         | React (Vite) + TailwindCSS |
| Backend          | Node.js + Express          |
| Database         | MongoDB                    |
| AI Integration   | Google Gemini API          |
| Authentication   | JWT + bcrypt               |
| Testing          | Jest                       |
| Containerization | Docker                     |
| CI/CD            | GitHub Actions             |

---

# 🏗 Project Architecture

The application follows a typical **MERN architecture**:

Frontend (React) communicates with the **Node.js/Express API**, which processes requests, interacts with **MongoDB**, and calls the **Google Gemini AI API** for AI-powered features.

---

# 📂 Project Structure

```
InvoiceIQ AI
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   └── tests
│
├── frontend
│   ├── components
│   ├── pages
│   ├── context
│   └── utils
│
├── docker-compose.yml
└── README.md
```

---

# ⚙️ Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/SyedHaris2/InvoiceIQ-AI.git
cd InvoiceIQ AI
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
PORT=8000
```

Run backend:

```bash
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit:

```
http://localhost:5173
```

---

# 🐳 Docker Setup

Run the entire stack using Docker:

```bash
docker-compose up --build
```

Services:

* Frontend → [http://localhost:5173](http://localhost:5173)
* Backend → [http://localhost:8000](http://localhost:8000)

---

# 🧪 Testing

Run backend tests:

```bash
cd backend
npm run test
```

---

# 📈 Future Improvements

* Email integration for sending invoices
* Payment gateway integration (Stripe)
* Multi-tenant SaaS architecture
* Advanced financial analytics

---

# 💡 Acknowledgement

This project was **inspired by the InvoiceIQ AI project** and further modified and improved as a learning and portfolio project.

---

# 👨‍💻 Author

**Syed Haris**

Cloud / DevOps Engineer & Full-Stack Developer

GitHub: [https://github.com/SyedHaris2](https://github.com/SyedHaris2)

---

# 📄 License

This project is open-source under the MIT License.


