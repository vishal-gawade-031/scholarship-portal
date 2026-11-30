# PROJECT_REPORT_INFO.md

> Generated strictly from verified source code, configuration files, `README.md`, `package.json` files, `syno.pdf`, and `literature.pdf` in `student_sclor`. No metrics, ML models, or unimplemented features have been invented.

---

## 1. PROJECT OVERVIEW

- **Suggested Project Title:** Integrated Scholarship Management System for Tribal Students *(Note: The project synopsis `syno.pdf` and `literature.pdf` refer to the title as "Unified Scholarship Mobile Application for Tribal Students", while `package.json`, `README.md`, and `server/server.js` use "Integrated Scholarship Management System for Tribal Students".)*
- **Description:** The Integrated Scholarship Management System for Tribal Students is a full-stack e-Governance web platform (MERN stack) designed exclusively for Scheduled Tribe (ST) students under the Ministry of Tribal Affairs, Government of India. It unifies 9 ST-specific scholarship schemes (each with opening and closing dates and times), ST-only multi-criteria eligibility evaluation, automatic income verification via Revenue Department (RD) Number lookup or Income & Caste Certificate upload, an 8-step online application wizard, digital certificate upload, multi-tier institutional and district verification, real-time application tracking, notifications, strict per-student session isolation, and live Direct Benefit Transfer (DBT) payment tracking.
- **Problem It Solves:** Tribal students previously had to navigate fragmented portals and manual, paper-heavy verification processes across Pre-Matric, Post-Matric, Top Class, Fellowship, and Overseas scholarship schemes, leading to repeated document submissions, delayed verification, lack of transparency in application status, and difficulty tracking sanctions and DBT disbursements.
- **Target Users:** Scheduled Tribe (ST) students (Classes IX–X, XI–XII, Polytechnic, Undergraduate, Postgraduate, M.Phil/Ph.D., and Overseas scholars), College/Institute Nodal Verification Officers, District Tribal Welfare Officers, State Scholarship Administrators, and Ministry Super Administrators.
- **Real-World Use Case:** An ST undergraduate student registers on the portal, completes their profile with ST sub-tribe and Aadhaar-linked bank details, runs the Eligibility Checker against 5 Centrally Sponsored schemes, fills the 8-step application form with uploaded certificates, tracks approval through Institute Nodal Officer and District Welfare Officer scrutiny stages, and views the PFMS/DBT credit status.

---

## 2. USERS AND ROLES

Five roles are defined in `server/models/User.js` (`enum: ['student', 'institute_officer', 'district_officer', 'admin', 'super_admin']`):

1. **ST Student (`student`)**
   - Register, log in, and manage personal, ST sub-tribe, academic, and Aadhaar-seeded bank profile (`StudentProfile`).
   - Browse schemes, run the Eligibility Evaluation Wizard, save drafts, complete and submit the 8-step scholarship application, and resubmit when marked `Correction Required`.
   - Upload/delete supporting certificates (`Document`), track application timelines, view notifications, and view the Payment/DBT status ledger.
2. **Institute / College Nodal Verification Officer (`institute_officer`)**
   - Access the Officer Workspace (`/officer/*`) and scrutiny queue filtered to their assigned `institution` (if linked) and institute-stage statuses (`Under Institute Verification`, `Institute Verified`).
   - Inspect student dossiers and individual documents, verify/reject documents, and take application actions (`Approve` → forwards to `Under District Verification`, `Correction Requested`, or `Reject`) with mandatory remarks.
   - View officer statistics and verification reports.
3. **District Tribal Welfare Officer (`district_officer`)**
   - Access the Officer Workspace and scrutiny queue for district-stage applications (`Institute Verified`, `Under District Verification`).
   - Validate ST caste certificates, income ceilings, and institutional endorsements; approve applications (which sets `status: 'Approved'`, sets `amountApproved`, and generates a `Payment` ledger record with a `PFMS-ST-2026-XXXXXX` ID), request corrections, or reject applications.
4. **State Scholarship Administrator (`admin`)**
   - Access both Officer verification routes and the Admin Portal (`/admin/*`).
   - View executive analytics (`/api/admin/analytics`), manage students, register and view AISHE/DISE institutions, create/update/deactivate scholarship schemes, provision verification officers, broadcast notifications, and inspect system settings.
5. **Ministry Super Administrator (`super_admin`)**
   - Holds all permissions of `admin` and `officer`, plus full portal governance including updating system settings (`PUT /api/admin/settings` such as active academic year, portal open/closed status, deadline, DBT mode, and toggles).

---

## 3. FEATURES AND MODULES

