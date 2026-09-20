# Integrated Scholarship Management System for Tribal Students
### Ministry of Tribal Affairs, Government of India (E-Governance & Scholarship Portal)
**MCA Final Year Project — Complete Full-Stack Web Application (MERN Stack)**

---

## 🏛️ Project Overview

The **Integrated Scholarship Management System for Tribal Students** is an enterprise-grade, full-stack e-Governance web platform created specifically for Scheduled Tribe (ST) students across India. It modernizes the discovery, application, verification, scrutiny, sanctioning, and Direct Benefit Transfer (DBT) disbursement of Centrally Sponsored tribal scholarship schemes.

The platform provides role-based workspaces for **5 distinct stakeholders**:
1. **ST Students (Applicants)**
2. **Institute / College Nodal Verification Officers**
3. **District Tribal Welfare Officers (DWO)**
4. **State Scholarship Administrators**
5. **Ministry Super Administrators**

### 🎓 Supported Tribal Scholarship Schemes:
1. **Pre-Matric Scholarship for ST Students** (Classes IX & X)
2. **Post-Matric Scholarship for ST Students** (Classes XI, XII, Polytechnic, Undergraduate & Postgraduate)
3. **Top Class Education Scholarship for ST Students** (Premier Institutes: IITs, NITs, IIMs, AIIMS, NLUs)
4. **National Fellowship for ST Students (NFST)** (M.Phil & Ph.D. Research Scholars)
5. **National Overseas Scholarship for ST Students (NOS)** (Masters & Ph.D. at QS Top 500 Foreign Universities)

---

## 💻 Technology Stack

| Layer | Technology | Key Libraries & Specifications |
| :--- | :--- | :--- |
| **Frontend UI** | React.js 18 + Vite | Tailwind CSS (National E-Gov Palette), Lucide React, Framer Motion |
| **State Management** | Redux Toolkit | `authSlice`, `scholarshipSlice`, `applicationSlice`, `notificationSlice`, `adminSlice` |
| **Routing & RBAC** | React Router v7 | Protected Route Guards by Role (`/student/*`, `/officer/*`, `/admin/*`) |
| **HTTP Client** | Axios | Request Interceptors for JWT Bearer Token, Base URL Config |
| **Backend REST API**| Node.js + Express.js | Express 5, JWT Authentication, bcryptjs, Multer file storage, Morgan logging |
| **Database & ODM** | MongoDB + Mongoose | Zero-configuration auto-fallback with `mongodb-memory-server` + local MongoDB / Atlas support |

---

## 🚀 Quick Start Guide (Run the Project Locally)

### Prerequisites:
- **Node.js** (v18 or v20+ recommended)
- **NPM** (v9 or v10+)

> [!NOTE]
> **Zero-Setup Database Architecture**: If local MongoDB is not running on your computer, the backend will **automatically detect this and spin up an embedded in-memory MongoDB instance** (`mongodb-memory-server`) and **auto-seed the entire database with realistic demo data**. You do **not** need to install or configure MongoDB to demonstrate this project!

---

### Step 1: Open Two Terminal Windows

#### Terminal 1: Start Backend Server
```bash
cd server
npm run dev
```
*Expected Output:*
```
🚀 Tribal Scholarship Backend running on port 5000
🌐 API Base URL: http://localhost:5000/api
Connected to database successfully.
Database initialized with realistic demo records!
```

#### Terminal 2: Start Frontend Application
```bash
cd client
npm run dev
```
*Expected Output:*
```
  VITE v8.3.0  ready in 870 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://...
```

Open your web browser and navigate to: **`http://localhost:5173/`**

---

## 🔑 Pre-Configured Demo Test Accounts

The portal includes **1-Click Autofill Buttons** on the Login page (`/login`) for instant presentation and viva demonstration:

| Persona Role | Role Key | Demo Email | Password | Persona Description |
| :--- | :--- | :--- | :--- | :--- |
| **ST Student (Applicant)** | `student` | `student@tribal.gov.in` | `Password@123` | Rahul Gond (Undergraduate B.Tech, MANIT Bhopal) |
| **College Nodal Officer** | `institute_officer` | `institute@college.edu.in` | `Password@123` | Dr. Ramesh Sharma (MANIT Scholarship Desk) |
| **District Welfare Officer** | `district_officer` | `district@tribal.gov.in` | `Password@123` | Pooja Verma (Bhopal District Nodal Desk) |
| **State Administrator** | `admin` | `admin@tribal.gov.in` | `Password@123` | Rajesh Kumar Maravi (State Clearinghouse) |
| **Super Administrator** | `super_admin` | `superadmin@tribal.gov.in` | `Password@123` | Shri A. K. Munda, IAS (Principal Secretary) |

