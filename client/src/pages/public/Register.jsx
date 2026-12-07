import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, clearAuthError, registerUser } from '../../store/slices/authSlice';
import {
  Award,
  ArrowRight,
  ShieldCheck,
  Users,
  CheckCircle2,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    category: 'ST',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    dispatch(logout());
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleChange = (field, value) => {
    setValidationError('');
    if (error) dispatch(clearAuthError());
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');
    setSuccessMsg('');

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMobile = formData.mobile.trim();

    if (!cleanName) {
      setValidationError('Full Name is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setValidationError('Please enter a valid Email Address.');
      return;
    }
    if (!/^\d{10}$/.test(cleanMobile)) {
      setValidationError('Mobile Number must be exactly 10 digits.');
      return;
    }
    if (formData.password.length < 6) {
      setValidationError('Password must be at least 6 characters long.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setValidationError('Password and Confirm Password do not match.');
      return;
    }

    const resultAction = await dispatch(
      registerUser({
        name: cleanName,
        email: cleanEmail,
        mobile: cleanMobile,
        category: formData.category,
        password: formData.password,
      })
    );

    if (registerUser.fulfilled.match(resultAction)) {
      setSuccessMsg('Account created successfully! Redirecting to Login...');
      setTimeout(() => {
        navigate('/login', {
          replace: true,
          state: {
            registeredEmail: cleanEmail,
            registeredMessage: 'Registration successful! Please sign in with your email and password.',
          },
        });
      }, 900);
    }
  };

  return (
    <div className="min-h-[85vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0b2545] text-amber-400 shadow-md">
            <Award className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
            Create New Portal Account
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Register with your personal details to access the National Tribal Scholarship Portal, or choose full SC/ST document registration below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Standard Registration Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-extrabold text-[#0b2545]">
                Student Account Registration
              </h2>
              <p className="text-xs text-slate-500">
                All fields are required. Your credentials are encrypted and stored securely.
              </p>
            </div>

            {(validationError || error) && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2 text-rose-800 text-xs">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{validationError || error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-2 text-emerald-800 text-xs">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Mobile Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.mobile}
                      onChange={(e) => handleChange('mobile', e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {['ST', 'SC'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleChange('category', cat)}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                        formData.category === cat
                          ? 'bg-[#0b2545] text-white border-[#0b2545]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat === 'ST' ? 'Scheduled Tribe (ST)' : 'Scheduled Caste (SC)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                      placeholder="Min 6 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Confirm Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                      placeholder="Re-enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3 rounded-xl transition-all shadow-md text-xs flex items-center justify-center space-x-2"
              >
                <span>{isLoading ? 'Creating Account...' : 'Register'}</span>
                {!isLoading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
              <span>Already have a registered account? </span>
              <Link to="/login" className="text-[#0b2545] font-bold hover:underline">
                Sign In Here
              </Link>
            </div>
          </div>

          {/* Existing Full Document Category Registration Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl border-2 border-emerald-200 hover:border-[#0b2545] p-6 shadow-sm transition-all space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold uppercase tracking-wider">
                  Full Dossier • ST
                </span>
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
              </div>
              <h3 className="text-base font-heading font-extrabold text-[#0b2545]">
                Scheduled Tribe (ST) Registration with Certificates
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Complete onboarding with annual family income and 5 mandatory ST verification documents.
              </p>
              <Link
                to="/register/st"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all"
              >
                <span>Open ST Document Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-3xl border-2 border-indigo-200 hover:border-[#0b2545] p-6 shadow-sm transition-all space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-[11px] font-bold uppercase tracking-wider">
                  Full Dossier • SC
                </span>
                <Users className="w-5 h-5 text-indigo-700" />
              </div>
              <h3 className="text-base font-heading font-extrabold text-[#0b2545]">
                Scheduled Caste (SC) Registration with Certificates
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Complete onboarding with annual family income and 5 mandatory SC verification documents.
              </p>
              <Link
                to="/register/sc"
                className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all"
              >
                <span>Open SC Document Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
