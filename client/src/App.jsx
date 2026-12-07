import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getMe, logout } from './store/slices/authSlice';
import { fetchNotifications } from './store/slices/notificationSlice';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public / Auth & Portal Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Scholarships from './pages/public/Scholarships';
import ScholarshipDetails from './pages/public/ScholarshipDetails';
import EligibilityChecker from './pages/public/EligibilityChecker';
import ApplicationProcess from './pages/public/ApplicationProcess';
import FAQs from './pages/public/FAQs';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import RegisterSC from './pages/public/RegisterSC';
import RegisterST from './pages/public/RegisterST';
import Unauthorized from './pages/public/Unauthorized';
import AccountSettings from './pages/public/AccountSettings';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import ApplicationForm from './pages/student/ApplicationForm';
import DocumentUpload from './pages/student/DocumentUpload';
import MyApplications from './pages/student/MyApplications';
import ApplicationDetails from './pages/student/ApplicationDetails';
import ApplicationTracking from './pages/student/ApplicationTracking';
import Notifications from './pages/student/Notifications';
import PaymentStatus from './pages/student/PaymentStatus';

// Officer Pages
import OfficerDashboard from './pages/officer/Dashboard';
import ApplicationVerification from './pages/officer/ApplicationVerification';
import ApplicationReview from './pages/officer/ApplicationReview';
import OfficerReports from './pages/officer/Reports';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import StudentManagement from './pages/admin/StudentManagement';
import InstitutionManagement from './pages/admin/InstitutionManagement';
import ScholarshipManagement from './pages/admin/ScholarshipManagement';
import ApplicationManagement from './pages/admin/ApplicationManagement';
import OfficerManagement from './pages/admin/OfficerManagement';
import ReportsAnalytics from './pages/admin/ReportsAnalytics';
import NotificationManagement from './pages/admin/NotificationManagement';
import SystemSettings from './pages/admin/SystemSettings';

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    // If token exists on load, verify and hydrate current session from backend
    if (localStorage.getItem('tribal_token')) {
      dispatch(getMe());
    }
  }, [dispatch]);

  useEffect(() => {
    // Load notifications whenever an authenticated user session is active
    if (isAuthenticated && user?._id) {
      dispatch(fetchNotifications());
    }
  }, [dispatch, isAuthenticated, user?._id]);

  useEffect(() => {
    const syncAuthFromStorage = () => {
      if (!localStorage.getItem('tribal_token')) {
        dispatch(logout());
      }
    };

    const handleUnauthorized = () => {
      dispatch(logout());
    };

    const handlePageShow = () => {
      if (!localStorage.getItem('tribal_token')) {
        dispatch(logout());
      }
    };

    window.addEventListener('storage', syncAuthFromStorage);
    window.addEventListener('tribal:unauthorized', handleUnauthorized);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.removeEventListener('storage', syncAuthFromStorage);
      window.removeEventListener('tribal:unauthorized', handleUnauthorized);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [dispatch]);

  return (
    <Routes>
      {/* Unauthenticated Auth Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/sc" element={<RegisterSC />} />
        <Route path="/register/st" element={<RegisterST />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Route>

      {/* Protected Main Portal Pages (All Authenticated Users) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/scholarships/:id" element={<ScholarshipDetails />} />
          <Route path="/eligibility" element={<EligibilityChecker />} />
          <Route path="/application-process" element={<ApplicationProcess />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<AccountSettings />} />
          <Route path="/account-settings" element={<AccountSettings />} />
        </Route>
      </Route>

      {/* Student Portal (Role: student) */}
      <Route element={<ProtectedRoute allowedRoles={['student']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/profile" element={<StudentProfile />} />
          <Route path="/student/scholarships" element={<Scholarships />} />
          <Route path="/student/eligibility" element={<EligibilityChecker />} />
          <Route path="/student/apply" element={<ApplicationForm />} />
          <Route path="/student/applications" element={<MyApplications />} />
          <Route path="/student/applications/:id" element={<ApplicationDetails />} />
          <Route path="/student/applications/:id/tracking" element={<ApplicationTracking />} />
          <Route path="/student/documents" element={<DocumentUpload />} />
          <Route path="/student/notifications" element={<Notifications />} />
          <Route path="/student/payment-status" element={<PaymentStatus />} />
        </Route>
      </Route>

      {/* Officer Portal (Role: institute_officer, district_officer, admin, super_admin) */}
      <Route
        element={
          <ProtectedRoute
            allowedRoles={['institute_officer', 'district_officer', 'admin', 'super_admin']}
          />
        }
      >
        <Route element={<DashboardLayout />}>
          <Route path="/officer/dashboard" element={<OfficerDashboard />} />
          <Route path="/officer/verification" element={<ApplicationVerification />} />
          <Route path="/officer/verification/:id" element={<ApplicationReview />} />
          <Route path="/officer/pending" element={<ApplicationVerification />} />
          <Route path="/officer/approved" element={<ApplicationVerification />} />
          <Route path="/officer/rejected" element={<ApplicationVerification />} />
          <Route path="/officer/reports" element={<OfficerReports />} />
        </Route>
      </Route>

      {/* Admin Portal (Role: admin, super_admin) */}
      <Route element={<ProtectedRoute allowedRoles={['admin', 'super_admin']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/students" element={<StudentManagement />} />
          <Route path="/admin/institutions" element={<InstitutionManagement />} />
          <Route path="/admin/scholarships" element={<ScholarshipManagement />} />
          <Route path="/admin/applications" element={<ApplicationManagement />} />
          <Route path="/admin/officers" element={<OfficerManagement />} />
          <Route path="/admin/reports" element={<ReportsAnalytics />} />
          <Route path="/admin/notifications" element={<NotificationManagement />} />
          <Route path="/admin/settings" element={<SystemSettings />} />
        </Route>
      </Route>

      {/* Fallback: redirect unknown paths cleanly */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