1. **Public Information & Scheme Portal (`client/src/pages/public/*`):** Displays government branding, live scheme statistics, constitutional mandate (`/about`), searchable/filterable scheme directory (`/scholarships`), detailed scheme guidelines (`/scholarships/:id`), application lifecycle guide (`/application-process`), FAQs (`/faqs`), and contact/grievance desk (`/contact`).
2. **Authentication, Registration Redirect & Session Isolation (`authController.js`, `authMiddleware.js`, `roleMiddleware.js`, `authSlice.js`, `store.js`):** Public registration strictly assigns `role: 'student'`, clears any prior user session, and redirects to `/login` so students sign in with their newly created credentials. On logout or new registration, `rootReducer` in `store.js` resets all Redux slices and clears `localStorage` (`tribal_token`, `tribal_user`), guaranteeing zero cross-student data retention.
3. **ST-Only Eligibility Checker & Automatic Income Verification (`EligibilityChecker.jsx`, `IncomeVerificationWidget.jsx`, `scholarshipController.js`, `documentController.js`):** Exclusively targets Scheduled Tribe (ST) students (removing SC/OBC/General options). Manual income entry is replaced by automated verification via RD Number lookup (`RD-MP-2026-11029`, etc.) or Income & ST Caste Certificate upload (`POST /api/scholarships/verify-income` / `POST /api/documents/verify-income`).
4. **9 ST Scholarship Schemes with Opening & Closing Date/Time (`Scholarship.js`, `seed.js`, `Scholarships.jsx`, `ScholarshipDetails.jsx`, `ScholarshipManagement.jsx`):** Covers Pre-Matric, Post-Matric, NFST, Top Class Education, NOS, PVTG Special Educational Empowerment Grant, EMRS Merit & Board Excellence Scholarship, ST Girl Students STEM & Hostel Incentive Scheme, and Tribal Youth Vocational & Technical Skill Scholarship, each with `applicationStartDate` and `applicationDeadline` timestamps.
4. **Student Profile & 8-Step Application Wizard (`Profile.jsx`, `ApplicationForm.jsx`, `applicationController.js`):** Lets students maintain demographic, domicile, academic, and bank details, save application drafts step-by-step (`POST /api/applications/save-draft`), attach uploaded documents, and submit (`POST /api/applications/:id/submit`) with auto-generated `ST-2026-XXXXX` application numbers.
5. **Digital Document Upload Module (`DocumentUpload.jsx`, `uploadMiddleware.js`, `documentController.js`):** Uses Multer disk storage (`server/uploads/`) accepting JPEG, JPG, PNG, WEBP, and PDF files up to 5 MB across 10 document types, with per-document verification statuses (`Uploaded`, `Pending Verification`, `Verified`, `Rejected`).
6. **Multi-Tier Verification & Audit Engine (`ApplicationVerification.jsx`, `ApplicationReview.jsx`, `verificationController.js`):** Routes submitted applications from Institute Nodal Officers to District Welfare Officers, creates immutable `VerificationLog` audit entries and embedded application `timeline` events, and sends deficiency alerts when `Correction Required` is triggered.
7. **Real-Time Tracking & Notifications (`ApplicationTracking.jsx`, `Notifications.jsx`, `notificationController.js`):** Renders a visual 6-stage pipeline alongside chronological officer logs, and maintains per-user unread notification counts plus admin broadcast announcements.
8. **DBT / PFMS Payment Module (`Payment.js`, `verificationController.js`, `applicationController.js`, `PaymentStatus.jsx`):** On district approval, the backend creates a `Payment` record with a unique `pfmsTransactionId`. `PaymentStatus.jsx` fetches the logged-in student's own records from `GET /api/applications/payments/my` so each student sees only their own DBT disbursements.
9. **Executive Analytics & Administration Console (`client/src/pages/admin/*`, `adminController.js`):** Provides MongoDB aggregation analytics (`Chart.js` / `react-chartjs-2`), student and institution registries, scheme CRUD, officer provisioning, circular broadcasting, and system configuration settings.

---

## 4. TECH STACK (Exact Versions from `package.json`)

### Root (`package.json`)
- Scripts orchestrating `server` and `client` (`concurrently` not used; separate terminal scripts).

### Frontend (`client/package.json`)
- **Language:** JavaScript (JSX / ES Modules)
- **Framework & Build Tool:** `react` `^19.2.8`, `react-dom` `^19.2.8`, `vite` `^8.3.0`, `@vitejs/plugin-react` `^6.1.1`
- **Routing:** `react-router-dom` `^7.18.4`
- **State Management:** `@reduxjs/toolkit` `^2.12.0`, `react-redux` `^9.3.0`
- **Styling & UI:** `tailwindcss` `^3.4.1`, `autoprefixer` `^10.6.1`, `postcss` `^8.5.28`, `lucide-react` `^1.47.0`, `framer-motion` `^13.4.0`
- **Charts:** `chart.js` `^4.5.1`, `react-chartjs-2` `^5.3.1`
- **HTTP Client:** `axios` `^1.20.0`
- **Linting:** `oxlint` `^1.81.0`

