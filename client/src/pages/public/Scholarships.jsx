import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchScholarships } from '../../store/slices/scholarshipSlice';
import {
  Search,
  Filter,
  GraduationCap,
  Calendar,
  IndianRupee,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function Scholarships() {
  const dispatch = useDispatch();
  const { items: scholarships, isLoading } = useSelector((state) => state.scholarships);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [targetCategory, setTargetCategory] = useState('');
  const [schemeLevel, setSchemeLevel] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    dispatch(fetchScholarships({ search, category, targetCategory, schemeLevel, sort }));
  }, [dispatch, search, category, targetCategory, schemeLevel, sort]);

  const categories = [
    'All Categories',
    'SC',
    'ST',
    'SC/ST',
    'Pre-Matric',
    'Post-Matric',
    'Top Class Education',
    'Fellowship',
    'Overseas Studies',
    'PVTG Special',
    'Vocational & Skill',
    'STEM & Hostel',
    'Merit Incentive',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title Header */}
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Central Tribal Directory
        </span>
        <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
          Central & State Scholarship Schemes for SC / ST Students
        </h1>
        <p className="text-sm text-slate-600">
          Explore {scholarships.length} verified Central and State SC/ST scholarships with official portal links, eligibility ceilings, and direct benefit scales.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {/* Search Box */}
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by scheme name or keywords (e.g. SC, ST, Fellowship, IIT)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
            />
          </div>

          {/* Target Category (SC/ST) */}
          <div>
            <select
              value={targetCategory}
              onChange={(e) => setTargetCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:ring-2 focus:ring-[#0b2545] focus:outline-none bg-white"
            >
              <option value="">All Communities (SC & ST)</option>
              <option value="SC">SC Students Only</option>
              <option value="ST">ST Students Only</option>
            </select>
          </div>

          {/* Scheme Level (Central vs State) */}
          <div>
            <select
              value={schemeLevel}
              onChange={(e) => setSchemeLevel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:ring-2 focus:ring-[#0b2545] focus:outline-none bg-white"
            >
              <option value="">All Levels (Central & State)</option>
              <option value="Central Government">Central Government</option>
              <option value="State Government">State Government</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:ring-2 focus:ring-[#0b2545] focus:outline-none bg-white"
            >
              <option value="">Sort: Default</option>
              <option value="deadline">Deadline: Earliest First</option>
              <option value="grant-high">Grant: Highest First</option>
              <option value="grant-low">Grant: Lowest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Scholarships List */}
      {isLoading ? (
        <LoadingSpinner text="Fetching official scholarship schemes..." />
      ) : scholarships.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
          <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-heading font-bold text-base text-slate-700">No Scholarship Schemes Found</h3>
          <p className="text-xs text-slate-500">Try clearing or adjusting your search filters above.</p>
          <button
            onClick={() => {
              setSearch('');
              setCategory('');
              setSort('');
            }}
            className="text-xs font-semibold text-[#0b2545] underline mt-2"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {scholarships.map((scheme) => (
            <div
              key={scheme._id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-gov transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="bg-[#0b2545] text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {scheme.schemeLevel || 'Central Government'}
                    </span>
                    <span className="bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Target: {scheme.targetCategories?.join(' / ') || 'ST'}
                    </span>
                  </div>
                  <div className="text-right space-y-0.5">
                    {scheme.applicationStartDate && (
                      <span className="block text-[10px] font-mono text-slate-600">
                        Opens: {new Date(scheme.applicationStartDate).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                      </span>
                    )}
                    <span className="inline-block text-[11px] font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Closes: {new Date(scheme.applicationDeadline).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-lg text-[#0b2545] leading-snug">
                    {scheme.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{scheme.code}</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                    {scheme.description}
                  </p>
                </div>

                {/* Eligibility Pill Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {scheme.educationLevel?.map((level) => (
                    <span
                      key={level}
                      className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded"
                    >
                      {level}
                    </span>
                  ))}
                </div>

                {/* Benefits Breakdown Box */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Financial Assistance</span>
                    <span className="font-heading font-bold text-emerald-700 text-sm">
                      ₹{scheme.financialBenefits?.annualGrant?.toLocaleString('en-IN')} / yr
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Family Income Cap</span>
                    <span className="font-semibold text-slate-800 text-xs">
                      {scheme.eligibilityCriteria?.maxIncomeLimit > 0
                        ? `₹${(scheme.eligibilityCriteria.maxIncomeLimit / 100000).toFixed(1)} Lakh/year`
                        : 'No Income Limit (Fellowship)'}
                    </span>
                  </div>
                </div>

                {scheme.officialPortalUrl && (
                  <a
                    href={scheme.officialPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-[11px] font-semibold text-blue-700 hover:underline"
                  >
                    Official Portal: {scheme.officialPortalUrl} ↗
                  </a>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-slate-100 mt-4 flex items-center justify-between">
                <Link
                  to={`/scholarships/${scheme._id}`}
                  className="text-xs font-bold text-[#0b2545] hover:text-amber-600 flex items-center space-x-1"
                >
                  <span>Detailed Guidelines</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center space-x-2">
                  <Link
                    to="/eligibility"
                    className="text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                  >
                    Check Eligibility
                  </Link>
                  <Link
                    to={`/student/apply?schemeId=${scheme._id}`}
                    className="bg-[#0b2545] hover:bg-[#133b5c] text-white text-xs font-bold px-4 py-2 rounded-lg shadow-sm"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
