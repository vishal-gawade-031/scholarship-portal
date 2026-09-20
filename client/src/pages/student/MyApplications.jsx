import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyApplications } from '../../store/slices/applicationSlice';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Activity,
  PlusCircle,
  Search,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function MyApplications() {
  const dispatch = useDispatch();
  const { myApplications, isLoading } = useSelector((state) => state.applications);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchMyApplications());
  }, [dispatch]);

  const filteredApps = myApplications.filter((app) => {
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Under Review' &&
        (app.status === 'Under Institute Verification' ||
          app.status === 'Under District Verification' ||
          app.status === 'Institute Verified')) ||
      (filter === 'Approved' &&
        (app.status === 'Approved' || app.status === 'Disbursed' || app.status === 'Payment Processing')) ||
      (filter === 'Drafts' && app.status === 'Draft') ||
      (filter === 'Action Required' && app.status === 'Correction Required');

    const matchesSearch =
      app.applicationNumber.toLowerCase().includes(search.toLowerCase()) ||
      app.scholarship?.name.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Scholarship Portfolio
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            My Scholarship Applications
          </h1>
          <p className="text-xs text-slate-500">
            View submitted, scrutinized, and sanctioned applications across academic cycles.
          </p>
        </div>

        <Link
          to="/student/apply"
          className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-md"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Application</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 text-xs">
          {['All', 'Under Review', 'Approved', 'Drafts', 'Action Required'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                filter === tab
                  ? 'bg-[#0b2545] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by ID or Scheme..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
          />
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <LoadingSpinner text="Fetching your applications..." />
        ) : filteredApps.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500 space-y-2">
            <FileText className="w-12 h-12 text-slate-300 mx-auto" />
            <p className="font-semibold text-slate-700">No applications match the selected criteria.</p>
            <p>Try clearing filters or start a new application.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Application ID</th>
                  <th className="p-4">Scholarship Scheme</th>
                  <th className="p-4">Academic Year</th>
                  <th className="p-4">Annual Grant</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Last Updated</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredApps.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/60">
                    <td className="p-4 font-mono font-bold text-slate-900">
                      {app.applicationNumber}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-900 leading-tight">
                        {app.scholarship?.name}
                      </p>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {app.scholarship?.category}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-slate-600">{app.academicYear}</td>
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
                    <td className="p-4 text-slate-500">
                      {new Date(app.updatedAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <Link
                        to={`/student/applications/${app._id}`}
                        className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold text-[11px]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>

                      <Link
                        to={`/student/applications/${app._id}/tracking`}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#0b2545] text-white hover:bg-[#133b5c] font-semibold text-[11px] shadow-xs"
                      >
                        <Activity className="w-3.5 h-3.5 text-amber-300" />
                        <span>Track</span>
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
