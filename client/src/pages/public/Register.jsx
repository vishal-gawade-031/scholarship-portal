import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout, clearAuthError } from '../../store/slices/authSlice';
import { Award, ArrowRight, ShieldCheck, Users, CheckCircle2 } from 'lucide-react';

export default function Register() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(logout());
    dispatch(clearAuthError());
  }, [dispatch]);

  return (
    <div className="min-h-[82vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0b2545] text-amber-400 shadow-md">
            <Award className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
            Student Scholarship Registration
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Select your constitutional category below to open the dedicated registration form with document verification and personalized scholarship matching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* SC Registration Option */}
          <div className="bg-white rounded-3xl border-2 border-indigo-200 hover:border-[#0b2545] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-[11px] font-bold uppercase tracking-wider">
                  Category: SC
                </span>
                <Users className="w-6 h-6 text-indigo-700" />
              </div>
              <h2 className="text-xl font-heading font-extrabold text-[#0b2545]">
                Scheduled Caste (SC) Student Registration
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                For Scheduled Caste students applying to Central & State scholarships including National Scholarship for SC Students and Post-Matric SC/ST schemes.
              </p>
              <ul className="space-y-1.5 text-[11px] text-slate-700 pt-1">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Manual Annual Family Income entry (₹)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>SC Caste Certificate & 4 mandatory documents</span>
                </li>
              </ul>
            </div>

            <Link
              to="/register/sc"
              className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3.5 px-5 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-sm transition-all"
            >
              <span>Register as SC Student</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* ST Registration Option */}
          <div className="bg-white rounded-3xl border-2 border-emerald-200 hover:border-[#0b2545] p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold uppercase tracking-wider">
                  Category: ST
                </span>
                <ShieldCheck className="w-6 h-6 text-emerald-700" />
              </div>
              <h2 className="text-xl font-heading font-extrabold text-[#0b2545]">
                Scheduled Tribe (ST) Student Registration
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                For Scheduled Tribe students applying to Ministry of Tribal Affairs & State schemes including Pre-Matric, Post-Matric, Top Class, and NFSHEST.
              </p>
              <ul className="space-y-1.5 text-[11px] text-slate-700 pt-1">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Manual Annual Family Income entry (₹)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>ST Caste / Tribe Certificate & 4 mandatory documents</span>
                </li>
              </ul>
            </div>

            <Link
              to="/register/st"
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 px-5 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-sm transition-all"
            >
              <span>Register as ST Student</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="text-center text-xs text-slate-500 pt-2">
          <span>Already have a registered student account? </span>
          <Link to="/login" className="text-[#0b2545] font-bold hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
}