*Alternative Student Accounts:*
- `sneha@tribal.gov.in` (Sneha Bhil, Jhabua District)
- `amit@tribal.gov.in` (Amit Santhal, Mandla District)

---

## 🌐 Complete Web Application Pages

### Public Portal (9 Pages)
1. **Home (`/`)**: Government header,we;;, national branding, Tricolor strip, live statistics, featured scholarship schemes, 7-stage visual lifecycle, FAQs preview, and official footer.
2. **About System (`/about`)**: Constitutional provisions (Article 46 & Article 275(1)), Ministry mandate, and tribal demographic statistics.
3. **Scholarship Directory (`/scholarships`)**: Searchable and filterable scheme directory (by category, education level, and income ceiling).
4. **Scheme Guidelines (`/scholarships/:id`)**: Comprehensive eligibility rules, required certificates, and financial grant scales.
5. **Eligibility Evaluation Wizard (`/eligibility`)**: Multi-step interactive calculator testing user parameters against all 5 schemes with instant matching scorecard.
6. **Application Process (`/application-process`)**: Detailed visual guide from registration to DBT disbursement.
7. **Frequently Asked Questions (`/faqs`)**: Categorized and searchable FAQ knowledgebase.
8. **Contact & Grievance Desk (`/contact`)**: Ministry headquarters directory, toll-free ST helpline, and online grievance ticket form.
9. **Official Sign-In (`/login`)**: Role selector tabs with single-click demo autofill and secure JWT authentication.
10. **Student Registration (`/register`)**: ST candidate enrollment with sub-tribe selection (Gond, Bhil, Santhal, Baiga, etc.) and UIDAI Aadhaar verification simulation.
11. **Unauthorized Access (`/unauthorized`)**: 403 Forbidden page with role-switching guidance.

### Student Portal (10 Pages)
12. **Student Dashboard (`/student/dashboard`)**: KPI cards (Applications, Pending Review, Approved, Disbursed), active application progress stepper, recent applications, deadlines, and notifications.
13. **Student Profile (`/student/profile`)**: Complete candidate dossier (Personal, ST sub-caste certificate, academic enrollment, and Aadhaar-seeded bank details).
14. **Scholarship Listing (`/student/scholarships`)**: Searchable catalog of schemes.
15. **Eligibility Checker (`/student/eligibility`)**: Interactive criteria evaluation.
16. **Application Form (`/student/apply`)**: 8-Step wizard:
    - Step 1: Personal Information
    - Step 2: Contact & Domicile
    - Step 3: Academic Details
    - Step 4: Family & Income
    - Step 5: Bank Account (DBT)
    - Step 6: Scheme Selection
    - Step 7: Document Checklist
    - Step 8: Final Review & Formal Submit
17. **My Applications (`/student/applications`)**: Comprehensive application portfolio with status filters.
18. **Application Details (`/student/applications/:id`)**: Full printable/downloadable official application slip.
19. **Real-Time Verification Tracking (`/student/applications/:id/tracking`)**: Visual interactive tracking timeline and chronological officer audit log.
20. **Document Repository (`/student/documents`)**: Certificate upload (PDF/JPG/PNG) and verification status tracker.
21. **Notification Inbox (`/student/notifications`)**: Real-time official notices and action alerts.
22. **Payment / DBT Status (`/student/payment-status`)**: PFMS reference numbers, UTR transaction receipts, and DBT credit history.

### Verification Officer Portal (5 Pages)
23. **Officer Dashboard (`/officer/dashboard`)**: Scrutiny metrics (Pending, Approved, Rejected, Total), institutional summaries, and priority queue.
24. **Verification Queue (`/officer/verification`)**: Scrutiny queue with search and status tabs.
25. **Dossier Review & Scrutiny (`/officer/verification/:id`)**: Comprehensive student dossier review, document inspection, inline verification status toggles, and official decision panel (Approve, Reject, Correction Required with deficiency checklists).
26. **Filtered Verification Queues (`/officer/pending`, `/officer/approved`, `/officer/rejected`)**: Dedicated review lists.
27. **Verification Scrutiny Reports (`/officer/reports`)**: Scheme-wise and institution-wise clearance statistics with CSV/PDF export simulator.