### Backend (`server/package.json`)
- **Runtime & Framework:** Node.js, `express` `^5.2.1`
- **Database & ODM:** MongoDB with `mongoose` `^9.10.1`, plus `mongodb-memory-server` `^11.2.0` (automatic zero-config in-memory fallback when local MongoDB is unreachable)
- **Authentication & Security:** `bcryptjs` `^3.0.3`, `jsonwebtoken` `^9.0.3`, `cors` `^2.8.6`
- **File Upload & Logging:** `multer` `^2.4.0`, `morgan` `^1.12.1`, `dotenv` `^17.4.2`
- **ML/DL Frameworks:** NOT FOUND (none used)
- **External APIs / Third-Party Services:** NOT FOUND (Aadhaar/DigiLocker/PFMS are simulated locally; Google Fonts loaded in `client/index.html`)

---

## 5. PROJECT STRUCTURE

```
student_sclor/
├── package.json                       # Root convenience scripts (server, client, seed, build)
├── README.md                          # Project documentation and viva guide
├── syno.pdf                           # Project synopsis (VTU / Jain College of Engineering)
├── literature.pdf                     # Literature review document
├── editsys.docx                       # Editable synopsis document
├── server/
│   ├── .env                           # PORT, MONGODB_URI, JWT_SECRET, CLIENT_URL, NODE_ENV
│   ├── package.json                   # Backend dependencies
│   ├── server.js                      # Express app entry point, middleware, routes, DB boot & auto-seed
│   ├── config/
│   │   └── db.js                      # MongoDB connector with 2.5s timeout fallback to MongoMemoryServer
│   ├── models/                        # 9 Mongoose schemas (User, StudentProfile, Institution, Scholarship, Application, Document, Notification, Payment, VerificationLog)
│   ├── controllers/                   # Route business logic (auth, scholarship, application, verification, admin, document, notification)
│   ├── middleware/
│   │   ├── authMiddleware.js          # Bearer JWT verification & active-user check
│   │   ├── roleMiddleware.js          # Role authorization guard (`authorize(...roles)`)
│   │   ├── uploadMiddleware.js        # Multer disk storage (5 MB limit; jpg, jpeg, png, webp, pdf)
│   │   └── errorHandler.js            # Central Mongoose/Multer/CastError JSON error handler
│   ├── routes/                        # 7 Express route modules mounted under /api/*
│   ├── scripts/
│   │   └── seed.js                    # Seeds 4 institutions, 5 schemes, users, profiles, applications, payments, notifications
│   └── uploads/                       # Disk directory for uploaded student certificates
└── client/
    ├── index.html                     # HTML entry with Google Fonts & GIGW metadata
    ├── package.json                   # Frontend dependencies
    ├── tailwind.config.js             # Custom theme tokens
    ├── vite.config.js                 # Vite React plugin config
    └── src/
        ├── main.jsx                   # React DOM bootstrap wrapped with Redux Provider & BrowserRouter
        ├── App.jsx                    # Route table (Public, Student, Officer, Admin portals)
        ├── index.css                  # Tailwind directives & utility styles
        ├── services/api.js            # Axios instance (`http://localhost:5000/api`) with JWT header interceptor
        ├── store/
        │   ├── store.js               # Redux store combining 5 slices
        │   └── slices/                # authSlice, scholarshipSlice, applicationSlice, notificationSlice, adminSlice
        ├── layouts/                   # PublicLayout.jsx, DashboardLayout.jsx
        ├── components/common/         # Navbar, Footer, Sidebar, ProtectedRoute, StatusBadge, LoadingSpinner, IncomeVerificationWidget
        └── pages/
            ├── public/                # 11 public pages (Home, About, Scholarships, ScholarshipDetails, EligibilityChecker, ApplicationProcess, FAQs, Contact, Login, Register, Unauthorized)
            ├── student/               # 9 student pages (Dashboard, Profile, ApplicationForm, DocumentUpload, MyApplications, ApplicationDetails, ApplicationTracking, Notifications, PaymentStatus)
            ├── officer/               # 4 officer pages (Dashboard, ApplicationVerification, ApplicationReview, Reports)
            └── admin/                 # 9 admin pages (Dashboard, StudentManagement, InstitutionManagement, ScholarshipManagement, ApplicationManagement, OfficerManagement, ReportsAnalytics, NotificationManagement, SystemSettings)
