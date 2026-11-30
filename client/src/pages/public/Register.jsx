import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, logout, clearAuthError } from '../../store/slices/authSlice';
import {
  Award,
  Lock,
  Mail,
  User,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  MapPin,
  GraduationCap,
} from 'lucide-react';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobile: '',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    subTribe: 'Gond',
    aadhaarNumber: '',
  });

  const [validationError, setValidationError] = useState('');

  // Clear any prior user session when starting a new registration
  useEffect(() => {
    dispatch(logout());
    dispatch(clearAuthError());
  }, [dispatch]);

  const subTribes = [
    'Gond',
    'Bhil / Bhilala',
    'Santhal',
    'Munda',
    'Oraon / Kurukh',
    'Baiga (PVTG)',
    'Sahariya (PVTG)',
    'Bharia (PVTG)',
    'Korku',
    'Halba',
    'Meena',
    'Bodo',
    'Khasi',
    'Garo',
    'Other Notified ST',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (formData.password !== formData.confirmPassword) {
      setValidationError('Password and Confirm Password must match.');
      return;
    }

    if (formData.password.length < 6) {
      setValidationError('Password must be at least 6 characters.');
      return;
    }

    dispatch(
      registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        mobile: formData.mobile,
        state: formData.state,
        district: formData.district,
        subTribe: formData.subTribe,
        aadhaarNumber: formData.aadhaarNumber,
        role: 'student',
      })
    ).then((action) => {
      if (registerUser.fulfilled.match(action)) {
        navigate('/login', {
          replace: true,
          state: {
            registeredEmail: formData.email,
            registeredMessage: 'Registration successful! Please sign in with your newly created credentials.',
          },
        });
      }
    });
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0b2545] text-amber-400 shadow-md">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545]">
            ST Student Portal Registration
          </h2>
          <p className="text-xs text-slate-500">
            Create an official candidate profile for academic year 2026-2027 to access central tribal scholarships.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          {(error || validationError) && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{validationError || error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Full Name (As per 10th / Aadhaar) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Gond"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="student@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  />
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Mobile Number (Aadhaar Linked) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit mobile"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Aadhaar Number */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Aadhaar Number (UIDAI) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="XXXX-XXXX-XXXX"
                  value={formData.aadhaarNumber}
                  onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>

              {/* Sub-Tribe */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Scheduled Tribe (ST) Sub-Community <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.subTribe}
                  onChange={(e) => setFormData({ ...formData, subTribe: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium focus:ring-2 focus:ring-[#0b2545] focus:outline-none bg-white"
                >
                  {subTribes.map((tribe) => (
                    <option key={tribe} value={tribe}>
                      {tribe}
                    </option>
                  ))}
                </select>
              </div>

              {/* State */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Domicile State <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium focus:ring-2 focus:ring-[#0b2545] focus:outline-none bg-white"
                >
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Jharkhand">Jharkhand</option>
                  <option value="Odisha">Odisha</option>
                  <option value="Chhattisgarh">Chhattisgarh</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Assam">Assam</option>
                  <option value="Other">Other State</option>
                </select>
              </div>

              {/* Password */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Create Password <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  placeholder="Min 6 characters"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Confirm Password <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  placeholder="Re-type password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
              <strong>Declaration:</strong> I solemnly affirm that I belong to the Scheduled Tribe (ST) category and hold a valid Caste Certificate. Any false declaration shall attract disqualification and legal liability under Government of India guidelines.
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3 rounded-xl transition-all shadow-md text-xs"
            >
              {isLoading ? 'Creating Student Profile...' : 'Complete Official Registration & Proceed'}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            <span>Already registered? </span>
            <Link to="/login" className="text-[#0b2545] font-bold hover:underline">
              Sign In Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