### Administrator Portal (9 Pages)
28. **Admin Dashboard (`/admin/dashboard`)**: Executive analytics, monthly intake trend charts, scheme distribution progress bars, and recent intake records.
29. **Student Registry (`/admin/students`)**: Searchable database of all registered ST candidates.
30. **Institution Directory (`/admin/institutions`)**: AISHE and DISE verified colleges, schools, and nodal officer assignments.
31. **Scholarship Management (`/admin/scholarships`)**: Scheme editor, deadline manager, and financial outlay caps.
32. **Application Clearinghouse (`/admin/applications`)**: State-wide master registry of all student applications.
33. **Officer Governance (`/admin/officers`)**: Directory and provisioning of College and District officers.
34. **Reports & Deep Analytics (`/admin/reports`)**: Demographic breakdown by education level and district coverage.
35. **Circulars & Notification Broadcast (`/admin/notifications`)**: Dispatch state-wide circulars to students or officers.
36. **System Configuration Settings (`/admin/settings`)**: Academic year activation, application intake status (Open/Closed), DBT settlement modes, and SMS gateway toggles.

---

## 🛠️ REST API Endpoints Reference

### Authentication & Profile (`/api/auth`)
- `POST /api/auth/register` — Register new ST student
- `POST /api/auth/login` — Sign in and receive JWT token
- `GET  /api/auth/me` — Hydrate currently authenticated session
- `PUT  /api/auth/profile` — Update student profile & banking details
- `GET  /api/auth/demo-credentials` — Get pre-configured viva test accounts

### Scholarships (`/api/scholarships`)
- `GET  /api/scholarships` — List all schemes (supports search, category, level, income filters)
- `GET  /api/scholarships/:id` — Get single scheme specifications
- `POST /api/scholarships/check-eligibility` — Multi-criteria eligibility evaluation
- `POST /api/scholarships` — Create new scheme *(Admin only)*
- `PUT  /api/scholarships/:id` — Update scheme *(Admin only)*
- `DELETE /api/scholarships/:id` — Deactivate scheme *(Admin only)*

### Applications (`/api/applications`)
- `POST /api/applications/save-draft` — Save multi-step form draft *(Student)*
- `POST /api/applications/:id/submit` — Final submission into verification pipeline *(Student)*
- `GET  /api/applications/my` — Get logged-in student's application history *(Student)*
- `GET  /api/applications/:id` — View complete application dossier
- `GET  /api/applications/:id/tracking` — Get real-time tracking timeline & audit logs

### Verification Workflow (`/api/verification`)
- `GET  /api/verification/queue` — Get officer scrutiny queue *(Officer/Admin)*
- `GET  /api/verification/statistics` — Get officer metrics *(Officer/Admin)*
- `POST /api/verification/:applicationId/action` — Approve, Reject, or Request Correction *(Officer/Admin)*
- `PUT  /api/verification/documents/:documentId` — Verify individual document *(Officer/Admin)*

### Documents & Uploads (`/api/documents`)
- `POST   /api/documents/upload` — Upload certificate file via Multer *(Student)*
- `GET    /api/documents/my` — Get student's uploaded certificates *(Student)*
- `DELETE /api/documents/:id` — Delete document *(Student)*

### Notifications (`/api/notifications`)
- `GET  /api/notifications` — Fetch user inbox & unread badge count
- `PUT  /api/notifications/:id/read` — Mark single notification as read
- `PUT  /api/notifications/read-all` — Mark all notifications as read
- `POST /api/notifications/broadcast` — Broadcast circular *(Admin only)*

### Administration (`/api/admin`)
- `GET  /api/admin/analytics` — High-level analytics, monthly trends & scheme distributions
- `GET  /api/admin/students` — Directory of registered candidates
- `GET  /api/admin/institutions` — Registry of AISHE/DISE institutions
- `POST /api/admin/institutions` — Register new institution
- `GET  /api/admin/officers` — Directory of verification officers
- `POST /api/admin/officers` — Provision new verification officer
- `GET  /api/admin/settings` — Get portal system settings
- `PUT  /api/admin/settings` — Update academic cycle and DBT controls

---

## 🗄️ Database Architecture & Relationships

```mermaid
erDiagram
    User ||--o| StudentProfile : "has profile"
    User ||--o{ Application : "submits"
    User ||--o{ Document : "uploads"
    User ||--o{ Notification : "receives"
    Institution ||--o{ User : "associates officer"
    Institution ||--o{ Application : "enrolled in"
    Scholarship ||--o{ Application : "targets"
    Application ||--o{ Document : "attaches"
    Application ||--o{ VerificationLog : "audit history"
    Application ||--o| Payment : "generates DBT credit"
```

