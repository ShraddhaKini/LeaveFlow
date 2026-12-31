# Business Requirements Document (BRD)

# LeaveFlow - Leave Management System

## Document Information

| Field | Details |
|---|---|
| Project Name | LeaveFlow |
| Project Type | Full-Stack Web Application |
| Document Version | 1.0 |
| Prepared By | Shraddha Kini |
| Institution | Manipal Institute of Technology, Manipal |
| Programme | Master of Computer Applications |
| Technology | MERN Stack |

## 1. Executive Summary

LeaveFlow is a web-based Leave Management System developed to simplify and automate employee leave management processes.

The system allows employees to submit leave applications, track their application status, view leave history and monitor available leave balances.

Administrators can review employee leave requests,approve or reject applications, monitor employee leave balances and view organizational leave statistics through a centralized dashboard.

## 2. Business Problem

Traditional manual leave management processes may involve paperwork, emails and spreadsheets.

These methods can result in:

- Delayed leave approvals
- Incorrect leave balance calculations
- Difficulty tracking leave applications
- Lack of centralized information
- Limited visibility into employee availability
- Increased administrative workload

LeaveFlow addresses these challenges through
a centralized digital platform.

## 3. Business Objectives

- Automate employee leave management.
- Simplify leave application and approval processes.
- Maintain accurate employee leave balances.
- Improve transparency in leave tracking.
- Reduce administrative workload.
- Provide centralized access to leave records.
- Ensure role-based access to system functionality.

## 4. Project Scope

### 4.1 In Scope

- Employee registration
- Employee login
- Administrator login
- Role-based authentication
- Employee dashboard
- Leave application
- Leave approval and rejection
- Leave history
- Leave balance tracking
- Administrator dashboard
- Employee directory
- Search and status filtering
- Administrative remarks
- Responsive web interface
- Cloud deployment

### 4.2 Out of Scope

- Payroll integration
- Attendance management
- Email and SMS notifications
- Department-specific leave policies
- Multi-level approval workflows
- Holiday calendar integration
- Automated annual leave renewal
- Leave cancellation

## 5. Stakeholders

| Stakeholder | Responsibility |
|---|---|
| Employee | Submit and track leave applications |
| Administrator | Review and process leave requests |
| System Administrator | Maintain application and database |
| Developer | Develop, test and deploy the system |

## 6. User Roles

### 6.1 Employee

Employees can:

- Register and log in.
- Access the employee dashboard.
- Apply for leave.
- View leave application history.
- Track application status.
- View available leave balance.
- View administrator remarks.
- Log out securely.

### 6.2 Administrator

Administrators can:

- Log in to the administration portal.
- View dashboard statistics.
- View registered employees.
- Monitor employee leave balances.
- Review all leave applications.
- Approve or reject leave requests.
- Add administrative remarks.
- Search and filter records.
- View processed leave history.
- Log out securely.

## 7. Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Employee registration | High |
| FR-02 | Employee login | High |
| FR-03 | Administrator login | High |
| FR-04 | Role-based access control | High |
| FR-05 | Employee dashboard | High |
| FR-06 | Submit leave application | High |
| FR-07 | Calculate total leave days | High |
| FR-08 | View leave history | High |
| FR-09 | Track leave status | High |
| FR-10 | Track leave balance | High |
| FR-11 | View all leave requests | High |
| FR-12 | Approve leave requests | High |
| FR-13 | Reject leave requests | High |
| FR-14 | Automatic balance deduction | High |
| FR-15 | Administrator dashboard | High |
| FR-16 | Employee directory | Medium |
| FR-17 | Search and filter records | Medium |
| FR-18 | Administrative remarks | Medium |
| FR-19 | Input validation | High |
| FR-20 | Logout functionality | High |

## 8. Non-Functional Requirements

### 8.1 Security

- Passwords must be stored in hashed format.
- Authentication must use JSON Web Tokens.
- Protected APIs must require authentication.
- Administrative operations must be restricted
  to authorized administrators.
- Database credentials must be stored securely
  using environment variables.

### 8.2 Usability

- The interface should be simple and intuitive.
- Employee and administrator roles should be
  clearly distinguishable.
- Validation and status messages should be clear.
- Navigation should be consistent.

### 8.3 Performance

- Dashboard information should load efficiently.
- Database operations should be optimized.
- The application should provide appropriate
  loading indicators during API requests.

### 8.4 Reliability

- Leave records must be stored persistently.
- Leave balances must remain consistent.
- Duplicate approvals must be prevented.
- Failed operations should display error messages.

### 8.5 Maintainability

- Frontend and backend components should be
  organized into separate modules.
- APIs should follow a consistent structure.
- Documentation should support independent
  installation and deployment.

### 8.6 Compatibility

