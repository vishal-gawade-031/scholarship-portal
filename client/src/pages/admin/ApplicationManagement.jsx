import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { FileText, Search, Filter, Eye, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ApplicationManagement() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const fetchApps = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/verification/queue?status=');
      setApplications(res.data.applications || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const statuses = [
    'All',
    'Submitted',
    'Under Institute Verification',
    'Under District Verification',
    'Approved',
    'Disbursed',
    'Correction Required',
    'Rejected',
  ];

  const filtered = applications.filter((app) => {
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    const term = search.toLowerCase();
    const matchesSearch =
      app.applicationNumber.toLowerCase().includes(term) ||
      app.student?.name.toLowerCase().includes(term) ||
      app.scholarship?.name.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Central Registry Clearinghouse
        </span>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
          Master Application Management
        </h1>
        <p className="text-xs text-slate-500">
          State-wide registry of all tribal scholarship dossiers, verification audit records, and disbursement triggers.
        </p>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                statusFilter === s ? 'bg-[#0b2545] text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search candidate or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <LoadingSpinner text="Retrieving applications..." />
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500">No applications found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Application ID</th>
                  <th className="p-4">Candidate</th>
                  <th className="p-4">Scheme</th>
                  <th className="p-4">Institution</th>
                  <th className="p-4">Grant Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/60">
                    <td className="p-4 font-mono font-bold text-slate-900">{app.applicationNumber}</td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-900">{app.student?.name}</p>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {app.personalDetails?.subTribe || 'ST'} • {app.student?.district}
                      </span>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">{app.scholarship?.name}</p>
                    </td>
                    <td className="p-4 text-slate-600">{app.institution?.name || 'MANIT Bhopal'}</td>
                    <td className="p-4 font-mono font-bold text-emerald-700">
                      ₹
                      {(
                        app.amountApproved ||
                        app.scholarship?.financialBenefits?.annualGrant ||
                        0
                      ).toLocaleString('en-IN')}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <Link
                        to={`/officer/verification/${app._id}`}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#0b2545] text-white hover:bg-[#133b5c] font-bold text-[11px]"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Inspect & Act</span>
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
