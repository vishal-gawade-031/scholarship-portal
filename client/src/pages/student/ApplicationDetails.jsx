import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApplicationById } from '../../store/slices/applicationSlice';
import {
  FileText,
  Printer,
  Activity,
  ArrowLeft,
  Building,
  User,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ApplicationDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { activeApplication: app, isLoading } = useSelector((state) => state.applications);

  useEffect(() => {
    if (id) {
      dispatch(fetchApplicationById(id));
    }
  }, [dispatch, id]);

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return <LoadingSpinner text="Retrieving application dossier..." />;
  }

  if (!app) {
    return (
      <div className="text-center py-16 space-y-3">
        <p className="text-xs text-slate-500">Application not found or unauthorized.</p>
        <Link to="/student/applications" className="text-xs font-semibold text-[#0b2545] underline">
          ← Return to My Applications
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 print:p-0 print:m-0">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
        <Link
          to="/student/applications"
          className="text-xs font-semibold text-slate-600 hover:text-[#0b2545] flex items-center space-x-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Applications</span>
        </Link>

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-1.5 shadow-xs"
          >
            <Printer className="w-4 h-4" />
            <span>Print Application Slip</span>
          </button>
          <Link
            to={`/student/applications/${app._id}/tracking`}
            className="px-4 py-2 rounded-xl bg-[#0b2545] hover:bg-[#133b5c] text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm"
          >
            <Activity className="w-4 h-4 text-amber-300" />
            <span>Track Verification Timeline</span>
          </Link>
        </div>
      </div>

      {/* Main Official Print Slip Container */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-8 print:border-none print:shadow-none print:p-0">
        {/* Ministry Top Header on Document */}
        <div className="border-b-2 border-slate-800 pb-6 text-center space-y-1">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            Government of India • Ministry of Tribal Affairs
          </p>
          <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#0b2545]">
            National Tribal Scholarship Application Form
          </h2>
          <p className="text-xs text-slate-600 font-medium">
            Centralized Verification & Direct Benefit Transfer Acknowledgement Slip
          </p>
        </div>

        {/* Application Reference Ribbon */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-wrap justify-between items-center gap-4 text-xs">
          <div>
            <span className="text-slate-500 block text-[11px]">Application Reference Number</span>
            <span className="font-mono font-extrabold text-base text-[#0b2545]">
              {app.applicationNumber}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">Academic Cycle</span>
            <span className="font-bold text-slate-800">{app.academicYear}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">Submission Date</span>
            <span className="font-semibold text-slate-800">
              {app.submittedAt
                ? new Date(app.submittedAt).toLocaleDateString('en-IN')
                : new Date(app.createdAt).toLocaleDateString('en-IN')}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">Current Status</span>
            <StatusBadge status={app.status} />
          </div>
        </div>

        {/* Scheme Details */}
        <div className="space-y-3">
          <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-200 pb-2">
            Applied Scholarship Scheme
          </h3>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
            <div>
              <p className="font-bold text-sm text-slate-900">{app.scholarship?.name}</p>
              <p className="text-xs text-slate-500">{app.scholarship?.category}</p>
            </div>
            <p className="font-mono font-bold text-emerald-700 text-sm">
              Annual Grant: ₹
              {(
                app.amountApproved ||
                app.scholarship?.financialBenefits?.annualGrant ||
                0
              ).toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* 1. Personal & ST Details */}
        <div className="space-y-3 text-xs">
          <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-200 pb-2">
            1. Candidate Demographic & Tribal Identity
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl">
            <div>
              <span className="text-slate-500 block">Candidate Name</span>
              <span className="font-bold text-slate-800">{app.personalDetails?.fullName || app.student?.name}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Social Category</span>
              <span className="font-bold text-slate-800">ST ({app.personalDetails?.subTribe || 'Gond'})</span>
            </div>
            <div>
              <span className="text-slate-500 block">Caste Certificate No.</span>
              <span className="font-mono font-bold text-slate-800">{app.personalDetails?.casteCertificateNo}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Aadhaar (Last 4)</span>
              <span className="font-mono font-bold text-slate-800">XXXX-XXXX-{app.personalDetails?.aadhaarLast4 || '9842'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Father's Name</span>
              <span className="font-semibold text-slate-800">{app.personalDetails?.fatherName}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Mother's Name</span>
              <span className="font-semibold text-slate-800">{app.personalDetails?.motherName}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Annual Income</span>
              <span className="font-bold text-emerald-800 font-mono">
                ₹{app.familyDetails?.annualIncome?.toLocaleString('en-IN')}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Income Cert No.</span>
              <span className="font-mono font-semibold text-slate-800">{app.familyDetails?.incomeCertificateNo}</span>
            </div>
          </div>
        </div>

        {/* 2. Educational Enrollment */}
        <div className="space-y-3 text-xs">
          <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-200 pb-2">
            2. Academic Enrollment & Performance
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-2xl">
            <div className="sm:col-span-2">
              <span className="text-slate-500 block">Institution Name</span>
              <span className="font-bold text-slate-800">{app.academicDetails?.institutionName || app.institution?.name}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Education Level</span>
              <span className="font-semibold text-slate-800">{app.academicDetails?.educationLevel}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Course Name</span>
              <span className="font-semibold text-slate-800">{app.academicDetails?.courseName}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Enrollment Roll No</span>
              <span className="font-mono font-bold text-slate-800">{app.academicDetails?.rollNumber}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Previous Percentage</span>
              <span className="font-mono font-bold text-slate-800">{app.academicDetails?.previousPercentage}%</span>
            </div>
          </div>
        </div>

        {/* 3. Bank Account */}
        <div className="space-y-3 text-xs">
          <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-200 pb-2">
            3. Direct Benefit Transfer (DBT) Bank Account
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl">
            <div>
              <span className="text-slate-500 block">Account Holder</span>
              <span className="font-semibold text-slate-800">{app.bankDetails?.accountHolderName}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Bank Name</span>
              <span className="font-semibold text-slate-800">{app.bankDetails?.bankName}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Account Number</span>
              <span className="font-mono font-bold text-slate-800">{app.bankDetails?.accountNumber}</span>
            </div>
            <div>
              <span className="text-slate-500 block">IFSC Code</span>
              <span className="font-mono font-bold text-slate-800">{app.bankDetails?.ifscCode}</span>
            </div>
          </div>
        </div>

        {/* Officer Remarks & Signature Box */}
        <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs text-slate-600">
          <div>
            <p className="font-semibold text-slate-800 mb-1">Nodal Officer Endorsement Remarks:</p>
            <p className="italic text-slate-500">
              {app.officerRemarks || 'Dossier authenticated and submitted via secure digital signature.'}
            </p>
          </div>

          <div className="text-right space-y-6">
            <p className="font-semibold text-slate-800">Digitally Verified & Watermarked</p>
            <div className="pt-6 border-t border-slate-300 inline-block text-[11px] text-slate-500">
              Authorized Scrutiny Signature
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
