import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchScholarshipById } from '../../store/slices/scholarshipSlice';
import {
  Award,
  Calendar,
  CheckCircle2,
  FileText,
  IndianRupee,
  ShieldCheck,
  Building,
  ArrowRight,
  Clock,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ScholarshipDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedScheme: scheme, isLoading } = useSelector((state) => state.scholarships);

  useEffect(() => {
    if (id) {
      dispatch(fetchScholarshipById(id));
    }
  }, [dispatch, id]);

  if (isLoading) {
    return <LoadingSpinner text="Retrieving scheme guidelines..." />;
  }

  if (!scheme) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-800">Scholarship Scheme Not Found</h2>
        <p className="text-xs text-slate-500">The requested scheme might be deactivated or unavailable.</p>
        <Link to="/scholarships" className="inline-block text-xs font-semibold text-[#0b2545] underline">
          ← Return to Schemes Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="bg-[#0b2545] text-white rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full">
              {scheme.category}
            </span>
            {scheme.schemeLevel && (
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full">
                {scheme.schemeLevel}
              </span>
            )}
            {scheme.targetCategories?.length > 0 && (
              <span className="bg-blue-500/20 text-blue-200 border border-blue-500/30 text-xs font-bold px-3 py-1 rounded-full">
                Category: {scheme.targetCategories.join(' / ')}
              </span>
            )}
            <span className="bg-slate-800 text-slate-300 text-xs font-mono px-3 py-1 rounded-full">
              Scheme Code: {scheme.code}
            </span>
          </div>

          <div className="flex items-center space-x-2 text-xs text-amber-300 bg-slate-900/60 px-3 py-1.5 rounded-xl border border-slate-700">
            <Calendar className="w-4 h-4" />
            <span>Academic Cycle: {scheme.academicYear || '2026-2027'}</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-heading font-extrabold tracking-tight">
          {scheme.name}
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-3xl">
          {scheme.ministry || 'Ministry of Tribal Affairs, Government of India'}
        </p>

        <div className="pt-4 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            {scheme.applicationStartDate && (
              <div className="flex items-center space-x-2 text-emerald-300 font-medium">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>Opens: {new Date(scheme.applicationStartDate).toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}</span>
              </div>
            )}
            <div className="flex items-center space-x-2 text-rose-300 font-medium">
              <Clock className="w-4 h-4 text-rose-400" />
              <span>Closes: {new Date(scheme.applicationDeadline).toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {scheme.officialPortalUrl && (
              <a
                href={scheme.officialPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2 rounded-xl transition-colors border border-white/20 inline-flex items-center space-x-1.5"
              >
                <span>Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <Link
              to="/eligibility"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2 rounded-xl transition-colors border border-white/20"
            >
              Check My Eligibility
            </Link>
            <Link
              to={`/student/apply?schemeId=${scheme._id}`}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2 rounded-xl transition-all shadow-md"
            >
              Apply Online
            </Link>
          </div>
        </div>
      </div>

      {/* Grid: Financial Benefits and Eligibility */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Scheme Details & Requirements */}
        <div className="lg:col-span-8 space-y-8">
          {/* Objective & Overview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-lg font-heading font-bold text-[#0b2545] border-b border-slate-100 pb-3">
              Scheme Description & Scope
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {scheme.description}
            </p>
          </div>

          {/* Eligibility Criteria */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-lg font-heading font-bold text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Mandatory Eligibility Criteria</span>
            </h2>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-slate-900">Community Category:</strong> Must belong strictly to the <strong>Scheduled Tribe (ST)</strong> community as notified under Article 342 of the Constitution.
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-slate-900">Family Annual Income Limit:</strong> Total annual income of parents/guardians from all sources must not exceed <strong>₹{scheme.eligibilityCriteria?.maxIncomeLimit?.toLocaleString('en-IN')}</strong> per annum.
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-slate-900">Minimum Academic Cut-off:</strong> Minimum aggregate of <strong>{scheme.eligibilityCriteria?.minPercentageRequired}%</strong> marks in the previous qualifying examination.
                </div>
              </div>

              {scheme.eligibilityCriteria?.conditions?.map((cond, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                  <div className="text-slate-800">{cond}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-lg font-heading font-bold text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
              <FileText className="w-5 h-5 text-amber-600" />
              <span>Required Certificates & Verification Documents</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {scheme.requiredDocuments?.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-800"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Financial Benefits Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5 sticky top-24">
            <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3">
              Financial Assistance Package
            </h3>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center space-y-1">
              <span className="text-xs text-emerald-800 font-semibold uppercase tracking-wider">
                Total Annual Grant
              </span>
              <p className="text-3xl font-heading font-extrabold text-emerald-800 font-mono">
                ₹{scheme.financialBenefits?.annualGrant?.toLocaleString('en-IN')}
              </p>
              <p className="text-[11px] text-emerald-600">Disbursed directly via PFMS DBT</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Tuition Fee Waiver</span>
                <span className="font-semibold text-slate-900">
                  {scheme.financialBenefits?.tuitionFeeCovered ? '100% Reimbursed' : 'As per scheme rules'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Living / Maintenance</span>
                <span className="font-semibold text-slate-900 font-mono">
                  ₹{scheme.financialBenefits?.maintenanceAllowance?.toLocaleString('en-IN')} / yr
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Books & Stationery</span>
                <span className="font-semibold text-slate-900 font-mono">
                  ₹{scheme.financialBenefits?.booksAndStationery?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {scheme.financialBenefits?.description && (
              <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                {scheme.financialBenefits.description}
              </p>
            )}

            <div className="pt-2 space-y-2">
              <Link
                to={`/student/apply?schemeId=${scheme._id}`}
                className="w-full block text-center bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3 rounded-xl transition-all shadow-md text-xs"
              >
                Proceed to Online Application Form
              </Link>
              <Link
                to="/eligibility"
                className="w-full block text-center border border-slate-300 text-slate-700 font-semibold py-2.5 rounded-xl hover:bg-slate-50 transition-colors text-xs"
              >
                Evaluate Eligibility Scorecard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
