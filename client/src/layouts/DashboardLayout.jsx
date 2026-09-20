import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Sidebar from '../components/common/Sidebar';
import { logout } from '../store/slices/authSlice';
import { Menu, Bell, User as UserIcon, LogOut, ShieldCheck, Home } from 'lucide-react';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const getRoleBadge = () => {
    switch (user?.role) {
      case 'student':
        return { label: 'Scheduled Tribe Applicant', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'institute_officer':
        return { label: 'College Nodal Desk', color: 'bg-blue-100 text-blue-800 border-blue-300' };
      case 'district_officer':
        return { label: 'District Welfare Desk', color: 'bg-purple-100 text-purple-800 border-purple-300' };
      case 'admin':
        return { label: 'State Scholarship Administrator', color: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'super_admin':
        return { label: 'Ministry Super Admin', color: 'bg-rose-100 text-rose-800 border-rose-300' };
      default:
        return { label: 'Official', color: 'bg-slate-100 text-slate-800 border-slate-300' };
    }
  };

  const roleBadge = getRoleBadge();

  return (
    <div className="min-h-screen flex bg-slate-100/70 font-sans">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Dashboard Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
          <div className="gov-tricolor-bar"></div>
          <div className="px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            {/* Left Hamburger & Title */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:inline">
                  Portal Dashboard
                </span>
                <span className="text-slate-300 hidden sm:inline">/</span>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${roleBadge.color} flex items-center space-x-1`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 inline" />
                  {roleBadge.label}
                </span>
              </div>
            </div>

            {/* Right Quick Controls */}
            <div className="flex items-center space-x-3">
              {/* Home Link */}
              <Link
                to="/"
                className="text-xs text-slate-600 hover:text-[#0b2545] font-medium hidden md:flex items-center space-x-1 px-2.5 py-1.5 rounded-lg hover:bg-slate-100"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Public Portal</span>
              </Link>

              {/* Notifications */}
              <Link
                to={user?.role === 'student' ? '/student/notifications' : '#'}
                className="relative p-2 text-slate-600 hover:text-[#0b2545] hover:bg-slate-100 rounded-full transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>

              {/* User Avatar */}
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-full bg-[#0b2545] text-amber-300 font-bold flex items-center justify-center text-xs">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="hidden sm:block text-left text-xs leading-tight">
                  <p className="font-semibold text-slate-800 truncate max-w-[140px]">{user?.name}</p>
                  <p className="text-[10px] text-slate-500">{user?.role}</p>
                </div>
              </div>

              {/* Sign out */}
              <button
                onClick={handleLogout}
                className="text-slate-500 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Dynamic Outlet Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
