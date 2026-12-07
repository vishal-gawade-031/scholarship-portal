import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../../store/slices/authSlice';
import {
  LayoutDashboard,
  User,
  GraduationCap,
  FileCheck,
  FolderLock,
  Bell,
  CreditCard,
  FileText,
  Building2,
  Users,
  Award,
  Settings,
  BarChart3,
  CheckCircle2,
  Clock,
  XCircle,
  LogOut,
  HelpCircle,
  PlusCircle,
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login', { replace: true });
  };

  const getRoleLabel = () => {
    switch (user?.role) {
      case 'student':
        return 'Tribal Student';
      case 'institute_officer':
        return 'Institute Nodal Officer';
      case 'district_officer':
        return 'District Welfare Officer';
      case 'admin':
        return 'State Administrator';
      case 'super_admin':
        return 'Super Administrator';
      default:
        return 'Officer';
    }
  };

  const studentLinks = [
    { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { name: 'My Profile', path: '/student/profile', icon: User },
    { name: 'Scholarship Schemes', path: '/student/scholarships', icon: GraduationCap },
    { name: 'Eligibility Checker', path: '/student/eligibility', icon: CheckCircle2 },
    { name: 'Apply for Scholarship', path: '/student/apply', icon: PlusCircle },
    { name: 'My Applications', path: '/student/applications', icon: FileText },
    { name: 'My Documents', path: '/student/documents', icon: FolderLock },
    { name: 'Notifications', path: '/student/notifications', icon: Bell, badge: unreadCount },
    { name: 'Payment / DBT Status', path: '/student/payment-status', icon: CreditCard },
  ];

  const officerLinks = [
    { name: 'Officer Dashboard', path: '/officer/dashboard', icon: LayoutDashboard },
    { name: 'Verification Queue', path: '/officer/verification', icon: FileCheck },
    { name: 'Pending Review', path: '/officer/pending', icon: Clock },
    { name: 'Approved Applications', path: '/officer/approved', icon: CheckCircle2 },
    { name: 'Rejected Applications', path: '/officer/rejected', icon: XCircle },
    { name: 'Verification Reports', path: '/officer/reports', icon: BarChart3 },
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Student Directory', path: '/admin/students', icon: Users },
    { name: 'Institution Registry', path: '/admin/institutions', icon: Building2 },
    { name: 'Scholarship Schemes', path: '/admin/scholarships', icon: Award },
    { name: 'Application Manager', path: '/admin/applications', icon: FileText },
    { name: 'Officer Management', path: '/admin/officers', icon: Users },
    { name: 'Reports & Analytics', path: '/admin/reports', icon: BarChart3 },
    { name: 'Notification Broadcast', path: '/admin/notifications', icon: Bell },
    { name: 'System Settings', path: '/admin/settings', icon: Settings },
  ];

  let currentLinks = studentLinks;
  if (user?.role === 'institute_officer' || user?.role === 'district_officer') {
    currentLinks = officerLinks;
  } else if (user?.role === 'admin' || user?.role === 'super_admin') {
    currentLinks = adminLinks;
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
        ></div>
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#07182c] text-slate-300 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-[#0b2545] p-2 flex items-center justify-center text-amber-400 border border-amber-500/20">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="font-heading font-bold text-white text-sm leading-tight">
                Tribal Scholarship
              </p>
              <p className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">
                {getRoleLabel()}
              </p>
            </div>
          </div>
        </div>

        {/* User Card */}
        <div className="p-4 mx-3 my-3 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center space-x-3">
          <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-sm">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
            {user?.role === 'student' && user?.district && (
              <span className="inline-block mt-0.5 text-[9px] bg-slate-700 text-amber-300 px-1.5 py-0.2 rounded font-mono">
                {user?.district} (ST)
              </span>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 text-xs">
          <p className="px-3 py-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            Navigation Menu
          </p>

          {currentLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => onClose && onClose()}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-lg font-medium transition-all ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`
                }
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </div>
                {item.badge > 0 && (
                  <span className="bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Sidebar Footer / Sign out */}
        <div className="p-3 border-t border-slate-800 space-y-1 text-xs">
          <NavLink
            to="/contact"
            className="flex items-center space-x-3 px-3 py-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/50"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Help & Grievance</span>
          </NavLink>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 rounded-lg transition-colors text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
