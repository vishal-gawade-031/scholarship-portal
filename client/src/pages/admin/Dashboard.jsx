import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminAnalytics } from '../../store/slices/adminSlice';
import {
  Users,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  CreditCard,
  Building2,
  Award,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { analytics, isLoading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAdminAnalytics());
  }, [dispatch]);

  if (isLoading || !analytics) {
    return <LoadingSpinner text="Computing state-level scholarship analytics..." />;
  }

  const { summary, charts, recentApplications } = analytics;

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#07182c] via-[#0b2545] to-[#133b5c] text-white rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center space-x-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-0.5 rounded-full text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>State Directorate • Ministry of Tribal Affairs</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight">
            State Administrative Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Real-time executive oversight of ST scholarship applications, institutional scrutiny, and DBT fund disbursement.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/scholarships"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5"
          >
            <Award className="w-4 h-4" />
            <span>Manage Schemes</span>
          </Link>
          <Link
            to="/admin/applications"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2.5 rounded-xl text-xs border border-white/20"
          >
            All Applications
          </Link>
        </div>
      </div>

      {/* KPI 6-Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold text-slate-500">Registered Students</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xl font-heading font-extrabold text-[#0b2545]">
            {summary.totalStudents.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-emerald-600 font-medium">+12% this week</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold text-slate-500">Total Applications</span>
            <FileText className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-xl font-heading font-extrabold text-[#0b2545]">
            {summary.totalApplications.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-slate-400 font-medium">AY 2026-2027</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold text-slate-500">Pending Review</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-xl font-heading font-extrabold text-amber-700">
            {summary.pendingVerification.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-amber-700 font-medium">In Officer Queues</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold text-slate-500">Approved Sanctions</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-heading font-extrabold text-emerald-700">
            {summary.approvedApplications.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-emerald-700 font-medium">92.4% Clearance</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold text-slate-500">Rejected Dossiers</span>
            <XCircle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-xl font-heading font-extrabold text-rose-700">
            {summary.rejectedApplications.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-rose-600 font-medium">Ineligible or fake</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold text-slate-500">Disbursed (DBT)</span>
            <CreditCard className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-base font-heading font-extrabold text-emerald-700 font-mono">
            ₹{(summary.totalDisbursedAmount / 10000000).toFixed(2)} Cr
          </p>
          <p className="text-[10px] text-emerald-700 font-medium">PFMS Direct Credit</p>
        </div>
      </div>

      {/* Visual Analytical Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Intake Trend */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-heading font-bold text-base text-[#0b2545]">
                Monthly Application Intake & Sanctions Trend
              </h3>
              <p className="text-xs text-slate-500">Cycle progression across academic months in 2026</p>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Peak Month: August 2026
            </span>
          </div>

          <div className="h-60 flex items-end justify-between gap-3 pt-6 px-2">
            {charts.monthlyTrend.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center space-y-2 h-full justify-end">
                <div className="w-full flex items-end justify-center space-x-1.5 h-44">
                  {/* Total Bar */}
                  <div
                    style={{ height: `${(m.applications / 1500) * 100}%` }}
                    className="w-4 sm:w-6 bg-[#0b2545] rounded-t-md relative group transition-all hover:bg-[#133b5c]"
                  >
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                      {m.applications}
                    </span>
                  </div>
                  {/* Approved Bar */}
                  <div
                    style={{ height: `${(m.approved / 1500) * 100}%` }}
                    className="w-4 sm:w-6 bg-emerald-500 rounded-t-md relative group transition-all hover:bg-emerald-600"
                  >
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-emerald-950 text-white text-[9px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                      {m.approved}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 font-semibold truncate max-w-[60px]">
                  {m.month.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-6 text-xs pt-2 border-t border-slate-100">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded bg-[#0b2545]"></span>
              <span className="text-slate-600">Total Applications Received</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500"></span>
              <span className="text-slate-600">Sanctioned & Approved</span>
            </div>
          </div>
        </div>

        {/* Scheme Breakdown */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3">
            Applications by Tribal Scheme
          </h3>

          <div className="space-y-3 text-xs">
            {charts.applicationsByScheme.map((item, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                <div className="flex justify-between items-center font-semibold text-slate-800">
                  <span className="truncate max-w-[180px]">{item._id}</span>
                  <span className="font-mono font-bold text-[#0b2545]">{item.count}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#0b2545] h-2 rounded-full"
                    style={{ width: `${Math.min(100, (item.count / 10) * 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Applications Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-heading font-bold text-base text-[#0b2545]">
              Recent State Scholarship Intake
            </h3>
            <p className="text-xs text-slate-500">Latest student filings across all districts and institutions</p>
          </div>
          <Link
            to="/admin/applications"
            className="text-xs font-semibold text-[#0b2545] hover:underline"
          >
            Manage All Applications →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Application ID</th>
                <th className="p-3">Candidate</th>
                <th className="p-3">Scholarship Scheme</th>
                <th className="p-3">Institution</th>
                <th className="p-3">Status</th>
                <th className="p-3">Received</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentApplications.map((app) => (
                <tr key={app._id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-mono font-bold text-slate-900">{app.applicationNumber}</td>
                  <td className="p-3">
                    <p className="font-semibold text-slate-900">{app.student?.name}</p>
                    <span className="text-[10px] text-slate-500">{app.student?.mobile}</span>
                  </td>
                  <td className="p-3 font-medium text-slate-800">{app.scholarship?.name}</td>
                  <td className="p-3 text-slate-600">{app.institution?.name || 'MANIT Bhopal'}</td>
                  <td className="p-3">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="p-3 text-slate-500 font-mono">
                    {new Date(app.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="p-3 text-right">
                    <Link
                      to={`/student/applications/${app._id}`}
                      className="text-xs font-semibold text-[#0b2545] hover:underline"
                    >
                      Inspect Dossier
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