```

---

## 6. DATABASE (MongoDB via Mongoose — 9 Collections)

1. **`users` (`User.js`)**
   - Fields: `_id` (ObjectId, PK), `name` (String, required), `email` (String, unique, lowercase, required), `password` (String, hashed via bcrypt, `select: false`), `role` (String enum: `student`, `institute_officer`, `district_officer`, `admin`, `super_admin`; default `student`), `mobile` (String), `district` (String), `state` (String, default `Madhya Pradesh`), `institution` (ObjectId FK → `Institution`), `profile` (ObjectId FK → `StudentProfile`), `isActive` (Boolean, default `true`), `createdAt`, `updatedAt`.
2. **`studentprofiles` (`StudentProfile.js`)**
   - Fields: `_id` (PK), `user` (ObjectId FK → `User`, unique, required), `aadhaarNumber` (String), `category` (String, default `ST`), `subTribe` (String, default `Gond`), `casteCertificateNo`, `casteCertificateIssueDate` (Date), `casteCertificateIssuingAuthority`, `dateOfBirth` (Date), `gender` (enum `Male`/`Female`/`Other`), `fatherName`, `motherName`, `familyAnnualIncome` (Number, default `0`), `incomeCertificateNo`, `rdNumber` (String), `incomeVerificationMethod` (enum `RD Number`/`Certificate Upload`/`Pending`), `incomeVerified` (Boolean, default `false`), `isBPLorEWS` (Boolean), `domicileState`, `domicileDistrict`, `currentAddress` (embedded), `permanentAddress` (embedded), `academicDetails` (array of embedded objects), `currentEnrollment` (embedded with `institution` FK → `Institution`), `bankDetails` (embedded with `isAadhaarLinked`), `isProfileComplete` (Boolean), timestamps.
3. **`institutions` (`Institution.js`)**
   - Fields: `_id` (PK), `name` (String, required), `code` (String, unique, required), `type` (enum), `category` (enum), `state` (required), `district` (required), `address`, `contactEmail`, `contactPhone`, `nodalOfficerName`, `isVerified` (Boolean), `isActive` (Boolean), timestamps.
4. **`scholarships` (`Scholarship.js`)**
   - Fields: `_id` (PK), `name` (required), `code` (String, unique, required), `ministry`, `description` (required), `category` (enum of 9 ST categories: `Pre-Matric`, `Post-Matric`, `Top Class Education`, `Fellowship`, `Overseas Studies`, `PVTG Special`, `Vocational & Skill`, `STEM & Hostel`, `Merit Incentive`), `educationLevel` ([String]), `financialBenefits` (`annualGrant`, `tuitionFeeCovered`, `maintenanceAllowance`, `booksAndStationery`, `description`), `eligibilityCriteria` (`targetCommunity`, `maxIncomeLimit`, `minPercentageRequired`, `applicableStates`, `conditions`), `requiredDocuments` ([String]), `applicationStartDate` (DateTime), `applicationDeadline` (DateTime, required), `academicYear` (default `2026-2027`), `isActive` (Boolean), timestamps.
5. **`applications` (`Application.js`)**
   - Fields: `_id` (PK), `applicationNumber` (String, unique, required, e.g., `ST-2026-84920`), `student` (ObjectId FK → `User`, required), `studentProfile` (ObjectId FK → `StudentProfile`), `scholarship` (ObjectId FK → `Scholarship`, required), `institution` (ObjectId FK → `Institution`), `academicYear`, `currentStep` (Number), `isDraft` (Boolean), `status` (enum: `Draft`, `Submitted`, `Under Institute Verification`, `Institute Verified`, `Under District Verification`, `District Verified`, `Correction Required`, `Approved`, `Rejected`, `Payment Processing`, `Disbursed`), `personalDetails`, `contactDetails`, `academicDetails`, `familyDetails`, `bankDetails` (embedded objects), `documents` ([ObjectId] FK → `Document`), `timeline` (array of embedded audit events), `officerRemarks`, `assignedOfficer` (ObjectId FK → `User`), `amountApproved` (Number), `disbursementStatus` (enum), `submittedAt` (Date), `approvedAt` (Date), timestamps.
6. **`documents` (`Document.js`)**
   - Fields: `_id` (PK), `student` (ObjectId FK → `User`, required), `application` (ObjectId FK → `Application`), `documentType` (enum of 10 certificate types, required), `fileName` (required), `filePath` (required), `fileSize` (Number), `mimeType` (String), `status` (enum: `Uploaded`, `Pending Verification`, `Verified`, `Rejected`), `verifiedBy` (ObjectId FK → `User`), `remarks`, timestamps.
7. **`verificationlogs` (`VerificationLog.js`)**
   - Fields: `_id` (PK), `application` (ObjectId FK → `Application`, required), `officer` (ObjectId FK → `User`, required), `officerRole` (enum), `stage` (required), `action` (enum: `Approve`, `Approved`, `Reject`, `Rejected`, `Correction Requested`, `Correction Required`, `Forwarded`, `Remark Added`), `remarks` (required), `deficiencyFields` ([String]), `verifiedDocuments` (array referencing `Document`), timestamps.
8. **`payments` (`Payment.js`)**
   - Fields: `_id` (PK), `application` (ObjectId FK → `Application`, required), `student` (ObjectId FK → `User`, required), `scholarship` (ObjectId FK → `Scholarship`, required), `amount` (Number, required), `pfmsTransactionId` (String, unique, required), `bankAccountNumber` (required), `ifscCode` (required), `bankName`, `disbursementDate` (Date), `academicYear`, `status` (enum: `Initiated`, `Processing`, `Success`, `Failed`), `remarks`, timestamps.
9. **`notifications` (`Notification.js`)**
   - Fields: `_id` (PK), `recipient` (ObjectId FK → `User`, required), `title` (required), `message` (required), `type` (enum: `info`, `success`, `warning`, `action_required`), `link`, `application` (ObjectId FK → `Application`), `isRead` (Boolean, default `false`), timestamps.

---

## 7. ROUTES / API ENDPOINTS / PAGES

### Backend REST APIs (`http://localhost:5000/api`)
- **Health:** `GET /api/health` (Public) — returns server status, system name, version, timestamp.
- **Auth (`/api/auth`):**
  - `POST /api/auth/register` (Public) — Input: `{ name, email, password, mobile, state, district, subTribe, aadhaarNumber }` (strictly assigns `role: 'student'`) → Output: `201` `{ success, message, user }` (no auto-login token; redirects to `/login`).
  - `POST /api/auth/login` (Public) — Input: `{ email, password }` → Output: `200` `{ token, user }`.
  - `GET /api/auth/me` (Private) — Header `Bearer <token>` → Output: `200` `{ user }`.
  - `PUT /api/auth/profile` (Private) — Input: `{ userUpdates, profileUpdates }` → Output: `200` `{ user }`.
  - `GET /api/auth/demo-credentials` (Public) — Output: `200` `{ credentials }` (5 demo accounts).
