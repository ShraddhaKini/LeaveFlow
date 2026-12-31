# LeaveFlow - Leave Management System

## 1. Project Overview

LeaveFlow is a full-stack web-based Leave Management System designed to simplify employee leave applications,administrative approvals, leave history management and leave balance tracking.The application provides separate role-based dashboards for employees and administrators.

## 2. Features

### Employee Features

- Employee registration and login
- Secure authentication
- Employee dashboard
- Apply for leave
- Automatic leave duration calculation
- Leave history
- Leave status tracking
- Leave balance tracking
- View administrator remarks
- Duplicate leave application validation
- Insufficient leave balance validation
- Logout

### Administrator Features

- Admin login
- Admin dashboard
- View registered employees
- View employee leave balances
- View all leave requests
- Approve or reject leave applications
- Add administrative remarks
- Search employees and leave requests
- Filter leave requests by status
- View processed leave history
- Automatic leave balance deduction
- Logout

## 3. Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- Lucide React

### Backend

- Node.js
- Express.js
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

### Database

- MongoDB Atlas

### Development and Deployment Tools

- Visual Studio Code
- Postman
- Git
- GitHub
- Render
- Vercel

## 4. System Architecture

The application follows a three-tier architecture.

Employee / Administrator
          |
          v
React Frontend (Vercel)
          |
          | REST API / HTTPS
          v
Node.js + Express Backend (Render)
          |
          v
MongoDB Atlas Database

The frontend communicates with the backend through REST APIs. The backend handles authentication,authorization, business logic and database operations.

MongoDB Atlas stores user information and leave records.

## 5. Project Structure

```text
LeaveManagementSystem/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── leaveController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Leave.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── leaveRoutes.js
│   │   └── adminRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── EmployeeDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
├── .gitignore
└── README.md
```

## 6. Prerequisites

- Node.js compatible with the installed Vite version
- npm
- Git
- MongoDB Atlas account
- Visual Studio Code (optional)

## 7. Local Installation and Setup

### Clone the Repository

```bash
git clone https://github.com/ShraddhaKini/LeaveFlow.git
cd LeaveFlow
```

### Backend Setup

```bash
cd backend
npm install
```

Create a .env file inside the backend directory
using .env.example as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Configure the MongoDB Atlas database user and network
access before starting the backend.

Start the backend server:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
```

Create a .env file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## 8. Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Backend server port |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret key used for JWT authentication |
| VITE_API_URL | Backend API base URL |

Actual environment credentials must not be committed
to GitHub.

## 9. API Documentation

### Authentication APIs

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/profile | Authenticated |
| GET | /api/auth/admin-check | Admin |

### Leave Management APIs

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/leaves/apply | Employee |
| GET | /api/leaves/my-leaves | Authenticated |
| GET | /api/leaves/balance | Authenticated |
| GET | /api/leaves/all | Admin |
| PUT | /api/leaves/:id/status | Admin |

### Admin APIs

| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/admin/dashboard | Admin |
| GET | /api/admin/employees | Admin |

Protected APIs require the following header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Employee Registration Request

```json
{
  "name": "Example Employee",
  "email": "employee@example.com",
  "password": "YourSecurePassword"
}
```

### Login Request

```json
{
  "email": "employee@example.com",
  "password": "YourSecurePassword"
}
```

### Leave Application Request

```json
{
  "leaveType": "Casual Leave",
  "startDate": "2027-01-05",
  "endDate": "2027-01-07",
  "reason": "Personal work"
}
```

### Leave Approval Request

```json
{
  "status": "Approved",
  "adminRemark": "Leave approved"
}
```

### Leave Rejection Request

```json
{
  "status": "Rejected",
  "adminRemark": "Staffing requirements"
}
```

## 10. Database Design

### Users Collection

- _id
- name
- email
- password
- role
- leaveBalance
- createdAt
- updatedAt

### Leaves Collection

- _id
- employee
- leaveType
- startDate
- endDate
- totalDays
- reason
- status
- adminRemark
- createdAt
- updatedAt

Each leave application references its associated
employee using a MongoDB ObjectId.

## 11. Business Rules

- Newly registered employees receive 20 leave days.
- Supported leave types are Casual Leave, Sick Leave
  and Annual Leave.
- Leave duration is calculated using calendar days,
  including the start date and end date.
- New leave applications have Pending status.
- Only administrators can approve or reject leave.
- Approved leave days are deducted from the balance.
- Rejected leave requests do not affect the balance.
- Duplicate overlapping pending or approved leaves
  are restricted.
- Leave requests exceeding the available balance
  are rejected.
- Processed leave requests cannot be approved again.
- Public registration creates employee accounts only.

## 12. Administrator Account Setup

Register an account using the registration API.

An authorized database administrator must then update the account's role from employee to admin in the MongoDB Atlas users collection.

Use a strong, unique administrator password.

Administrator privileges cannot be assigned through public registration.

## 13. Security Features

- Password hashing using bcryptjs
- JWT-based authentication
- Role-based authorization
- Protected backend endpoints
- Protected frontend routes
- Environment-based credential management
- Server-side input validation
- Transaction-based leave approval and balance deduction

## 14. Testing

The application has been tested locally using Postman and browser-based functional testing.

Tested scenarios include:

- Employee registration
- Employee login
- Administrator login
- Invalid credentials
- Unauthorized access
- Leave application
- Leave approval and rejection
- Leave balance deduction
- Duplicate leave validation
- Insufficient balance validation
- Employee search
- Leave status filtering
- Logout
- Frontend production build

## 15. Deployment

### Database Hosting

MongoDB Atlas hosts the application database.

### Backend Deployment - Render

1. Push the project source code to GitHub.
2. Create a Web Service on Render.
3. Connect the GitHub repository.
4. Set the root directory to backend.
5. Set the build command to npm install.
6. Set the start command to npm start.
7. Configure MONGO_URI and JWT_SECRET.
8. Configure MongoDB network access for Render.
9. Deploy and verify the backend URL.

### Frontend Deployment - Vercel

1. Import the GitHub repository into Vercel.
2. Set the root directory to frontend.
3. Select the Vite framework preset.
4. Set the build command to npm run build.
5. Set the output directory to dist.
6. Configure VITE_API_URL with the deployed backend
   URL followed by /api.
7. Deploy and verify the application.

The vercel.json configuration supports client-side routing for React Router.

### Updating the Application

After modifying the application, commit and push the changes to GitHub.

Render and Vercel can automatically redeploy the application when automatic deployments are enabled.

## 16. Live Deployment URLs

| Service | URL |
|---|---|
| Live Application (Vercel) | https://leave-flow-umber-theta.vercel.app |
| Backend API (Render) | https://leaveflow-backend-i3rw.onrender.com |
| GitHub Repository | https://github.com/ShraddhaKini/LeaveFlow |

The frontend is deployed on Vercel, the backend is hosted on Render, and the database is hosted on MongoDB Atlas.

The application is accessible online without running a local development server.

Note: The Render free instance may take 50 seconds or longer to respond after a period of inactivity.

## 17. Future Enhancements

- Email notifications
- Department-wise leave management
- Custom leave policies
- Holiday calendar integration
- Annual leave balance reset
- Leave cancellation
- Advanced reporting and analytics

## 18. Developer

Shraddha Kini
Master of Computer Applications (MCA)
Manipal Institute of Technology, Manipal