### Key Schemas:
1. **`User`**: Base identity collection with bcrypt password hashing, role (`student`, `institute_officer`, `district_officer`, `admin`, `super_admin`), institution linkage, and district assignment.
2. **`StudentProfile`**: ST demographic data, sub-tribe, Aadhaar hash, digital caste certificate number, academic credentials, and Aadhaar-seeded bank account details.
3. **`Scholarship`**: Central scheme metadata, education levels, financial benefit breakdown, income ceilings, and application deadlines.
4. **`Application`**: Multi-stage application dossier with lifecycle status (`Draft`, `Submitted`, `Under Institute Verification`, `Institute Verified`, `Under District Verification`, `District Verified`, `Correction Required`, `Approved`, `Rejected`, `Payment Processing`, `Disbursed`), snapshot form data, and embedded timeline entries.
5. **`Document`**: File metadata (Multer disk storage path, MIME type, file size), document type, and verification status (`Uploaded`, `Pending Verification`, `Verified`, `Rejected`).
6. **`VerificationLog`**: Official accountability log capturing officer identity, stage, decision action, deficiency fields, and remarks.
7. **`Payment`**: Direct Benefit Transfer (DBT) ledger linking sanctioned application, student, PFMS transaction reference ID, and bank account settlement status.
8. **`Notification`**: Real-time communication records with read/unread flags and direct link references.

---

## 🔄 Complete Application Lifecycle Flow

```mermaid
sequenceDiagram
    autonumber
    actor Student as ST Student
    actor Institute as College Officer
    actor District as District Officer
    actor Admin as State Admin / PFMS

    Student->>Student: Register & Verify ST Sub-Tribe
    Student->>Student: Run Eligibility Checker
    Student->>Student: Fill 8-Step Form & Upload Documents
    Student->>Institute: Submit Application Form
    Note over Institute: Application Status: Under Institute Verification
    Institute->>Institute: Scrutinize Transcripts & Bonafide
    Institute->>District: Approve & Forward
    Note over District: Application Status: Under District Verification
    District->>District: Validate ST Caste & Income Limits
    District->>Admin: Sanction Scholarship Grant
    Note over Admin: Application Status: Approved & Payment Processing
    Admin->>Admin: Generate PFMS Transaction ID
    Admin->>Student: Credit Funds via DBT / ABPS
    Note over Student: Application Status: Disbursed
```

---

## 🎓 Typical MCA Project Viva Q&A Guide

**Q1. What is the core problem solved by this project?**
> **Ans:** Scheduled Tribe students previously faced fragmented, offline scholarship applications resulting in bureaucratic delays, verification opacity, and paper loss. This unified portal digitizes the complete workflow from secondary school to overseas doctoral research, enforces strict multi-tiered institutional scrutiny, provides transparent live tracking, and automates Direct Benefit Transfer (DBT) disbursement via PFMS.

**Q2. How is Role-Based Access Control (RBAC) implemented?**
> **Ans:** The backend enforces RBAC using two middleware functions: `authMiddleware.js` verifies the JWT token signature and extracts user context, while `roleMiddleware.js` (`authorize(...)`) restricts API endpoints to specific roles. On the frontend, React Router v7 protects routes through a `ProtectedRoute` wrapper that evaluates user role permissions before rendering private dashboards.

**Q3. How does the Eligibility Evaluation Wizard work?**
> **Ans:** The eligibility checker runs a multi-criteria algorithm against all 5 scholarship schemes, validating category (ST mandatory), annual family income ceilings, minimum academic cut-off scores, and current education levels, returning instant eligibility statuses with transparent explanatory reasons.

**Q4. How does the system handle deficiency corrections?**
> **Ans:** When an officer identifies an incomplete or illegible document, they flag the application as "Correction Required" and check the deficient fields with specific audit remarks. The system dispatches an instant notification to the student, unlocking the deficient form sections for resubmission while maintaining an audit trail.

**Q5. How does the database work without manual MongoDB setup?**
> **Ans:** In `server/config/db.js`, the application first attempts a connection to `process.env.MONGODB_URI`. If a local or remote MongoDB service is not reachable within 2.5 seconds, it automatically spins up `mongodb-memory-server` and triggers an auto-seed script (`scripts/seed.js`), ensuring 100% out-of-the-box operation on any evaluation machine.

---

## 📁 Complete Project Directory Structure