- **Scholarships (`/api/scholarships`):**
  - `GET /api/scholarships` (Public) — Query: `search, category, educationLevel, maxIncome, sort` → Output: `{ count, scholarships }` (9 ST schemes with `applicationStartDate` & `applicationDeadline`).
  - `GET /api/scholarships/:id` (Public) — Output: `{ scholarship }`.
  - `POST /api/scholarships/verify-income` (Public) — Input: `{ rdNumber }` OR multipart `certificate` → Output: `{ verification: { verified, method, rdNumber, certificateNo, annualIncome, casteCategory: 'ST', issuingAuthority, verificationSource } }`.
  - `POST /api/scholarships/check-eligibility` (Public) — Input: `{ category: 'ST', familyIncome, percentage, educationLevel, state }` (rejects non-ST) → Output: `{ eligibleCount, totalEvaluated, results }`.
  - `POST /api/scholarships` (`admin`, `super_admin`) — Creates scheme.
  - `PUT /api/scholarships/:id` (`admin`, `super_admin`) — Updates scheme.
  - `DELETE /api/scholarships/:id` (`admin`, `super_admin`) — Soft-deactivates scheme (`isActive: false`).
- **Applications (`/api/applications`):**
  - `POST /api/applications/save-draft` (`student`) — Creates/updates draft application.
  - `POST /api/applications/:id/submit` (`student`) — Attaches documents, sets status `Under Institute Verification`, creates timeline & notification.
  - `GET /api/applications/my` (`student`) — Lists student's own applications.
  - `GET /api/applications/payments/my` (`student`) — Lists logged-in student's own `Payment` records from MongoDB.
  - `GET /api/applications/:id` (Private; `student` restricted to own record) — Returns populated application dossier.
  - `GET /api/applications/:id/tracking` (Private) — Returns `timeline` and `standardStages`.
- **Verification (`/api/verification` — `institute_officer`, `district_officer`, `admin`, `super_admin`):**
  - `GET /api/verification/queue` — Query: `status, schemeId, search` → Role-scoped application list.
  - `GET /api/verification/statistics` — Returns `{ pending, approved, rejected, total }` counts.
  - `POST /api/verification/:applicationId/action` — Input: `{ action, remarks, deficiencyFields }` → Updates application status, creates `VerificationLog`, notifies student, and creates `Payment` on district approval.
  - `PUT /api/verification/documents/:documentId` — Input: `{ status, remarks }` → Verifies/rejects individual document.
- **Documents (`/api/documents` — Private):**
  - `POST /api/documents/verify-income` — Input: `{ rdNumber }` OR multipart `certificate` → Auto-verifies income, saves `Document` (if uploaded), and updates `StudentProfile`.
  - `POST /api/documents/upload` — Multipart `document` file + `documentType`, optional `applicationId`.
  - `GET /api/documents/my` — Lists student's uploaded documents.
  - `DELETE /api/documents/:id` — Deletes DB record, physical file, and application link.
