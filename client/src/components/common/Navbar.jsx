import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import {
  GraduationCap,
  Bell,
  Menu,
  X,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  Award,
  ChevronDown,
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'student') return '/student/dashboard';
    if (user.role === 'institute_officer' || user.role === 'district_officer') return '/officer/dashboard';
    if (user.role === 'admin' || user.role === 'super_admin') return '/admin/dashboard';
    return '/';
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'student':
        return 'ST Student';
      case 'institute_officer':
        return 'College Officer';
      case 'district_officer':
        return 'District Officer';
      case 'admin':
        return 'Administrator';
      case 'super_admin':
        return 'Super Admin';
      default:
        return 'User';
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About System', path: '/about' },
    { name: 'Scholarship Schemes', path: '/scholarships' },
    { name: 'Eligibility', path: '/eligibility' },
    { name: 'Application Process', path: '/application-process' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Tricolor Strip */}
      <div className="gov-tricolor-bar"></div>

      {/* Top Gov Header */}
      <div className="bg-[#07182c] text-slate-200 text-xs py-1.5 px-4 sm:px-8 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <span className="font-semibold tracking-wide text-amber-400 uppercase">
            Government of India
          </span>
          <span className="hidden sm:inline text-slate-500">•</span>
          <span className="hidden sm:inline text-slate-300">
            Ministry of Tribal Affairs (जनजातीय कार्य मंत्रालय)
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hidden md:inline text-slate-400">
            Toll-Free ST Helpline: <strong className="text-white font-mono">1800-11-7777</strong>
          </span>
          <div className="flex items-center space-x-1.5 bg-slate-800 px-2 py-0.5 rounded text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Academic Year 2026-27</span>
          </div>
        </div>
      </div>

      {/* Main Brand & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0b2545] to-[#133b5c] p-2.5 flex items-center justify-center shadow-md text-amber-400 group-hover:scale-105 transition-transform">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-heading font-extrabold text-xl text-[#0b2545] tracking-tight">
                  National Tribal Scholarship
                </span>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-300">
                  PORTAL
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium tracking-wide">
                Unified Portal for Scheduled Tribe Students & Welfare Officers
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#0b2545] bg-slate-100 font-semibold'
                      : 'text-slate-600 hover:text-[#0b2545] hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Auth Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-3">
                {/* Notification Bell */}
                <Link
                  to={user.role === 'student' ? '/student/notifications' : getDashboardPath()}
                  className="relative p-2 text-slate-600 hover:text-[#0b2545] hover:bg-slate-100 rounded-full transition-colors"
                  title="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                      {unreadCount}
                    </span>
                  )}
                </Link>

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center space-x-2.5 bg-slate-100 hover:bg-slate-200 py-1.5 px-3 rounded-full transition-colors border border-slate-200"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#0b2545] text-amber-300 flex items-center justify-center font-bold text-xs">
                      {user.name?.charAt(0) || 'U'}
                    </div>
                    <div className="text-left leading-tight hidden xl:block">
                      <p className="text-xs font-semibold text-slate-800 truncate max-w-[110px]">
                        {user.name}
                      </p>
                      <p className="text-[10px] text-emerald-700 font-medium">
                        {getRoleLabel(user.role)}
                      </p>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-xs text-slate-500">Signed in as</p>
                        <p className="text-sm font-semibold text-slate-900 truncate">{user.email}</p>
                        <span className="inline-block mt-1 bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded">
                          {getRoleLabel(user.role)}
                        </span>
                      </div>

                      <Link
                        to={getDashboardPath()}
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                      >
                        <LayoutDashboard className="w-4 h-4 text-slate-500" />
                        <span>My Dashboard</span>
                      </Link>

                      {user.role === 'student' && (
                        <Link
                          to="/student/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center space-x-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                        >
                          <UserIcon className="w-4 h-4 text-slate-500" />
                          <span>Student Profile</span>
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center space-x-2 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 font-medium text-left border-t border-slate-100 mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>

                <Link
                  to={getDashboardPath()}
                  className="bg-[#0b2545] hover:bg-[#133b5c] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
                >
                  Dashboard
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="bg-white border border-slate-300 hover:border-[#0b2545] text-slate-700 hover:text-[#0b2545] text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Official Login
                </Link>
                <Link
                  to="/register"
                  className="bg-[#0b2545] hover:bg-[#133b5c] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
                >
                  Student Registration
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            {isAuthenticated && (
              <Link
                to={getDashboardPath()}
                className="bg-[#0b2545] text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
              >
                Dashboard
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-4 border-t border-slate-200 space-y-2">
            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardPath()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full block text-center bg-[#0b2545] text-white font-semibold py-2.5 rounded-lg text-sm"
                >
                  Open Dashboard ({getRoleLabel(user?.role)})
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-center text-rose-600 border border-rose-200 font-semibold py-2 rounded-lg text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full block text-center border border-slate-300 text-slate-800 font-semibold py-2.5 rounded-lg text-sm"
                >
                  Official Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full block text-center bg-[#0b2545] text-white font-semibold py-2.5 rounded-lg text-sm shadow-sm"
                >
                  Student Registration
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