```
student_sclor/
│
├── package.json                   # Root package with unified run scripts
├── README.md                      # Comprehensive project documentation
│
├── server/                        # Backend REST API (Node.js & Express)
│   ├── config/
│   │   └── db.js                  # Database connection & embedded fallback
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── scholarshipController.js
│   │   ├── applicationController.js
│   │   ├── verificationController.js
│   │   ├── adminController.js
│   │   ├── documentController.js
│   │   └── notificationController.js
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification
│   │   ├── roleMiddleware.js      # RBAC authorization
│   │   ├── uploadMiddleware.js    # Multer file upload
│   │   └── errorHandler.js        # Central error handler
│   ├── models/
│   │   ├── User.js
│   │   ├── StudentProfile.js
│   │   ├── Institution.js
│   │   ├── Scholarship.js
│   │   ├── Application.js
│   │   ├── Document.js
│   │   ├── Notification.js
│   │   ├── Payment.js
│   │   └── VerificationLog.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── scholarshipRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── verificationRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── documentRoutes.js
│   │   └── notificationRoutes.js
│   ├── scripts/
│   │   └── seed.js                # Database seeder with demo accounts
│   ├── uploads/                   # Scanned certificate storage directory
│   ├── .env                       # Server environment variables
│   ├── server.js                  # Main Express entrypoint
│   └── package.json               # Backend dependencies
│
└── client/                        # Frontend Application (React 18 + Vite)
    ├── public/
    ├── src/
    │   ├── components/
    │   │   └── common/
    │   │       ├── Navbar.jsx     # Government header & user navigation
    │   │       ├── Footer.jsx     # Official portal footer
    │   │       ├── Sidebar.jsx    # Role-aware dashboard sidebar
    │   │       ├── StatusBadge.jsx# Semantic lifecycle badges
    │   │       ├── LoadingSpinner.jsx
    │   │       └── ProtectedRoute.jsx
    │   ├── layouts/
    │   │   ├── PublicLayout.jsx   # Layout for public portal pages
    │   │   └── DashboardLayout.jsx# Layout for student/officer/admin portals
    │   ├── pages/
    │   │   ├── public/
    │   │   │   ├── Home.jsx
    │   │   │   ├── About.jsx
    │   │   │   ├── Scholarships.jsx
    │   │   │   ├── ScholarshipDetails.jsx
    │   │   │   ├── EligibilityChecker.jsx
    │   │   │   ├── ApplicationProcess.jsx
    │   │   │   ├── FAQs.jsx
    │   │   │   ├── Contact.jsx
    │   │   │   ├── Login.jsx      # 1-click demo persona buttons
    │   │   │   ├── Register.jsx
    │   │   │   └── Unauthorized.jsx
    │   │   ├── student/
    │   │   │   ├── Dashboard.jsx
    │   │   │   ├── Profile.jsx
    │   │   │   ├── ApplicationForm.jsx # 8-step wizard
    │   │   │   ├── DocumentUpload.jsx
    │   │   │   ├── MyApplications.jsx
    │   │   │   ├── ApplicationDetails.jsx
    │   │   │   ├── ApplicationTracking.jsx # Visual timeline
    │   │   │   ├── Notifications.jsx
    │   │   │   └── PaymentStatus.jsx
    │   │   ├── officer/
    │   │   │   ├── Dashboard.jsx
    │   │   │   ├── ApplicationVerification.jsx
    │   │   │   ├── ApplicationReview.jsx
    │   │   │   └── Reports.jsx
    │   │   └── admin/
    │   │       ├── Dashboard.jsx  # Analytics & charts
    │   │       ├── StudentManagement.jsx
    │   │       ├── InstitutionManagement.jsx
    │   │       ├── ScholarshipManagement.jsx
    │   │       ├── ApplicationManagement.jsx
    │   │       ├── OfficerManagement.jsx
    │   │       ├── ReportsAnalytics.jsx
    │   │       ├── NotificationManagement.jsx
    │   │       └── SystemSettings.jsx
    │   ├── services/
    │   │   └── api.js             # Axios instance & interceptors
    │   ├── store/
    │   │   ├── slices/
    │   │   │   ├── authSlice.js
    │   │   │   ├── scholarshipSlice.js
    │   │   │   ├── applicationSlice.js
    │   │   │   ├── notificationSlice.js
    │   │   │   └── adminSlice.js
    │   │   └── store.js           # Central Redux store
    │   ├── index.css              # Custom Tailwind directives & tokens
    │   ├── App.jsx                # Complete React routing
    │   └── main.jsx               # React DOM bootstrap
    ├── index.html                 # GIGW metadata & Google Fonts
    ├── tailwind.config.js         # Ministry color tokens
    ├── postcss.config.js
    ├── vite.config.js
    └── package.json
```
