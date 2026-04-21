# Food Waste Management System (FWMS)

A full-stack application designed to minimize food waste by connecting food donors with NGOs and administrators. This platform facilitates the donation of surplus food to those in need, ensuring efficient resource management and social welfare.

## 🚀 Features

### 👤 Donor Portal
- **Registration & Login**: Secure access for individuals or organizations to donate food.
- **Donate Food**: Submit details about surplus food (item, quantity, description, pickup date).
- **Track Donations**: View history and status of food requests.
- **Profile Management**: Update donor information.

### 🏢 NGO Portal
- **Registration & Login**: Verified access for NGOs to browse available food.
- **Available Food**: View a list of approved food requests from donors.
- **Accept Food**: Claim food requests for distribution to the needy.
- **Dashboard**: Track accepted and distributed food items.

### 🛡️ Admin Portal
- **Dashboard**: Overview of all system activities (donors, NGOs, and requests).
- **Manage Requests**: Approve or reject food donation requests.
- **User Management**: Monitor and manage registered donors and NGOs.
- **Reports**: Generate insights on food donation trends and impact.

### 📞 Public Features
- **About Us**: Information about the mission and vision of FWMS.
- **Contact Us**: Direct messaging for inquiries or support.
- **Responsive Design**: Fully functional on desktop and mobile devices.

---

## 🛠️ Tech Stack

**Frontend:**
- **React.js**: Library for building the user interface.
- **Tailwind CSS**: Utility-first CSS framework for modern styling.
- **Material UI (MUI)**: Comprehensive suite of UI tools for a polished look.
- **React Router**: For seamless navigation between portals.

**Backend:**
- **Node.js & Express.js**: Server-side runtime and framework.
- **MongoDB & Mongoose**: NoSQL database for flexible data storage.
- **CORS & Dotenv**: For secure cross-origin requests and environment management.

---

## 📁 Project Structure

```text
fwms/
├── backend/            # Express.js Server
│   ├── models/         # Mongoose Schemas (Admin, Donor, NGO, FoodRequest, etc.)
│   ├── routes/         # API Endpoints
│   ├── index.js        # Server Entry Point
│   └── .env            # Environment Variables
└── frontend/           # React.js Client
    ├── public/         # Static Assets & Images
    ├── src/
    │   ├── Componet/   # Reusable UI Components & Portals
    │   ├── api.js      # Frontend API Configuration
    │   ├── App.js      # Main Application Component
    │   └── index.js    # React Entry Point
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd f-wm
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/food_donation
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Start the React development server:
```bash
npm start
```

The application should now be running at `http://localhost:3000` and the backend at `http://localhost:5000`.

---

## 📡 API Endpoints (Brief)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/donors` | Register a new donor |
| POST | `/api/ngos` | Register a new NGO |
| POST | `/api/foodRequests` | Submit a new food donation |
| GET | `/api/foodRequests` | Get all food requests |
| PUT | `/api/foodRequests/:id` | Update food request status |
| POST | `/api/admin/login` | Admin authentication |

---

## 📸 Screenshots

*(Add your screenshots here, e.g., from the `public/` folder)*
- **Home Page**: `home page.png`
- **Donor Dashboard**: `FWMS-Donor-Dashboard-1024x281.png`
- **Admin Dashboard**: `FWMS-Admin-Dashboard-1024x428.png`

---

## 🤝 Contributing
Contributions are welcome! Please fork the repository and create a pull request with your changes.

---

## 📄 License
This project is licensed under the [ISC License](LICENSE).