- **Notifications (`/api/notifications` — Private):**
  - `GET /api/notifications` — Returns `{ count, unreadCount, notifications }`.
  - `PUT /api/notifications/:id/read` — Marks notification read.
  - `PUT /api/notifications/read-all` — Marks all read.
  - `POST /api/notifications/broadcast` (`admin`, `super_admin`) — Input: `{ title, message, targetRole }` → Inserts notifications for matching users.
- **Admin (`/api/admin` — `admin`, `super_admin`):**
  - `GET /api/admin/analytics` — Summary KPIs + scheme/level/state aggregations + monthly trends.
  - `GET /api/admin/students` — Lists all student users with populated profiles.
  - `GET /api/admin/institutions`, `POST /api/admin/institutions` — List or create AISHE/DISE institutions.
  - `GET /api/admin/officers`, `POST /api/admin/officers` — List or provision officers.
  - `GET /api/admin/settings`, `PUT /api/admin/settings` — Read/update in-memory portal settings.

### Frontend Pages (`client/src/App.jsx` — 33 Route Definitions)
- **Public (11):** `/`, `/about`, `/scholarships`, `/scholarships/:id`, `/eligibility`, `/application-process`, `/faqs`, `/contact`, `/login`, `/register`, `/unauthorized`.
- **Student (11 routes, `student` role):** `/student/dashboard`, `/student/profile`, `/student/scholarships`, `/student/eligibility`, `/student/apply`, `/student/applications`, `/student/applications/:id`, `/student/applications/:id/tracking`, `/student/documents`, `/student/notifications`, `/student/payment-status`.
- **Officer (7 routes, `institute_officer`, `district_officer`, `admin`, `super_admin`):** `/officer/dashboard`, `/officer/verification`, `/officer/verification/:id`, `/officer/pending`, `/officer/approved`, `/officer/rejected`, `/officer/reports`.
- **Admin (9 routes, `admin`, `super_admin`):** `/admin/dashboard`, `/admin/students`, `/admin/institutions`, `/admin/scholarships`, `/admin/applications`, `/admin/officers`, `/admin/reports`, `/admin/notifications`, `/admin/settings`.

---

## 8. WORKFLOW / DATA FLOW

- **Student Flow:** Register on `/register` (clears any previous session) → Redirected to `/login` → Sign in with new credentials → Hydrate Redux `authSlice` & store JWT in `localStorage` (`tribal_token`) → Verify income automatically via RD Number or Certificate Upload in `Profile` / `EligibilityChecker` / `ApplicationForm` → Run ST-only Eligibility Checker across 9 schemes → Fill 8-step `ApplicationForm` (using only own profile data) → Upload certificates (`POST /api/documents/upload`) → Submit (`POST /api/applications/:id/submit`) → Track 6 stages via `/student/applications/:id/tracking` → Check live `/student/payment-status` (`GET /api/applications/payments/my`) → On Logout, `rootReducer` clears `localStorage` and resets all Redux slices.
- **Institute Officer Flow:** Login → `/officer/dashboard` → Open `/officer/verification` (`GET /api/verification/queue`) → Inspect dossier & documents (`/officer/verification/:id`) → Verify documents (`PUT /api/verification/documents/:documentId`) → Submit decision (`Approve` moves status to `Under District Verification`; `Correction Requested` unlocks student draft; `Reject` closes application) → `VerificationLog` & `Notification` created.
- **District Officer Flow:** Login → View `Institute Verified` / `Under District Verification` queue → Validate ST caste & income limits → Click `Approve` → Sets status `Approved`, records `amountApproved`, generates `Payment` record with `PFMS-ST-2026-XXXXXX`, writes `VerificationLog`, notifies student.
- **Admin / Super Admin Flow:** Login → `/admin/dashboard` (`GET /api/admin/analytics`) → Manage students, institutions, schemes, officers, circulars (`POST /api/notifications/broadcast`), and system settings (`PUT /api/admin/settings`).
- **Authentication & Security:** Passwords hashed via `bcryptjs` (`genSalt(10)`); JWT signed with `HS256` (`expiresIn: '30d'`); Axios attaches `Authorization: Bearer <token>`; `protect` middleware verifies signature and checks `user.isActive`; `authorize(...roles)` enforces RBAC; `ProtectedRoute` guards React routes; Multer enforces MIME/extension filter and 5 MB upload cap; no OTP/2FA is implemented.

---

## 9. ML / DATA DETAILS

- **NOT APPLICABLE / NOT FOUND:** The project is a rule-based e-Governance web application and does not use any machine learning, deep learning models, datasets, training loops, or evaluation metrics.

---

## 10. HOW TO RUN

### Setup & Run Commands
1. **Install dependencies** (from project root):
   - `npm run install:all` (or `cd server && npm install` and `cd client && npm install`)
