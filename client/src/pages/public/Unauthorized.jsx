import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShieldAlert, ArrowLeft, Home, LogOut } from 'lucide-react';

export default function Unauthorized() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full text-center space-y-5 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-200">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-heading font-extrabold text-[#0b2545]">
            403 - Restricted Access
          </h1>
          <p className="text-xs text-slate-600 leading-relaxed">
            You do not have the necessary security authorization or institutional role to view this page.
          </p>
          {user && (
            <p className="text-[11px] text-slate-500 bg-slate-100 py-1.5 px-3 rounded-lg inline-block font-mono">
              Current Role: <strong>{user.role}</strong>
            </p>
          )}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to={
              user?.role === 'student'
                ? '/student/dashboard'
                : user?.role === 'admin'
                ? '/admin/dashboard'
                : user
                ? '/officer/dashboard'
                : '/'
            }
            className="bg-[#0b2545] hover:bg-[#133b5c] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center space-x-1.5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Go to My Dashboard</span>
          </Link>

          <Link
            to="/login"
            className="border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
          >
            Switch Account Role
          </Link>
        </div>
      </div>
    </div>
  );
}
