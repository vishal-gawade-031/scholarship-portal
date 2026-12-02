import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyApplications } from '../../store/slices/applicationSlice';
import { fetchScholarships, fetchRecommendations } from '../../store/slices/scholarshipSlice';
import { fetchNotifications } from '../../store/slices/notificationSlice';
import api from '../../services/api';
import { motion } from 'framer-motion';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  GraduationCap,
  ArrowRight,
  Bell,
  Sparkles,
  Calendar,
  Building,
  ShieldCheck,
  PlusCircle,
  ExternalLink,
  XCircle,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function StudentDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { myApplications, isLoading: appLoading } = useSelector((state) => state.applications);
  const { items: scholarships, recommendations } = useSelector((state) => state.scholarships);
  const { items: notifications } = useSelector((state) => state.notifications);
  const [disbursedTotal, setDisbursedTotal] = useState(0);

  useEffect(() => {
    dispatch(fetchMyApplications());
    dispatch(fetchScholarships());
    dispatch(fetchRecommendations());
    dispatch(fetchNotifications());
    api
      .get('/applications/payments/my')
      .then((res) => {
        const payments = res.data?.payments || [];
        const sum = payments
          .filter((p) => p.status === 'Success')
          .reduce((acc, p) => acc + Number(p.amount || 0), 0);
        setDisbursedTotal(sum);
      })
      .catch(() => setDisbursedTotal(0));
  }, [dispatch]);

  // Derive status counts
  const totalApps = myApplications.length;
  const pendingApps = myApplications.filter(
    (a) =>
      a.status === 'Under Institute Verification' ||
      a.status === 'Under District Verification' ||
      a.status === 'Institute Verified'
  ).length;
  const approvedApps = myApplications.filter(
    (a) => a.status === 'Approved' || a.status === 'Disbursed' || a.status === 'Payment Processing'
  ).length;
  const draftApps = myApplications.filter((a) => a.status === 'Draft').length;

  // Active highlighted application for timeline component
  const primaryApp = myApplications.find((a) => !a.isDraft) || myApplications[0];

  const timelineStages = [
    { key: 'Draft', label: 'Draft' },
    { key: 'Submitted', label: 'Submitted' },
    { key: 'Under Institute Verification', label: 'Institute Scrutiny' },
    { key: 'Under District Verification', label: 'District Endorsement' },
    { key: 'Approved', label: 'State Sanction' },
    { key: 'Disbursed', label: 'DBT Disbursed' },
  ];

  const getStageIndex = (status) => {
    switch (status) {
      case 'Draft':
        return 0;
      case 'Submitted':
        return 1;
      case 'Under Institute Verification':
      case 'Correction Required':
        return 2;
      case 'Institute Verified':
      case 'Under District Verification':
        return 3;
      case 'District Verified':
      case 'Approved':
      case 'Payment Processing':
        return 4;
      case 'Disbursed':
        return 5;
      default:
        return 1;
    }
  };

  const activeStageIdx = primaryApp ? getStageIndex(primaryApp.status) : 0;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0b2545] via-[#133b5c] to-[#07182c] text-white rounded-3xl p-6 sm:p-8 shadow-gov relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-0.5 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scheduled Tribe Student Portal • AY 2026-27</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Community: <strong>{user?.profile?.subTribe || 'ST Community'}</strong> • Domicile: <strong>{user?.district}, {user?.state}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/student/apply"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md flex items-center space-x-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Scholarship Application</span>
          </Link>
          <Link
            to="/student/eligibility"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors border border-white/20"
          >
            Check Eligibility
          </Link>
        </div>
      </div>

      {/* Dashboard KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">My Applications</p>
            <p className="text-2xl font-heading font-extrabold text-[#0b2545]">{totalApps}</p>
            <p className="text-[11px] text-slate-400 font-medium">{draftApps} saved drafts</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Under Verification</p>
            <p className="text-2xl font-heading font-extrabold text-[#0b2545]">{pendingApps}</p>
            <p className="text-[11px] text-amber-700 font-medium">College & District level</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Approved / Sanctioned</p>
            <p className="text-2xl font-heading font-extrabold text-[#0b2545]">{approvedApps}</p>
            <p className="text-[11px] text-emerald-700 font-medium">Eligible for DBT transfer</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Disbursed Grant</p>
            <p className="text-xl font-heading font-extrabold text-emerald-700 font-mono">
              ₹{disbursedTotal.toLocaleString('en-IN')}
            </p>
            <p className="text-[11px] text-slate-400 font-medium">
              {user?.profile?.bankDetails?.bankName || 'Aadhaar-linked DBT'}
            </p>
          </div>
        </div>
      </div>

      {/* Visual Application Progress Stepper Component */}
      {primaryApp && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Active Application Status Tracker
                </span>
                <StatusBadge status={primaryApp.status} />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#0b2545] mt-1">
                {primaryApp.scholarship?.name || 'Central Tribal Scholarship Scheme'}
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Application No: <strong>{primaryApp.applicationNumber}</strong>
              </p>
            </div>

            <Link
              to={`/student/applications/${primaryApp._id}/tracking`}
              className="text-xs font-bold text-[#0b2545] hover:text-amber-600 flex items-center space-x-1"
            >
              <span>View Interactive Audit Log</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stepper Progress Bar */}
          <div className="py-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {timelineStages.map((stage, idx) => {
                const isPassed = idx < activeStageIdx;
                const isCurrent = idx === activeStageIdx;
                return (
                  <div
                    key={stage.key}
                    className={`p-3 rounded-2xl border text-center relative transition-all ${
                      isPassed
                        ? 'bg-emerald-50/80 border-emerald-300 text-emerald-900'
                        : isCurrent
                        ? 'bg-[#0b2545] text-white border-[#0b2545] shadow-md scale-105 z-10'
                        : 'bg-slate-50 border-slate-200 text-slate-400 opacity-70'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full mx-auto mb-1 flex items-center justify-center font-bold text-xs">
                      {isPassed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <span>{idx + 1}</span>
                      )}
                    </div>
                    <p className="text-[11px] font-bold leading-tight">{stage.label}</p>
                    {isCurrent && (
                      <span className="inline-block mt-1 text-[9px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.2 rounded uppercase">
                        Current Stage
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Officer remarks alert if any */}
          {primaryApp.officerRemarks && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
              <div>
                <strong>Nodal Officer Remarks:</strong> {primaryApp.officerRemarks}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Grid: Recent Applications & Recommended Schemes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Applications */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-base text-[#0b2545]">
                My Recent Applications
              </h3>
              <Link
                to="/student/applications"
                className="text-xs font-semibold text-[#0b2545] hover:underline"
              >
                View All ({myApplications.length})
              </Link>
            </div>

            {appLoading ? (
              <LoadingSpinner text="Fetching applications..." />
            ) : myApplications.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 space-y-3">
                <FileText className="w-10 h-10 text-slate-300 mx-auto" />
                <p>You have not created any scholarship applications yet.</p>
                <Link
                  to="/student/apply"
                  className="inline-block bg-[#0b2545] text-white px-4 py-2 rounded-xl text-xs font-semibold"
                >
                  Start New Application
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {myApplications.slice(0, 4).map((app) => (
                  <div key={app._id} className="py-4 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-bold text-slate-900">
                          {app.applicationNumber}
                        </span>
                        <StatusBadge status={app.status} />
                      </div>
                      <p className="text-xs font-semibold text-slate-700">
                        {app.scholarship?.name}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        AY: {app.academicYear} • Updated: {new Date(app.updatedAt).toLocaleDateString('en-IN')}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/student/applications/${app._id}`}
                        className="text-xs font-medium text-slate-600 hover:text-[#0b2545] px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
                      >
                        Details
                      </Link>
                      <Link
                        to={`/student/applications/${app._id}/tracking`}
                        className="text-xs font-bold text-[#0b2545] hover:bg-slate-100 px-3 py-1.5 rounded-lg"
                      >
                        Track
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Notifications & Deadlines */}
        <div className="lg:col-span-4 space-y-6">
          {/* Important Notifications */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-base text-[#0b2545] flex items-center space-x-2">
                <Bell className="w-4 h-4 text-amber-600" />
                <span>Portal Alerts</span>
              </h3>
              <Link to="/student/notifications" className="text-xs font-semibold text-[#0b2545] hover:underline">
                Inbox
              </Link>
            </div>

            <div className="space-y-3">
              {notifications.slice(0, 3).map((notif) => (
                <div
                  key={notif._id}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1 text-xs"
                >
                  <p className="font-bold text-slate-900">{notif.title}</p>
                  <p className="text-[11px] text-slate-600 line-clamp-2">{notif.message}</p>
                  <p className="text-[10px] text-slate-400 font-mono">
                    {new Date(notif.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Schemes */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3">
              Upcoming Scheme Deadlines
            </h3>
            <div className="space-y-3 text-xs">
              {scholarships.slice(0, 3).map((scheme) => (
                <div key={scheme._id} className="p-3 rounded-xl border border-slate-100 space-y-1">
                  <p className="font-bold text-[#0b2545] leading-tight">{scheme.name}</p>
                  <div className="flex justify-between items-center text-[11px] text-slate-500 pt-1">
                    <span className="text-emerald-700 font-mono font-semibold">
                      ₹{scheme.financialBenefits?.annualGrant?.toLocaleString('en-IN')}/yr
                    </span>
                    <span className="text-rose-600 font-medium">
                      Due: {new Date(scheme.applicationDeadline).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Personalized Scholarship Recommendations */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <h3 className="font-heading font-bold text-lg text-[#0b2545]">
                Personalized Scholarship Recommendations
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Matched against your category ({recommendations?.studentSummary?.category || user?.category || 'ST'}),
              manual family income (₹{Number(recommendations?.studentSummary?.familyAnnualIncome ?? user?.profile?.familyAnnualIncome ?? 0).toLocaleString('en-IN')}),
              course ({recommendations?.studentSummary?.courseName || user?.profile?.currentEnrollment?.courseName || 'Not specified'}),
              and academic level ({recommendations?.studentSummary?.educationLevel || user?.profile?.currentEnrollment?.educationLevel || 'Undergraduate'}).
            </p>
          </div>
          <Link
            to="/eligibility"
            className="text-xs font-bold text-[#0b2545] hover:underline flex items-center space-x-1"
          >
            <span>Open Full Checker</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recommendations?.recommended?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.recommended.map((item) => (
              <div
                key={item.schemeId}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 inline-flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Eligible</span>
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200">
                      {item.schemeLevel || 'Central Government'}
                    </span>
                  </div>
                  <h4 className="font-heading font-bold text-sm text-[#0b2545]">
                    {item.name}
                  </h4>
                  {item.description && (
                    <p className="text-xs text-slate-600 line-clamp-2">{item.description}</p>
                  )}
                  <div className="text-xs space-y-1 pt-1">
                    <p className="font-semibold text-emerald-800">
                      Benefits: ₹{Number(item.financialBenefits?.annualGrant || item.annualGrant || 0).toLocaleString('en-IN')}/yr
                      {item.financialBenefits?.stipend ? ` + ₹${Number(item.financialBenefits.stipend).toLocaleString('en-IN')}/mo` : ''}
                    </p>
                    {item.requiredDocuments?.length > 0 && (
                      <p className="text-slate-600">
                        Required Docs: {item.requiredDocuments.slice(0, 3).join(', ')}
                      </p>
                    )}
                    <p className="text-rose-700 font-medium">
                      Deadline: {new Date(item.applicationDeadline).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-emerald-100">
                  <Link
                    to={`/student/apply?schemeId=${item.schemeId}`}
                    className="px-3.5 py-2 rounded-xl bg-[#0b2545] text-white text-xs font-bold hover:bg-[#163a66]"
                  >
                    Apply Now
                  </Link>
                  {item.officialPortalUrl && (
                    <a
                      href={item.officialPortalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 inline-flex items-center space-x-1"
                    >
                      <span>Official Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
            No schemes matched your current profile filters. Please ensure your academic level, course, and manual family income are updated in your Profile.
          </div>
        )}

        {recommendations?.otherSchemes?.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Other Schemes (Not Applicable to Your Current Profile)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendations.otherSchemes.slice(0, 4).map((item) => (
                <div
                  key={item.schemeId}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#0b2545] line-clamp-1">{item.name}</span>
                    <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-rose-700 shrink-0">
                      <XCircle className="w-3 h-3" />
                      <span>Not Applicable</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">{item.reasons?.[0] || 'Criteria mismatch'}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