2. **Start Backend API** (Terminal 1):
   - `cd server && npm run dev`
   - Runs at `http://localhost:5000` (`http://localhost:5000/api`). Automatically connects to local MongoDB (`mongodb://127.0.0.1:27017/tribal_scholarship_db`) or falls back to `mongodb-memory-server` and auto-seeds demo records.
3. **Start Frontend App** (Terminal 2):
   - `cd client && npm run dev`
   - Runs at `http://localhost:5173/`.
4. **Demo Login Accounts** (available as 1-click autofill buttons on `/login`):
   - Student: `student@tribal.gov.in` / `Password@123`
   - Institute Officer: `institute@college.edu.in` / `Password@123`
   - District Officer: `district@tribal.gov.in` / `Password@123`
   - State Admin: `admin@tribal.gov.in` / `Password@123`
   - Super Admin: `superadmin@tribal.gov.in` / `Password@123`

### Minimum Hardware & Software Requirements
- **Hardware:** Dual-core processor (Intel Core i3 or above; i5 recommended), 4 GB RAM minimum (8 GB recommended for Vite + Node + MongoMemoryServer), 2 GB free disk space.
- **Software:** Windows 10/11, Linux, or macOS; Node.js v18+ (v20.19.5 verified); npm v9+; modern web browser (Chrome/Edge/Firefox).

### Pages to Screenshot
1. Home Page (`/`) — open root URL.
2. Scholarship Directory (`/scholarships`) — click Scholarships in navbar.
3. Eligibility Checker (`/eligibility`) — enter ST, Income `150000`, Marks `78`, Undergraduate, evaluate.
4. Official Sign-In (`/login`) and Student Registration (`/register`).
5. Student Dashboard (`/student/dashboard`) — log in as Student.
6. Student Profile (`/student/profile`), 8-Step Application Form (`/student/apply`), Document Repository (`/student/documents`), Application Tracking (`/student/applications/:id/tracking`), Payment Status (`/student/payment-status`).
7. Officer Dashboard (`/officer/dashboard`), Verification Queue (`/officer/verification`), Dossier Review (`/officer/verification/:id`) — log in as Institute or District Officer.
8. Admin Dashboard (`/admin/dashboard`), Scholarship Management (`/admin/scholarships`), Institution Directory (`/admin/institutions`), Officer Governance (`/admin/officers`), System Settings (`/admin/settings`) — log in as Admin/Super Admin.

---

## 11. TESTING

- **Existing Test Files:** NOT FOUND (`server/package.json` `"test"` script returns `"Error: no test specified"` and no `*.test.*` / `*.spec.*` files exist).
- **Suggested Test Cases (15):**

| ID | Scenario | Input | Expected Result |
| :--- | :--- | :--- | :--- |
| TC-01 | Valid Student Registration & Redirect | Unique email, name, password (≥6 chars), sub-tribe | HTTP 201, `User` (`student`) & `StudentProfile` created, redirected to `/login` with no prior session retained |
| TC-02 | Duplicate Email Registration | Existing email `student@tribal.gov.in` | HTTP 400 `"An account with this email address already exists."` |
| TC-03 | Valid Login | Newly created credentials or `student@tribal.gov.in` + `Password@123` | HTTP 200, JWT returned, redirected to `/student/dashboard` showing only own data |
| TC-04 | Invalid Password Login | `student@tribal.gov.in` + wrong password | HTTP 401 `"Invalid credentials. Incorrect password."` |
| TC-05 | Logout & Cross-Student Session Isolation | Student A logs out, Student B logs in | `localStorage` & all Redux slices reset; Student B sees only own profile, applications, and payments |
| TC-06 | Protected Route Unauthenticated | Request `GET /api/applications/my` with no token | HTTP 401 `"Access denied. Authentication token not provided."` |
| TC-07 | Role-Based Access Violation | Student token calling `GET /api/admin/analytics` | HTTP 403 `"Forbidden. Role 'student' is not authorized..."` |
| TC-08 | ST-Only Eligibility Evaluation | Category `ST`, RD `RD-MP-2026-11029` (₹1,20,000), Marks `78`, `Undergraduate` | Non-ST options absent in UI (API rejects non-ST with 400); eligible ST schemes returned with date & time |
| TC-09 | Automatic Income Verification (RD & Cert) | Enter `RD-MP-2026-11029` OR upload Income/Caste PDF | Auto-fetches verified income (`₹1,20,000`) & issuing authority without manual typing |
| TC-10 | Save Draft & Prevent Duplicate Active App | Save draft for valid `scholarshipId`, then save again without `applicationId` | First returns HTTP 200 Draft (`ST-2026-XXXXX`); second returns HTTP 400 active application error |
| TC-11 | Document Upload Validation | Upload 1 MB `.pdf` with `documentType: 'ST Caste Certificate'` | HTTP 201, file saved to `server/uploads/`, `Document` created |
| TC-12 | Unsupported File Type Upload | Upload `.exe` or >5 MB file to `/api/documents/upload` | Rejected by Multer filter/size limit with HTTP 400 error |
| TC-13 | Application Submission | `POST /api/applications/:id/submit` on draft | Status changes to `Under Institute Verification`, timeline & notification added |
| TC-14 | Institute Officer Approval | Institute officer sends `Approve` + remarks | Status moves to `Under District Verification`, `VerificationLog` created |
| TC-15 | District Officer Approval & Payment | District officer sends `Approve` + remarks | Status becomes `Approved`, `Payment` created with `PFMS-ST-2026-XXXXXX` visible on `/student/payment-status` |
| TC-16 | Deficiency / Correction Flow | Officer sends `Correction Requested` + `deficiencyFields` | Status becomes `Correction Required`, student receives `action_required` notification |