- The application should support modern browsers.
- The interface should adapt to different
  screen sizes.

## 9. Business Rules

| ID | Business Rule |
|---|---|
| BR-01 | New employees receive 20 leave days. |
| BR-02 | New leave requests have Pending status. |
| BR-03 | Only administrators can approve or reject leave. |
| BR-04 | Approved leave days are deducted from the balance. |
| BR-05 | Rejected leaves do not affect the balance. |
| BR-06 | Pending leaves do not deduct leave balance. |
| BR-07 | Leave requests cannot exceed available balance. |
| BR-08 | Overlapping pending or approved leaves are restricted. |
| BR-09 | End date cannot precede start date. |
| BR-10 | Processed leave requests cannot be processed again. |
| BR-11 | Public registration creates employee accounts only. |
| BR-12 | Leave duration includes start and end dates. |
| BR-13 | Leave duration is calculated using calendar days. |

## 10. Supported Leave Types

- Casual Leave
- Sick Leave
- Annual Leave

## 11. Leave Application Status

| Status | Description |
|---|---|
| Pending | Awaiting administrator review |
| Approved | Accepted by the administrator |
| Rejected | Declined by the administrator |

## 12. Business Process Workflow

### 12.1 Employee Workflow

1. Employee opens the application.
2. Employee selects the Employee login option.
3. Employee enters valid credentials.
4. Employee accesses the dashboard.
5. Employee selects Apply Leave.
6. Employee enters leave details.
7. System validates the application.
8. Leave request is stored with Pending status.
9. Employee tracks the application status.

### 12.2 Administrator Workflow

1. Administrator opens the application.
2. Administrator selects the Admin login option.
3. Administrator enters valid credentials.
4. Administrator accesses the dashboard.
5. Administrator reviews pending leave requests.
6. Administrator approves or rejects a request.
7. System updates the leave status.
8. Approved leave days are deducted automatically.
9. Updated information becomes available to
   the employee.

## 13. System Architecture

The system follows a three-tier architecture.

Presentation Layer
React.js + Vite
        |
        | REST API
        v
Application Layer
Node.js + Express.js
        |
        v
Database Layer
MongoDB Atlas

### Presentation Layer

Provides the employee and administrator interfaces.

### Application Layer

Handles authentication, authorization, validation, leave management and business logic.

### Database Layer

Stores employee accounts, leave applications, leave balances and application status.

## 14. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | CSS3 |
| Backend | Node.js and Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| API Communication | Axios |
| API Testing | Postman |
| Version Control | Git and GitHub |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## 15. Database Requirements

### Users Collection

Stores:

- User ID
- Full name
- Email address
- Hashed password
- User role
- Available leave balance
- Creation and modification timestamps

### Leaves Collection

Stores:

- Leave ID
- Employee reference
- Leave type
- Start date
- End date
- Total leave days
- Reason
- Application status
- Administrative remarks
- Creation and modification timestamps

### Database Relationship

One employee can submit multiple leave applications.

User (1) -------- (Many) Leave Applications

## 16. Input Validation

The system validates:

- Required registration fields
- Duplicate email addresses
- Password length
- Login credentials
- Leave type
- Leave dates
- Available leave balance
- Overlapping leave requests
- Administrative authorization
- Duplicate leave processing

## 17. Testing and Acceptance Criteria

| Test Scenario | Expected Result |
|---|---|
| Employee registration | Employee account created |
| Valid employee login | Employee dashboard displayed |
| Valid admin login | Admin dashboard displayed |
| Invalid login | Error message displayed |
| Incorrect role selection | Login rejected |
| Apply for valid leave | Pending request created |
| Approve leave | Status updated to Approved |
| Reject leave | Status updated to Rejected |
| Approve three-day leave | Balance reduced by three days |
| Reject leave | Balance remains unchanged |
| Duplicate leave request | Request rejected |
| Insufficient balance | Validation error displayed |
| Employee accesses admin API | Access denied |
| Duplicate approval | Request rejected |
| Employee search | Matching employees displayed |
| Status filtering | Matching leave records displayed |
| Logout | User redirected to login page |
| Production build | Build completes successfully |

Local functional testing is completed.
Remote deployment testing has been completed for employee and administrator login and dashboard accessibility..

## 18. Deployment

### 18.1 Deployment Overview

The application is designed for cloud deployment using separate frontend, backend and database hosting services.

The deployment architecture is:

User Browser
      |
      v
Vercel - React Frontend
      |
      | HTTPS REST API
      v
Render - Express Backend
      |
      v
MongoDB Atlas - Cloud Database

### 18.2 Required Services

| Service | Purpose |
|---|---|
| GitHub | Source code repository |
| Vercel | Frontend application hosting |
| Render | Backend API hosting |
| MongoDB Atlas | Cloud database hosting |

