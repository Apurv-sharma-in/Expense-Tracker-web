# 💰 Full-Stack Expense Tracker Web Application

<p align="left">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white" alt="Sequelize" />
  <img src="https://img.shields.io/badge/AWS_EC2_%7C_RDS_%7C_S3-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS" />
  <img src="https://img.shields.io/badge/Gemini_AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini AI" />
</p>

A full-stack **Expense Tracker** built using the **MVC + Services** architecture. It supports secure user authentication, ACID-compliant expense tracking, **Cashfree** premium memberships, **Google Gemini AI** auto-categorization, **AWS S3** cloud report downloads, **Brevo** password recovery, and cloud deployment on **AWS EC2 + RDS**.

---

## ✨ Key Features

- **🔐 Authentication & Security:** User signup/login with **Bcrypt** password hashing and stateless **JWT** authorization middleware (`middleware/auth.js`).
- **⚡ ACID-Compliant Expense Management:** Add, view, edit, and delete expenses with **Sequelize transactions** (`sequelize.transaction()`) to maintain data consistency between individual expense rows and user total expense balances.
- **🤖 AI-Powered Auto-Categorization:** Integrates **Google Gemini AI API** to automatically predict expense categories from user descriptions.
- **💳 Premium Membership (Cashfree Gateway):** End-to-end **Cashfree Payment Gateway** order creation and server-side payment verification to unlock premium features.
- **🏆 Premium Leaderboard & Pagination:** Optimized SQL `GROUP BY` leaderboard ranking users by total spending, paired with dynamic **server-side pagination** (`limit` & `offset`) and customizable rows-per-page.
- **☁️ AWS S3 Cloud Reports & Download History:** Generates downloadable expense reports stored in **AWS S3** (via IAM credentials) and tracks each user's download history in MySQL.
- **📧 Forgot Password Workflow:** Generates one-time **UUID** reset links delivered via **Brevo transactional email API** to securely update user passwords.
- **📊 Production Logging & Schema Migrations:** Structured HTTP request/error logging with **Morgan** (`access.log`) and version-controlled database schemas via **Sequelize CLI migrations**.

---

## 🏗️ Project Structure (MVC + Services)

```text
Expense-Tracker-web/
├── controllers/       # Request handling & business logic (user, expense, order, passwordForget)
├── models/            # Sequelize ORM schemas (User, Expense, Order, ForgotPasswordRequest, DownloadedFile)
├── routes/            # Express API route definitions & JWT middleware mapping
├── middleware/        # JWT authentication & authorization guards
├── services/          # External integrations (AWS S3, Cashfree, Gemini AI, Brevo Email)
├── migrations/        # Sequelize CLI database migration scripts
├── utils/             # MySQL database connection pool configuration
├── public/            # Frontend UI (HTML5, CSS3, Vanilla JavaScript, Axios)
├── app.js             # Application entry point, Express setup & model associations
└── package.json       # Project dependencies & scripts
```

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js, Sequelize ORM, JWT, Bcrypt, Morgan
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Axios
- **Database:** MySQL (AWS RDS / TiDB Cloud)
- **Cloud & Storage:** AWS EC2 (Ubuntu + PM2), AWS RDS, AWS S3, AWS IAM
- **Third-Party APIs:** Cashfree Payment Gateway, Google Gemini AI, Brevo Email API

---

## 🚀 Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com
cd Expense-Tracker-web
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add your credentials:
```env
PORT=3000
BASE_URL=http://localhost:3000

# Database Configuration
DB_NAME=expense_tracker
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306

# Security
JWT_SECRET=your_super_secret_jwt_key

# Cashfree Payment Gateway (Sandbox)
CASHFREE_APP_ID=your_cashfree_app_id
CASHFREE_SECRET_KEY=your_cashfree_secret_key

# Brevo Email Service
BREVO_API_KEY=your_brevo_api_key

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# AWS S3 & IAM Credentials
IAM_USER_KEY=your_aws_iam_access_key
IAM_USER_SECRET=your_aws_iam_secret_key
BUCKET_NAME=your_s3_bucket_name
AWS_REGION=ap-south-1
```

### 4. Start the Application
```bash
node app.js
```
Open **`http://localhost:3000`** in your browser.

---

## 🔌 Core API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/user/signup` | Public | Register a new user account |
| `POST` | `/user/login` | Public | Authenticate user & issue JWT token |
| `GET` | `/user?page=1&limit=10` | Private | Fetch paginated expenses for logged-in user |
| `POST` | `/user` | Private | Add a new expense (ACID transaction) |
| `DELETE` | `/user/:id` | Private | Delete an expense & recalculate total |
| `POST` | `/user/suggestCategory` | Private | Predict expense category using Gemini AI |
| `POST` | `/purchase/premiummembership` | Private | Create a Cashfree payment order |
| `POST` | `/purchase/updatetransactionstatus` | Private | Verify payment & activate Premium status |
| `GET` | `/premium/leaderboard` | Premium | Fetch ranked user spending leaderboard |
| `GET` | `/user/downlode` | Premium | Export expenses to AWS S3 & return download URL |
| `GET` | `/user/download-history` | Premium | Retrieve previous S3 report download links |
| `POST` | `/password/forgotpassword` | Public | Send UUID password reset link via Brevo |

---

## 👨‍💻 Author

**Apurv Sharma**  
- LinkedIn:  linkedin.com/in/apurv-sharma-dev
- GitHub: github.com/Apurv-sharmain 
- Email: apurvsharma.in@gmail.com