---

## 12. LIMITATIONS AND FUTURE ENHANCEMENTS

### Visible Limitations in Code
1. **In-Memory System Settings:** `systemSettings` in `server/controllers/adminController.js` is stored in a module-level variable instead of MongoDB, so changes reset when the Node server restarts.
2. **Simulated External Integrations:** RD Number / e-District income lookup, UIDAI Aadhaar verification, DigiLocker document fetch, PFMS ABPS settlement, SMS alerts, and the JAGO chatbot (proposed in `syno.pdf`) are simulated or not yet connected to live government APIs.
3. **Ephemeral In-Memory DB Fallback:** When local MongoDB is absent, `mongodb-memory-server` runs in RAM and resets on server restart.
4. **No Automated Test Suite:** No unit or integration test suite is currently implemented.

### Realistic Future Enhancements
1. Persist `SystemSettings` in a MongoDB collection.
2. Integrate live e-District RD APIs, OCR extraction, DigiLocker, UIDAI e-KYC, PFMS webhook callbacks, and SMS/email gateways.
3. Implement the JAGO multilingual chatbot and mobile app client (Flutter/React Native) described in the project synopsis.
4. Add automated Jest/Supertest API tests and React Testing Library UI tests.

---

## 13. DIAGRAM FACTS

- **Context Diagram:** External Entities: ST Student, Institute Nodal Officer, District Welfare Officer, State/Super Administrator; Central Process: Integrated Scholarship Management System for Tribal Students; Data Stores: MongoDB (`users`, `studentprofiles`, `institutions`, `scholarships`, `applications`, `documents`, `verificationlogs`, `payments`, `notifications`) and Local File Storage (`server/uploads/`).
- **System Architecture:** Presentation Tier (React 19 + Vite + Redux Toolkit + Tailwind CSS + Chart.js) ↔ HTTP/REST + JWT Bearer (`axios`) ↔ Application Tier (Express 5 Server, `authMiddleware`, `roleMiddleware`, `uploadMiddleware`, 7 Route/Controller modules) ↔ Data Tier (Mongoose ODM → MongoDB / `MongoMemoryServer`, plus Multer Disk Storage).
- **Use Case Diagram:** Actors: Student (Register/Login, Manage Profile, Check Eligibility, Apply 8-Step Form, Upload Documents, Track Application, View Notifications/Payments), Institute Officer (View Queue, Verify Documents, Approve/Reject/Request Correction, View Reports), District Officer (Review Institute-Verified Queue, Sanction/Approve Payment, Reject/Request Correction), Admin/Super Admin (Analytics Dashboard, Manage Students/Institutions/Schemes/Officers, Broadcast Notifications, System Settings).
- **Activity Diagram (Main Lifecycle):** Student Registers & Updates Profile → Runs Eligibility Checker → Saves 8-Step Draft & Uploads Certificates → Submits Application (`Under Institute Verification`) → Institute Officer Reviews (`Approve` → `Under District Verification`, or `Correction Requested` → Student Resubmits, or `Reject` → End) → District Officer Reviews (`Approve` → `Approved` + `Payment` Record Generated → Disbursed).
- **ER Diagram Entities & Relationships:** `User` (1:1) `StudentProfile`; `User` (1:N) `Application`; `User` (1:N) `Document`; `User` (1:N) `Notification`; `Institution` (1:N) `User`; `Institution` (1:N) `Application`; `Scholarship` (1:N) `Application`; `Application` (1:N) `Document`; `Application` (1:N) `VerificationLog`; `Application` (1:1/1:N) `Payment`.

---

## Items Not Found / Could Not Be Determined from Codebase
- HOD Name, Principal Name, Guide Designation, Course/Subject Code, Declaration Date, and exact viva test execution outcomes (to be filled in Section A / Chapter 6 of the final report).
- Automated test coverage / test runner logs (`NOT FOUND`).
- ML/AI model metrics (`NOT APPLICABLE` — non-ML project).
