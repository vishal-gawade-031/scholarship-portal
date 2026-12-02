import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearAuthError } from '../../store/slices/authSlice';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  Building,
  GraduationCap,
} from 'lucide-react';

export default function Login() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.registeredEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState(null);
  const registeredMessage = location.state?.registeredMessage || '';

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch, activeTab]);

  useEffect(() => {
    if (isAuthenticated && user) {
      const from = location.state?.from?.pathname;
      if (from) {
        navigate(from, { replace: true });
      } else {
        if (user.role === 'student') navigate('/student/dashboard');
        else if (user.role === 'institute_officer' || user.role === 'district_officer')
          navigate('/officer/dashboard');
        else if (user.role === 'admin' || user.role === 'super_admin') navigate('/admin/dashboard');
      }
    }
  }, [isAuthenticated, user, navigate, location]);

  const demoAccounts = {
    student: {
      role: 'student',
      title: 'ST Student (Applicant)',
      email: 'student@tribal.gov.in',
      password: 'Password@123',
      badge: 'Rahul Gond (ST Applicant)',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-300',
    },
    sc_student: {
      role: 'student',
      title: 'SC Student (Applicant)',
      email: 'scstudent@socialjustice.gov.in',
      password: 'Password@123',
      badge: 'Priya Kamble (SC Applicant)',
      color: 'bg-indigo-50 text-indigo-800 border-indigo-300',
    },
    institute_officer: {
      role: 'institute_officer',
      title: 'College Nodal Officer',
      email: 'institute@college.edu.in',
      password: 'Password@123',
      badge: 'Dr. Ramesh Sharma (MANIT Desk)',
      color: 'bg-blue-50 text-blue-800 border-blue-300',
    },
    district_officer: {
      role: 'district_officer',
      title: 'District Welfare Officer',
      email: 'district@tribal.gov.in',
      password: 'Password@123',
      badge: 'Pooja Verma (Bhopal DWO)',
      color: 'bg-purple-50 text-purple-800 border-purple-300',
    },
    admin: {
      role: 'admin',
      title: 'Scholarship Administrator',
      email: 'admin@tribal.gov.in',
      password: 'Password@123',
      badge: 'Rajesh Kumar (State Clearinghouse)',
      color: 'bg-amber-50 text-amber-800 border-amber-300',
    },
    super_admin: {
      role: 'super_admin',
      title: 'Super Administrator',
      email: 'superadmin@tribal.gov.in',
      password: 'Password@123',
      badge: 'Shri A. K. Munda (Principal Secy)',
      color: 'bg-rose-50 text-rose-800 border-rose-300',
    },
  };

  const handleSelectTab = (tabKey) => {
    setActiveTab(tabKey);
    const demo = demoAccounts[tabKey];
    if (demo) {
      setEmail(demo.email);
      setPassword(demo.password);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6">
        {/* Top Branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0b2545] text-amber-400 shadow-md">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545]">
            Official Portal Sign-In
          </h2>
          <p className="text-xs text-slate-500">
            Unified authentication gateway for Scheduled Tribe applicants and nodal scrutiny officers.
          </p>
        </div>

        {/* Demo Roles Quick Selector (Essential for Viva Defense) */}
        <div className="bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200 grid grid-cols-5 gap-1 text-[11px] font-semibold text-center">
          <button
            type="button"
            onClick={() => handleSelectTab('student')}
            className={`py-2 px-1 rounded-xl transition-all ${
              activeTab === 'student' ? 'bg-[#0b2545] text-white shadow-sm' : 'text-slate-600 hover:bg-white'
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => handleSelectTab('institute_officer')}
            className={`py-2 px-1 rounded-xl transition-all ${
              activeTab === 'institute_officer' ? 'bg-[#0b2545] text-white shadow-sm' : 'text-slate-600 hover:bg-white'
            }`}
          >
            College
          </button>
          <button
            type="button"
            onClick={() => handleSelectTab('district_officer')}
            className={`py-2 px-1 rounded-xl transition-all ${
              activeTab === 'district_officer' ? 'bg-[#0b2545] text-white shadow-sm' : 'text-slate-600 hover:bg-white'
            }`}
          >
            District
          </button>
          <button
            type="button"
            onClick={() => handleSelectTab('admin')}
            className={`py-2 px-1 rounded-xl transition-all ${
              activeTab === 'admin' ? 'bg-[#0b2545] text-white shadow-sm' : 'text-slate-600 hover:bg-white'
            }`}
          >
            Admin
          </button>
          <button
            type="button"
            onClick={() => handleSelectTab('super_admin')}
            className={`py-2 px-1 rounded-xl transition-all ${
              activeTab === 'super_admin' ? 'bg-[#0b2545] text-white shadow-sm' : 'text-slate-600 hover:bg-white'
            }`}
          >
            Super
          </button>
        </div>

        {/* Role Demo Callout Badge */}
        {activeTab && demoAccounts[activeTab] && (
          <div className={`p-3 rounded-xl border text-xs flex items-center justify-between ${demoAccounts[activeTab].color}`}>
            <div className="flex items-center space-x-2">
              <UserCheck className="w-4 h-4" />
              <span>
                <strong>Active Persona:</strong> {demoAccounts[activeTab].badge}
              </span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">Demo Ready</span>
          </div>
        )}

        {/* Main Form Card */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          {registeredMessage && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-2 text-emerald-800 text-xs">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{registeredMessage}</span>
            </div>
          )}

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Registered Email ID / Official Login
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  placeholder="name@tribal.gov.in"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] pt-1">
              <span className="text-slate-500 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>256-Bit SSL Encrypted</span>
              </span>
              <span className="text-[#0b2545] font-semibold cursor-pointer hover:underline">
                Forgot Credentials?
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3 rounded-xl transition-all shadow-md text-xs flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <span>Verifying Credentials...</span>
              ) : (
                <span>Sign In {activeTab && demoAccounts[activeTab] ? `as ${demoAccounts[activeTab].title}` : 'to Portal'}</span>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            <span>New ST Student Applicant? </span>
            <Link to="/register" className="text-[#0b2545] font-bold hover:underline">
              Create New Registration
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
