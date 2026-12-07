import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateAccount, changePassword } from '../../store/slices/authSlice';
import {
  User,
  Settings,
  Lock,
  Save,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

export default function AccountSettings() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [accountForm, setAccountForm] = useState({
    name: user?.name || '',
    mobile: user?.mobile || '',
    state: user?.state || '',
    district: user?.district || '',
  });
  const [accountLoading, setAccountLoading] = useState(false);
  const [accountSuccess, setAccountSuccess] = useState('');
  const [accountError, setAccountError] = useState('');

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleAccountSubmit = async (e) => {
    e.preventDefault();
    setAccountError('');
    setAccountSuccess('');

    if (!accountForm.name.trim()) {
      setAccountError('Full Name cannot be empty.');
      return;
    }
    if (accountForm.mobile && !/^\d{10}$/.test(accountForm.mobile.trim())) {
      setAccountError('Mobile number must be exactly 10 digits.');
      return;
    }

    setAccountLoading(true);
    const result = await dispatch(
      updateAccount({
        name: accountForm.name.trim(),
        mobile: accountForm.mobile.trim(),
        state: accountForm.state.trim(),
        district: accountForm.district.trim(),
      })
    );
    setAccountLoading(false);

    if (updateAccount.fulfilled.match(result)) {
      setAccountSuccess('Account profile updated successfully.');
      setTimeout(() => setAccountSuccess(''), 4000);
    } else {
      setAccountError(result.payload || 'Failed to update account details.');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      setPasswordError('Please fill in all password fields.');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      setPasswordError('New password and Confirm Password do not match.');
      return;
    }

    setPasswordLoading(true);
    const result = await dispatch(
      changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      })
    );
    setPasswordLoading(false);

    if (changePassword.fulfilled.match(result)) {
      setPasswordSuccess('Password changed successfully.');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      setTimeout(() => setPasswordSuccess(''), 4000);
    } else {
      setPasswordError(result.payload || 'Failed to change password.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-wider">
            <Settings className="w-3.5 h-3.5" />
            <span>Account & Security</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-2">
            My Profile & Account Settings
          </h1>
          <p className="text-xs text-slate-500">
            Manage your registered identity details and update your portal password securely.
          </p>
        </div>

        {user?.role === 'student' && (
          <Link
            to="/student/profile"
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0b2545] hover:bg-[#133b5c] text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <span>Open Full Student Dossier</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* User Overview Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0b2545] text-amber-300 font-bold text-xl flex items-center justify-center shadow-sm">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-[#0b2545]">{user?.name}</h2>
            <p className="text-xs text-slate-500 flex items-center space-x-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>{user?.email}</span>
            </p>
            <div className="flex items-center space-x-2 mt-1.5">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase">
                {user?.role?.replace('_', ' ')}
              </span>
              {user?.category && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  Category: {user.category}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs text-emerald-700 font-semibold bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
          <ShieldCheck className="w-4 h-4" />
          <span>Active Authenticated Session</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Details Form */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <User className="w-4 h-4 text-[#0b2545]" />
            <h3 className="font-heading font-bold text-base text-[#0b2545]">Profile Information</h3>
          </div>

          {accountError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{accountError}</span>
            </div>
          )}

          {accountSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-2 text-emerald-800 text-xs">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{accountSuccess}</span>
            </div>
          )}

          <form onSubmit={handleAccountSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={accountForm.name}
                onChange={(e) => setAccountForm((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address (Read-Only)</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Mobile Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="tel"
                  maxLength={10}
                  value={accountForm.mobile}
                  onChange={(e) =>
                    setAccountForm((prev) => ({ ...prev, mobile: e.target.value.replace(/\D/g, '') }))
                  }
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">State</label>
                <div className="relative">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={accountForm.state}
                    onChange={(e) => setAccountForm((prev) => ({ ...prev, state: e.target.value }))}
                    className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">District</label>
                <input
                  type="text"
                  value={accountForm.district}
                  onChange={(e) => setAccountForm((prev) => ({ ...prev, district: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={accountLoading}
              className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-2 shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>{accountLoading ? 'Saving...' : 'Save Profile Changes'}</span>
            </button>
          </form>
        </div>

        {/* Change Password Form */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Lock className="w-4 h-4 text-[#0b2545]" />
            <h3 className="font-heading font-bold text-base text-[#0b2545]">Change Password</h3>
          </div>

          {passwordError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-2 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{passwordError}</span>
            </div>
          )}

          {passwordSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-2 text-emerald-800 text-xs">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{passwordSuccess}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Current Password</label>
              <input
                type="password"
                required
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                placeholder="Enter current password"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">New Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                placeholder="Minimum 6 characters"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={passwordForm.confirmNewPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({ ...prev, confirmNewPassword: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                placeholder="Re-enter new password"
              />
            </div>

            <button
              type="submit"
              disabled={passwordLoading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-2 shadow-sm"
            >
              <Lock className="w-4 h-4" />
              <span>{passwordLoading ? 'Updating...' : 'Update Password'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
