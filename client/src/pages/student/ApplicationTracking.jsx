import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTrackingTimeline } from '../../store/slices/applicationSlice';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  CreditCard,
  Building,
  User,
  ShieldCheck,
  ArrowLeft,
  Calendar,
  IndianRupee,
  FileText,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ApplicationTracking() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { trackingData, isLoading } = useSelector((state) => state.applications);

  useEffect(() => {
    if (id) {
      dispatch(fetchTrackingTimeline(id));
    }
  }, [dispatch, id]);

  if (isLoading || !trackingData) {
    return <LoadingSpinner text="Tracking verification timeline from state portal..." />;
  }

  const {
    applicationNumber,
    status,
    scholarship,
    institution,
    timeline = [],
    standardStages = [],
    officerRemarks,
    amountApproved,
    disbursementStatus,
  } = trackingData;

  const getStageStatus = (stageId) => {
    switch (status) {
      case 'Draft':
        return stageId === 'draft' ? 'current' : 'pending';
      case 'Submitted':
        if (stageId === 'draft' || stageId === 'submitted') return 'completed';
        if (stageId === 'institute') return 'current';
        return 'pending';
      case 'Under Institute Verification':
      case 'Correction Required':
        if (stageId === 'draft' || stageId === 'submitted') return 'completed';
        if (stageId === 'institute') return 'current';
        return 'pending';
      case 'Institute Verified':
      case 'Under District Verification':
        if (stageId === 'draft' || stageId === 'submitted' || stageId === 'institute') return 'completed';
        if (stageId === 'district') return 'current';
        return 'pending';
      case 'District Verified':
        if (['draft', 'submitted', 'institute', 'district'].includes(stageId)) return 'completed';
        if (stageId === 'approved') return 'current';
        return 'pending';
      case 'Approved':
      case 'Payment Processing':
        if (['draft', 'submitted', 'institute', 'district', 'approved'].includes(stageId)) return 'completed';
        if (stageId === 'disbursement') return 'current';
        return 'pending';
      case 'Disbursed':
        return 'completed';
      case 'Rejected':
        return 'rejected';
      default:
        return 'pending';
    }
  };

  const getNextStageDescription = () => {
    switch (status) {
      case 'Submitted':
      case 'Under Institute Verification':
        return 'College Nodal Officer will verify student enrollment transcripts and forward to District.';
      case 'Institute Verified':
      case 'Under District Verification':
        return 'District Welfare Officer will validate caste certificate authenticity and sanction grant.';
      case 'Approved':
      case 'Payment Processing':
        return 'Direct Benefit Transfer (DBT) credit initiated via PFMS to Aadhaar-linked bank account.';
      case 'Disbursed':
        return 'Scholarship grant has been successfully credited to your bank account!';
      case 'Correction Required':
        return 'Please review the officer remarks and update the deficient document in My Applications.';
      case 'Rejected':
        return 'Application was not sanctioned due to unmet eligibility criteria. Check officer remarks below.';
      default:
        return 'Next verification stage in progress.';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <Link
            to="/student/applications"
            className="text-xs font-semibold text-slate-600 hover:text-[#0b2545] flex items-center space-x-1 mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Applications</span>
          </Link>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545]">
              Real-Time Verification Tracker
            </h1>
            <StatusBadge status={status} />
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Application Reference: <strong>{applicationNumber}</strong> • {scholarship?.name}
          </p>
        </div>

        {status === 'Disbursed' && (
          <Link
            to="/student/payment-status"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm"
          >
            <CreditCard className="w-4 h-4" />
            <span>View DBT Payment Receipt</span>
          </Link>
        )}
      </div>

      {/* Next Expected Stage Callout Card */}
      <div className="bg-[#0b2545] text-white rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
            Next Action Stage
          </span>
          <p className="text-sm font-semibold leading-relaxed">
            {getNextStageDescription()}
          </p>
        </div>

        {amountApproved > 0 && (
          <div className="bg-white/10 px-5 py-3 rounded-2xl border border-white/20 text-right shrink-0">
            <span className="text-[10px] text-slate-300 block uppercase">Sanctioned Grant</span>
            <span className="text-xl font-heading font-extrabold text-amber-400 font-mono">
              ₹{amountApproved.toLocaleString('en-IN')}
            </span>
          </div>
        )}
      </div>

      {/* Visual Multi-Stage Progress Timeline */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-8">
        <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3">
          Verification Lifecycle Progression
        </h3>

        <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
          {standardStages.map((stg, idx) => {
            const stgStatus = getStageStatus(stg.id);
            const isCompleted = stgStatus === 'completed';
            const isCurrent = stgStatus === 'current';

            return (
              <motion.div
                key={stg.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="relative flex items-start space-x-4"
              >
                {/* Stage Bullet Indicator */}
                <div
                  className={`absolute -left-6 sm:-left-8 w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-sm transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-[#0b2545] text-amber-400 ring-4 ring-amber-400/30 animate-pulse'
                      : 'bg-slate-100 text-slate-400 border border-slate-300'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>

                {/* Stage Content */}
                <div
                  className={`flex-1 p-4 rounded-2xl border transition-all ${
                    isCurrent
                      ? 'bg-amber-50/70 border-amber-300 shadow-xs'
                      : isCompleted
                      ? 'bg-slate-50/80 border-slate-200'
                      : 'bg-white border-slate-100 text-slate-400'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                    <div>
                      <h4
                        className={`font-heading font-bold text-sm ${
                          isCurrent
                            ? 'text-[#0b2545]'
                            : isCompleted
                            ? 'text-slate-900'
                            : 'text-slate-400'
                        }`}
                      >
                        {stg.title}
                      </h4>
                      <p className="text-[11px] text-slate-500">Responsible Authority: {stg.role}</p>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-800'
                          : isCurrent
                          ? 'bg-amber-200 text-amber-900'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {isCompleted ? 'Completed' : isCurrent ? 'Under Active Review' : 'Upcoming'}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Chronological Audit Event Logs */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Official Verification Audit Trail</span>
        </h3>

        <div className="space-y-4">
          {timeline.length === 0 ? (
            <p className="text-xs text-slate-500">No verification events logged yet.</p>
          ) : (
            timeline.map((event, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs"
              >
                <div className="flex justify-between items-center">
                  <span className="font-heading font-bold text-sm text-[#0b2545]">
                    {event.title}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {new Date(event.timestamp).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed">{event.description}</p>
                <div className="flex items-center space-x-3 text-[11px] text-slate-500 pt-1">
                  <span>Action Role: <strong>{event.actorRole}</strong></span>
                  {event.actorName && <span>• Official: <strong>{event.actorName}</strong></span>}
                  <span>• Status: <strong className="text-emerald-700">{event.status}</strong></span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