### 18.3 Deployment Prerequisites

- GitHub account and project repository
- Render account
- Vercel account
- MongoDB Atlas cluster
- Valid database credentials
- Required environment variables
- Successful frontend production build

### 18.4 Database Deployment

1. Create a MongoDB Atlas project and cluster.
2. Configure a database user.
3. Configure network access for the backend.
4. Obtain the database connection string.
5. Configure the backend MONGO_URI variable.
6. Verify database connectivity.

### 18.5 Backend Deployment on Render

1. Upload the source code to GitHub.
2. Sign in to Render.
3. Create a new Web Service.
4. Connect the GitHub repository.
5. Set the root directory to backend.
6. Set the build command to npm install.
7. Set the start command to npm start.
8. Configure the required environment variables.
9. Deploy the backend service.
10. Verify the deployed backend API URL.

### Backend Configuration

| Setting | Value |
|---|---|
| Root Directory | backend |
| Runtime | Node.js |
| Build Command | npm install |
| Start Command | npm start |

### Backend Environment Variables

- MONGO_URI
- JWT_SECRET

Render provides the application port through
its hosting environment.

### 18.6 Frontend Deployment on Vercel

1. Sign in to Vercel.
2. Import the GitHub repository.
3. Set the root directory to frontend.
4. Select the Vite framework preset.
5. Configure the backend API URL.
6. Deploy the frontend application.
7. Verify the deployed website.
8. Test employee and administrator workflows.

### Frontend Configuration

| Setting | Value |
|---|---|
| Root Directory | frontend |
| Framework | Vite |
| Build Command | npm run build |
| Output Directory | dist |

### Frontend Environment Variable

VITE_API_URL

This variable must contain the deployed backend
URL followed by /api.

### 18.7 Application Update Procedure

1. Modify the application source code locally.
2. Test the changes.
3. Commit the changes using Git.
4. Push the changes to GitHub.
5. Allow Render and Vercel to redeploy when
   automatic deployment is enabled.
6. Verify the updated live application.

### 18.8 Deployment Verification

After deployment, verify:

- Frontend accessibility
- Backend API accessibility
- Database connectivity
- Employee registration and login
- Administrator login
- Leave application
- Leave approval and rejection
- Leave balance updates
- Dashboard statistics
- Protected routes
- Logout functionality

### 18.9 Live Deployment URLs

| Service | Deployment URL |
|---|---|
| Frontend - Vercel | https://leave-flow-umber-theta.vercel.app |
| Backend - Render | https://leaveflow-backend-i3rw.onrender.com |
| Source Code - GitHub | https://github.com/ShraddhaKini/LeaveFlow |

### 18.10 Deployment Status

The LeaveFlow application has been successfully deployed to the cloud.

- Frontend: Successfully deployed on Vercel.
- Backend: Successfully deployed on Render.
- Database: Connected to MongoDB Atlas.
- Source code: Uploaded to GitHub.
- Production build: Successfully completed.

The application is accessible through modern web browsers using the live deployment URL.

The backend uses Render's free hosting plan, which may introduce initial response delays after periods of inactivity.

## 19. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Database connection failure | Verify credentials and network access |
| Unauthorized access | JWT and role-based authorization |
| Incorrect leave balance | Transaction-based approval processing |
| Duplicate approval | Validate current application status |
| Deployment failure | Verify build and environment configuration |
| Credential exposure | Exclude private environment files from GitHub |
| Hosting cold starts | Display loading indicators |

## 20. Assumptions and Constraints

- Employees have internet access.
- Administrators are authorized personnel.
- Each employee initially receives 20 leave days.
- A common leave balance is used across leave types.
- Calendar days are used for leave calculation.
- The system depends on cloud service availability.
- Free hosting plans may have resource limitations.

## 21. Project Deliverables

- Complete frontend source code
- Complete backend source code
- MongoDB database integration
- Employee dashboard
- Administrator dashboard
- REST API implementation
- README.md documentation
- Business Requirements Document
- GitHub repository
- Live deployed application

## 22. Future Enhancements

- Email and SMS notifications
- Department-based leave policies
- Multi-level approval workflows
- Holiday calendar integration
- Leave cancellation
- Annual leave renewal
- Payroll integration
- Attendance integration
- Advanced reporting and analytics

## 23. Conclusion

LeaveFlow provides a centralized and user-friendly solution for managing employee leave applications.

The system simplifies administrative approvals,maintains leave records and provides accurate leave balance tracking through a role-based web application.

The modular architecture supports maintainability,future enhancements and cloud deployment.

## Prepared By

Shraddha Kini
Master of Computer Applications (MCA)
Manipal Institute of Technology, Manipal