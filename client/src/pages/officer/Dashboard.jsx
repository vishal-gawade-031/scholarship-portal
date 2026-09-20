import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchVerificationQueue,
  fetchOfficerStats,
} from '../../store/slices/adminSlice';
import {
  FileCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Building,
  UserCheck,
  ArrowRight,
  ShieldCheck,
  Search,
  Filter,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function OfficerDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { queue, officerStats, isLoading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchOfficerStats());
    dispatch(fetchVerificationQueue());
  }, [dispatch]);

  const isInstituteOfficer = user?.role === 'institute_officer';

  return (
    <div className="space-y-8 pb-12">
      {/* Officer Welcome Header */}
      <div className="bg-gradient-to-r from-[#0b2545] via-[#133b5c] to-[#07182c] text-white rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center space-x-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-0.5 rounded-full text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {isInstituteOfficer
                ? 'College / Institute Nodal Scrutiny Desk'
                : 'District Tribal Welfare Verification Desk'}
            </span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight">
            Verification Officer Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Officer: <strong>{user?.name}</strong> • Jurisdiction:{' '}
            <strong>{isInstituteOfficer ? user?.institution?.name || 'MANIT Campus' : `${user?.district || 'Bhopal'} District`}</strong>
          </p>
        </div>

        <Link
          to="/officer/verification"
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md flex items-center space-x-2"
        >
          <span>Open Verification Queue</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Verification KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Pending Verification</p>
            <p className="text-2xl font-heading font-extrabold text-[#0b2545]">
              {officerStats?.pending || queue.length || 3}
            </p>
            <p className="text-[11px] text-amber-700 font-medium">Requires immediate action</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Approved & Forwarded</p>
            <p className="text-2xl font-heading font-extrabold text-emerald-700">
              {officerStats?.approved || 18}
            </p>
            <p className="text-[11px] text-emerald-700 font-medium">Forwarded to state level</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Rejected / Deficient</p>
            <p className="text-2xl font-heading font-extrabold text-rose-700">
              {officerStats?.rejected || 2}
            </p>
            <p className="text-[11px] text-rose-700 font-medium">Ineligible or counterfeit</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Handled</p>
            <p className="text-2xl font-heading font-extrabold text-[#0b2545]">
              {officerStats?.total || 23}
            </p>
            <p className="text-[11px] text-slate-400 font-medium">Current academic year</p>
          </div>
        </div>
      </div>

      {/* Priority Verification Queue Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-heading font-bold text-base text-[#0b2545]">
              Pending Verification Scrutiny Queue
            </h3>
            <p className="text-xs text-slate-500">
              Applications submitted by ST students awaiting institutional or district endorsement.
            </p>
          </div>
          <Link
            to="/officer/verification"
            className="text-xs font-semibold text-[#0b2545] hover:underline"
          >
            View Full Queue ({queue.length})
          </Link>
        </div>

        {isLoading ? (
          <LoadingSpinner text="Loading pending queue..." />
        ) : queue.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <p className="font-semibold text-slate-800">No applications pending verification in your desk queue!</p>
            <p>All submitted student dossiers have been processed.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Application ID</th>
                  <th className="p-3">Candidate Name</th>
                  <th className="p-3">Scholarship Scheme</th>
                  <th className="p-3">Institution</th>
                  <th className="p-3">Current Status</th>
                  <th className="p-3">Submission Date</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {queue.slice(0, 5).map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/60">
                    <td className="p-3 font-mono font-bold text-slate-900">
                      {app.applicationNumber}
                    </td>
                    <td className="p-3">
                      <p className="font-semibold text-slate-900">{app.student?.name}</p>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {app.personalDetails?.subTribe || 'ST'}
                      </span>
                    </td>
                    <td className="p-3">
                      <p className="font-semibold text-slate-800 leading-tight">
                        {app.scholarship?.name}
                      </p>
                      <span className="text-[10px] text-slate-400">
                        {app.scholarship?.category}
                      </span>
                    </td>
                    <td className="p-3 text-slate-700">
                      {app.institution?.name || 'MANIT Campus'}
                    </td>
                    <td className="p-3">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="p-3 text-slate-500 font-mono">
                      {new Date(app.updatedAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        to={`/officer/verification/${app._id}`}
                        className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-3 py-1.5 rounded-lg text-[11px] shadow-xs inline-flex items-center space-x-1"
                      >
                        <span>Scrutinize & Verify</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
