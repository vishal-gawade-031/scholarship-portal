import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVerificationQueue } from '../../store/slices/adminSlice';
import {
  FileCheck,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ApplicationVerification() {
  const dispatch = useDispatch();
  const { queue, isLoading } = useSelector((state) => state.admin);

  const [statusFilter, setStatusFilter] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchVerificationQueue({ status: statusFilter === 'all' ? '' : statusFilter }));
  }, [dispatch, statusFilter]);

  const filteredQueue = queue.filter((app) => {
    const term = searchTerm.toLowerCase();
    return (
      app.applicationNumber.toLowerCase().includes(term) ||
      app.student?.name.toLowerCase().includes(term) ||
      app.scholarship?.name.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Officer Scrutiny Clearinghouse
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Application Verification Desk
          </h1>
          <p className="text-xs text-slate-500">
            Scrutinize ST student documents, verify bonafide enrollment, and record formal endorsements.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'pending', label: 'Pending Verification' },
            { key: 'approved', label: 'Endorsed / Approved' },
            { key: 'rejected', label: 'Rejected Dossiers' },
            { key: 'all', label: 'All Applications' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all ${
                statusFilter === tab.key
                  ? 'bg-[#0b2545] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search candidate name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
          />
        </div>
      </div>

      {/* Queue List Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <LoadingSpinner text="Retrieving verification queue records..." />
        ) : filteredQueue.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500 space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <p className="font-semibold text-slate-800">No applications in this category.</p>
            <p>Queue is cleared for the selected filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">App ID</th>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">ST Community</th>
                  <th className="p-4">Scholarship Scheme</th>
                  <th className="p-4">Institution</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Submitted</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredQueue.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/60">
                    <td className="p-4 font-mono font-bold text-slate-900">
                      {app.applicationNumber}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-900">{app.student?.name}</p>
                      <span className="text-[10px] text-slate-500">{app.student?.email}</span>
                    </td>
                    <td className="p-4">
                      <span className="bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-bold">
                        {app.personalDetails?.subTribe || 'ST'}
                      </span>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800 leading-tight">
                        {app.scholarship?.name}
                      </p>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Grant: ₹{app.scholarship?.financialBenefits?.annualGrant?.toLocaleString('en-IN')}
                      </span>
                    </td>
                    <td className="p-4 text-slate-700">
                      {app.institution?.name || 'MANIT Campus'}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="p-4 text-slate-500 font-mono">
                      {new Date(app.updatedAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        to={`/officer/verification/${app._id}`}
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold text-[11px] shadow-xs"
                      >
                        <FileCheck className="w-3.5 h-3.5" />
                        <span>Scrutinize</span>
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
