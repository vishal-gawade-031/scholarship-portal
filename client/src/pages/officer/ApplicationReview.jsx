import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApplicationById } from '../../store/slices/applicationSlice';
import { processApplicationAction } from '../../store/slices/adminSlice';
import api from '../../services/api';
import {
  FileCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowLeft,
  Eye,
  ShieldCheck,
  Building,
  User,
  CreditCard,
  GraduationCap,
  FileText,
  Clock,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ApplicationReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { activeApplication: app, isLoading } = useSelector((state) => state.applications);
  const { user } = useSelector((state) => state.auth);

  const [decisionAction, setDecisionAction] = useState('Approve');
  const [remarks, setRemarks] = useState('All documents verified and found authentic as per ST norms.');
  const [deficiencyFields, setDeficiencyFields] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackError, setFeedbackError] = useState('');

  useEffect(() => {
    if (id) {
      dispatch(fetchApplicationById(id));
    }
  }, [dispatch, id]);

  const handleInspectDocument = async (docId) => {
    try {
      const res = await api.get(`/documents/${docId}/file`, { responseType: 'blob' });
      const blobUrl = URL.createObjectURL(res.data);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch (err) {
      setFeedbackError(err.response?.data?.message || 'Unable to load document securely.');
    }
  };

  const handleDocumentStatus = async (docId, newStatus) => {
    try {
      await api.put(`/verification/documents/${docId}`, {
        status: newStatus,
        remarks: `Marked ${newStatus} by ${user?.name}`,
      });
      dispatch(fetchApplicationById(id));
    } catch (err) {
      alert('Failed to update document status.');
    }
  };

  const handleDecisionSubmit = async (e) => {
    e.preventDefault();
    if (!remarks.trim()) {
      setFeedbackError('Official remarks are mandatory for verification decisions.');
      return;
    }

    setIsProcessing(true);
    setFeedbackError('');
    setFeedbackMessage('');

    try {
      const result = await dispatch(
        processApplicationAction({
          applicationId: id,
          action: decisionAction,
          remarks,
          deficiencyFields,
        })
      );

      if (processApplicationAction.fulfilled.match(result)) {
        setFeedbackMessage(`Decision '${decisionAction}' recorded successfully!`);
        setTimeout(() => {
          navigate('/officer/verification');
        }, 1500);
      } else {
        setFeedbackError(result.payload || 'Failed to process verification action.');
      }
    } catch (err) {
      setFeedbackError(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleDeficiency = (field) => {
    if (deficiencyFields.includes(field)) {
      setDeficiencyFields(deficiencyFields.filter((f) => f !== field));
    } else {
      setDeficiencyFields([...deficiencyFields, field]);
    }
  };

  if (isLoading || !app) {
    return <LoadingSpinner text="Retrieving student dossier for scrutiny..." />;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <Link
            to="/officer/verification"
            className="text-xs font-semibold text-slate-600 hover:text-[#0b2545] flex items-center space-x-1 mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Verification Queue</span>
          </Link>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545]">
              Scrutiny Dossier: {app.student?.name}
            </h1>
            <StatusBadge status={app.status} />
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Application Reference: <strong>{app.applicationNumber}</strong> • {app.scholarship?.name}
          </p>
        </div>
      </div>

      {feedbackMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {feedbackError && (
        <div className="p-4 bg-rose-50 border border-rose-300 text-rose-900 rounded-2xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <AlertCircle className="w-5 h-5 text-rose-600" />
          <span>{feedbackError}</span>
        </div>
      )}

      {/* Student Dossier Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Dossier Details */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Candidate Personal & ST Community */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-100 pb-2 flex items-center space-x-2">
              <User className="w-4 h-4 text-amber-600" />
              <span>1. Demographic & ST Tribe Credentials</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Candidate Name</span>
                <span className="font-bold text-slate-800">{app.personalDetails?.fullName || app.student?.name}</span>
              </div>
              <div>
                <span className="text-slate-500 block">ST Sub-Tribe</span>
                <span className="font-bold text-emerald-800">{app.personalDetails?.subTribe || 'Gond'}</span>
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
                <span className="text-slate-500 block">Annual Family Income</span>
                <span className="font-mono font-bold text-emerald-700">
                  ₹{app.familyDetails?.annualIncome?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* 2. Academic Enrollment & Score */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-100 pb-2 flex items-center space-x-2">
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              <span>2. Academic Enrollment & Previous Scores</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="col-span-2">
                <span className="text-slate-500 block">Institution</span>
                <span className="font-bold text-slate-800">{app.academicDetails?.institutionName || app.institution?.name}</span>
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
                <span className="text-slate-500 block">Current Year</span>
                <span className="font-semibold text-slate-800">{app.academicDetails?.currentYearOrSemester}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Previous Percentage</span>
                <span className="font-mono font-bold text-slate-800">{app.academicDetails?.previousPercentage}%</span>
              </div>
            </div>
          </div>

          {/* 3. Bank Account & DBT */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-100 pb-2 flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-purple-600" />
              <span>3. Bank Account Details (PFMS DBT)</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Account Holder</span>
                <span className="font-bold text-slate-800">{app.bankDetails?.accountHolderName}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Bank Name</span>
                <span className="font-bold text-slate-800">{app.bankDetails?.bankName}</span>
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

          {/* 4. Uploaded Certificates Verification */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-heading font-bold text-sm text-[#0b2545] border-b border-slate-100 pb-2 flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-amber-600" />
              <span>4. Document Attachments & Scrutiny</span>
            </h3>

            {app.documents?.length === 0 ? (
              <p className="text-xs text-slate-500 italic">No document attachments uploaded for this application.</p>
            ) : (
              <div className="space-y-3">
                {app.documents?.map((doc) => (
                  <div
                    key={doc._id}
                    className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{doc.documentType}</p>
                      <p className="text-[11px] text-slate-500 font-mono truncate max-w-[180px]">
                        {doc.fileName}
                      </p>
                      <div className="mt-1">
                        <StatusBadge status={doc.status} />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => handleInspectDocument(doc._id)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold text-[11px] flex items-center space-x-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDocumentStatus(doc._id, 'Verified')}
                        className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg hover:bg-emerald-200"
                        title="Mark Document as Verified"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDocumentStatus(doc._id, 'Rejected')}
                        className="p-1.5 bg-rose-100 text-rose-800 rounded-lg hover:bg-rose-200"
                        title="Mark Document as Deficient"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Officer Decision Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 sticky top-24">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-base text-[#0b2545]">
                Officer Verification Decision
              </h3>
              <p className="text-[11px] text-slate-500">
                Authorized decision recorded by {user?.name} ({user?.role})
              </p>
            </div>

            <form onSubmit={handleDecisionSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  Verification Decision Action <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDecisionAction('Approve');
                      setRemarks('All ST credentials and bonafide transcripts verified & endorsed.');
                    }}
                    className={`py-2 px-1 rounded-xl font-bold transition-all border ${
                      decisionAction === 'Approve'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Approve
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDecisionAction('Correction Requested');
                      setRemarks('Correction required: Please upload clear copy of recent caste certificate.');
                    }}
                    className={`py-2 px-1 rounded-xl font-bold transition-all border ${
                      decisionAction === 'Correction Requested'
                        ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Deficient
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDecisionAction('Reject');
                      setRemarks('Rejected: Candidate does not meet scheme income/caste eligibility criteria.');
                    }}
                    className={`py-2 px-1 rounded-xl font-bold transition-all border ${
                      decisionAction === 'Reject'
                        ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Reject
                  </button>
                </div>
              </div>

              {decisionAction === 'Correction Requested' && (
                <div className="space-y-2 p-3 bg-orange-50/70 border border-orange-200 rounded-xl">
                  <p className="font-semibold text-orange-950">Specify Deficient Documents / Fields:</p>
                  {['ST Caste Certificate', 'Income Certificate', 'Academic Marksheet', 'Bank Account Info'].map((f) => (
                    <label key={f} className="flex items-center space-x-2 text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={deficiencyFields.includes(f)}
                        onChange={() => toggleDeficiency(f)}
                        className="rounded text-[#0b2545]"
                      />
                      <span>{f}</span>
                    </label>
                  ))}
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Official Audit Remarks <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Enter detailed scrutiny reasons for approval, rejection, or required corrections..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-600 space-y-1">
                <p>
                  <strong>Role Authority:</strong>{' '}
                  {user?.role === 'institute_officer'
                    ? 'College Nodal Desk: Approving forwards to District Welfare Officer.'
                    : 'District Welfare Desk: Approving triggers State DBT Sanction & PFMS.'}
                </p>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3 rounded-xl transition-all shadow-md text-xs flex items-center justify-center space-x-2"
              >
                {isProcessing ? (
                  <span>Recording Official Decision...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Execute Decision: {decisionAction}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
