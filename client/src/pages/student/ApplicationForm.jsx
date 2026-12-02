import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveDraftApplication, submitApplication } from '../../store/slices/applicationSlice';
import { fetchScholarships } from '../../store/slices/scholarshipSlice';
import api from '../../services/api';
import {
  User,
  Phone,
  GraduationCap,
  Users,
  CreditCard,
  Award,
  Upload,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Save,
  ShieldCheck,
  AlertCircle,
  FileCheck,
  IndianRupee,
} from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const formatINR = (val) => {
  const num = Number(val);
  if (Number.isNaN(num) || val === '') return '₹0';
  return `₹${num.toLocaleString('en-IN')}`;
};

const buildInitialApplicationForm = (user, initialSchemeId) => {
  const profile = user?.profile || {};
  return {
    fullName: user?.name || '',
    dob: profile?.dateOfBirth ? new Date(profile.dateOfBirth).toISOString().split('T')[0] : '',
    gender: profile?.gender || 'Male',
    category: profile?.category || user?.category || 'ST',
    subTribe: profile?.subTribe || '',
    casteCertificateNo: profile?.casteCertificateNo || '',
    aadhaarLast4: profile?.aadhaarNumber ? profile.aadhaarNumber.slice(-4) : '',
    fatherName: profile?.fatherName || '',
    motherName: profile?.motherName || '',

    email: user?.email || '',
    mobile: user?.mobile || '',
    addressLine: profile?.currentAddress?.addressLine || '',
    district: user?.district || profile?.domicileDistrict || '',
    state: user?.state || profile?.domicileState || '',
    pincode: profile?.currentAddress?.pincode || '',

    educationLevel: profile?.currentEnrollment?.educationLevel || 'Undergraduate',
    institutionName: profile?.currentEnrollment?.institutionName || '',
    institutionCode: '',
    courseName: profile?.currentEnrollment?.courseName || '',
    currentYearOrSemester: profile?.currentEnrollment?.currentYearOrSemester || '',
    rollNumber: profile?.currentEnrollment?.rollNumber || '',
    previousCourse: '',
    previousPercentage: '',
    passingYear: '',

    annualIncome: profile?.familyAnnualIncome ?? '',
    incomeCertificateNo: profile?.incomeCertificateNo || '',
    rdNumber: '',
    incomeVerificationMethod: 'Manual Entry',
    incomeVerified: false,
    isBPL: Boolean(profile?.isBPLorEWS),
    fatherOccupation: '',
    motherOccupation: '',

    accountHolderName: profile?.bankDetails?.accountHolderName || user?.name || '',
    accountNumber: profile?.bankDetails?.accountNumber || '',
    ifscCode: profile?.bankDetails?.ifscCode || '',
    bankName: profile?.bankDetails?.bankName || '',
    branchName: profile?.bankDetails?.branchName || '',
    isAadhaarLinked: Boolean(profile?.bankDetails?.isAadhaarLinked),

    scholarshipId: initialSchemeId,

    casteCertUploaded: false,
    incomeCertUploaded: false,
    marksheetUploaded: false,
    bonafideUploaded: false,
    passbookUploaded: false,
  };
};

export default function ApplicationForm() {
  const [searchParams] = useSearchParams();
  const initialSchemeId = searchParams.get('schemeId') || '';
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { items: scholarships } = useSelector((state) => state.scholarships);

  const [currentStep, setCurrentStep] = useState(1);
  const [applicationId, setApplicationId] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState(() => buildInitialApplicationForm(user, initialSchemeId));

  // Reset form cleanly whenever logged-in user changes
  useEffect(() => {
    setApplicationId(null);
    setCurrentStep(1);
    setFormData(buildInitialApplicationForm(user, initialSchemeId));
  }, [user?._id, initialSchemeId]);

  useEffect(() => {
    dispatch(fetchScholarships());
  }, [dispatch]);

  // Set default scholarship scheme if available and not selected
  useEffect(() => {
    if (!formData.scholarshipId && scholarships.length > 0) {
      setFormData((prev) => ({ ...prev, scholarshipId: scholarships[1]._id || scholarships[0]._id }));
    }
  }, [scholarships, formData.scholarshipId]);

  const steps = [
    { num: 1, title: 'Personal Info', icon: User },
    { num: 2, title: 'Contact & Domicile', icon: Phone },
    { num: 3, title: 'Academic Details', icon: GraduationCap },
    { num: 4, title: 'Family & Income', icon: Users },
    { num: 5, title: 'Bank (DBT)', icon: CreditCard },
    { num: 6, title: 'Scheme Selection', icon: Award },
    { num: 7, title: 'Document Checklist', icon: Upload },
    { num: 8, title: 'Review & Submit', icon: FileCheck },
  ];

  const handleSaveDraft = async () => {
    setErrorMessage('');
    setSaveMessage('');
    try {
      const resultAction = await dispatch(
        saveDraftApplication({
          applicationId,
          scholarshipId: formData.scholarshipId,
          currentStep,
          personalDetails: {
            fullName: formData.fullName,
            dob: formData.dob,
            gender: formData.gender,
            category: 'ST',
            subTribe: formData.subTribe,
            casteCertificateNo: formData.casteCertificateNo,
            aadhaarLast4: formData.aadhaarLast4,
            fatherName: formData.fatherName,
            motherName: formData.motherName,
          },
          contactDetails: {
            email: formData.email,
            mobile: formData.mobile,
            addressLine: formData.addressLine,
            district: formData.district,
            state: formData.state,
            pincode: formData.pincode,
          },
          academicDetails: {
            educationLevel: formData.educationLevel,
            institutionName: formData.institutionName,
            institutionCode: formData.institutionCode,
            courseName: formData.courseName,
            currentYearOrSemester: formData.currentYearOrSemester,
            rollNumber: formData.rollNumber,
            previousCourse: formData.previousCourse,
            previousPercentage: formData.previousPercentage,
            passingYear: formData.passingYear,
          },
          familyDetails: {
            annualIncome: formData.annualIncome,
            incomeCertificateNo: formData.incomeCertificateNo,
            rdNumber: formData.rdNumber,
            incomeVerificationMethod: formData.incomeVerificationMethod,
            incomeVerified: formData.incomeVerified,
            isBPL: formData.isBPL,
            fatherOccupation: formData.fatherOccupation,
            motherOccupation: formData.motherOccupation,
          },
          bankDetails: {
            accountHolderName: formData.accountHolderName,
            accountNumber: formData.accountNumber,
            ifscCode: formData.ifscCode,
            bankName: formData.bankName,
            branchName: formData.branchName,
            isAadhaarLinked: formData.isAadhaarLinked,
          },
        })
      );

      if (saveDraftApplication.fulfilled.match(resultAction)) {
        setApplicationId(resultAction.payload._id);
        setSaveMessage('Application progress saved as draft successfully!');
        setTimeout(() => setSaveMessage(''), 3500);
      } else {
        setErrorMessage(resultAction.payload || 'Could not save draft.');
      }
    } catch (err) {
      setErrorMessage(err.message);
    }
  };

  const handleNext = async () => {
    // Save draft state while navigating steps
    await handleSaveDraft();
    if (currentStep < 8) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      // First ensure draft is up to date
      const draftResult = await dispatch(
        saveDraftApplication({
          applicationId,
          scholarshipId: formData.scholarshipId,
          currentStep: 8,
          personalDetails: formData,
          contactDetails: formData,
          academicDetails: formData,
          familyDetails: formData,
          bankDetails: formData,
        })
      );

      const targetId = draftResult.payload?._id || applicationId;

      if (!targetId) {
        throw new Error('Application draft was not saved properly. Please try again.');
      }

      const submitResult = await dispatch(submitApplication(targetId));

      if (submitResult.payload?._id) {
        navigate(`/student/applications/${targetId}/tracking`);
      } else {
        setErrorMessage(submitResult.payload || 'Failed to submit application.');
        setIsSubmitting(false);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Submission error');
      setIsSubmitting(false);
    }
  };

  const selectedScheme = scholarships.find((s) => s._id === formData.scholarshipId);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Government Scholarship Form • AY 2026-27
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            New Scholarship Application
          </h1>
          <p className="text-xs text-slate-500">
            Multi-stage unified application portal for ST students with auto-save and document linkage.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Draft</span>
          </button>
        </div>
      </div>

      {/* Messages */}
      {saveMessage && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-medium flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{saveMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 bg-rose-50 border border-rose-300 text-rose-900 rounded-xl text-xs font-medium flex items-center space-x-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-rose-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Stepper Tabs */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <div className="flex items-center min-w-max space-x-2">
          {steps.map((s) => {
            const Icon = s.icon;
            const isCompleted = s.num < currentStep;
            const isCurrent = s.num === currentStep;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setCurrentStep(s.num)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isCurrent
                    ? 'bg-[#0b2545] text-white shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isCurrent
                      ? 'bg-amber-400 text-slate-950'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isCompleted ? '✓' : s.num}
                </div>
                <span>{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Contents */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 1: Personal Information
              </h2>
              <p className="text-xs text-slate-500">Provide official personal and ST caste identity details.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Caste Category ({formData.category}) / Sub-Caste or Sub-Tribe
                </label>
                <div className="flex space-x-2">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-28 px-3 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-bold"
                  >
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                  </select>
                  <input
                    type="text"
                    value={formData.subTribe}
                    onChange={(e) => setFormData({ ...formData, subTribe: e.target.value })}
                    placeholder={formData.category === 'SC' ? 'Sub-Caste (Optional)' : 'ST Sub-Tribe'}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ST Caste Certificate No.</label>
                <input
                  type="text"
                  required
                  value={formData.casteCertificateNo}
                  onChange={(e) => setFormData({ ...formData, casteCertificateNo: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Aadhaar (Last 4 Digits)</label>
                <input
                  type="text"
                  maxLength={4}
                  required
                  value={formData.aadhaarLast4}
                  onChange={(e) => setFormData({ ...formData, aadhaarLast4: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Father's Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.fatherName}
                  onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Mother's Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.motherName}
                  onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Contact Details */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 2: Contact & Domicile Information
              </h2>
              <p className="text-xs text-slate-500">Provide correspondence and state domicile details.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Residential / Hostel Address</label>
                <input
                  type="text"
                  required
                  value={formData.addressLine}
                  onChange={(e) => setFormData({ ...formData, addressLine: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Domicile District</label>
                <input
                  type="text"
                  required
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Domicile State</label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pin Code</label>
                <input
                  type="text"
                  required
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Academic Details */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 3: Academic Information
              </h2>
              <p className="text-xs text-slate-500">Current course enrollment and previous qualification scores.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Current Education Level</label>
                <select
                  value={formData.educationLevel}
                  onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                >
                  <option value="Class 9">Class 9</option>
                  <option value="Class 10">Class 10</option>
                  <option value="Class 11">Class 11</option>
                  <option value="Class 12">Class 12</option>
                  <option value="Diploma / Polytechnic">Diploma / Polytechnic</option>
                  <option value="Undergraduate">Undergraduate (Degree / B.Tech / MBBS)</option>
                  <option value="Postgraduate">Postgraduate (Masters / M.Tech / MBA)</option>
                  <option value="M.Phil / Ph.D">Doctoral (M.Phil / Ph.D)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Current Course Name</label>
                <input
                  type="text"
                  required
                  value={formData.courseName}
                  onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Institution Name</label>
                <input
                  type="text"
                  required
                  value={formData.institutionName}
                  onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Current Year / Semester</label>
                <input
                  type="text"
                  required
                  value={formData.currentYearOrSemester}
                  onChange={(e) => setFormData({ ...formData, currentYearOrSemester: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Enrollment / Roll Number</label>
                <input
                  type="text"
                  required
                  value={formData.rollNumber}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Previous Qualifying Course</label>
                <input
                  type="text"
                  required
                  value={formData.previousCourse}
                  onChange={(e) => setFormData({ ...formData, previousCourse: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Previous Exam Percentage (%)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.previousPercentage}
                  onChange={(e) => setFormData({ ...formData, previousPercentage: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Family Details */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 4: Family & Income Details
              </h2>
              <p className="text-xs text-slate-500">Government revenue certified income information.</p>
            </div>

            <div className="space-y-5 text-xs">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <IndianRupee className="w-4 h-4 text-[#0b2545]" />
                    <span className="font-heading font-bold text-sm text-[#0b2545]">
                      Annual Family Income Details
                    </span>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    {formData.annualIncome !== '' ? formatINR(formData.annualIncome) : '₹0'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Total Annual Family Income (₹) *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={formData.annualIncome}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          annualIncome: e.target.value.replace(/[^0-9]/g, ''),
                        })
                      }
                      placeholder="e.g., 150000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Entered amount: <strong>{formatINR(formData.annualIncome)}</strong> (manual entry only; not auto-calculated from documents)
                    </p>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Income Certificate Number (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.incomeCertificateNo}
                      onChange={(e) =>
                        setFormData({ ...formData, incomeCertificateNo: e.target.value })
                      }
                      placeholder="Certificate reference number"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Father's Occupation</label>
                  <input
                    type="text"
                    value={formData.fatherOccupation}
                    onChange={(e) => setFormData({ ...formData, fatherOccupation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Mother's Occupation</label>
                  <input
                    type="text"
                    value={formData.motherOccupation}
                    onChange={(e) => setFormData({ ...formData, motherOccupation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Bank Details */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 5: Bank Account Information for Direct Benefit Transfer (DBT)
              </h2>
              <p className="text-xs text-slate-500">Provide personal bank details for PFMS electronic credit.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Account Holder Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.accountHolderName}
                  onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bank Name</label>
                <input
                  type="text"
                  required
                  value={formData.bankName}
                  onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bank Account Number</label>
                <input
                  type="text"
                  required
                  value={formData.accountNumber}
                  onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">IFSC Code</label>
                <input
                  type="text"
                  required
                  value={formData.ifscCode}
                  onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value.toUpperCase() })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono uppercase"
                />
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-900 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                <strong>Aadhaar Seeding Confirmation:</strong> This bank account is registered with the National Payments Corporation of India (NPCI) for ABPS DBT transfers.
              </span>
            </div>
          </div>
        )}

        {/* Step 6: Scholarship Scheme Selection */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 6: Scholarship Scheme Selection
              </h2>
              <p className="text-xs text-slate-500">Choose the central tribal scheme you are applying for.</p>
            </div>

            <div className="space-y-3">
              {scholarships.map((scheme) => {
                const isSelected = formData.scholarshipId === scheme._id;
                return (
                  <label
                    key={scheme._id}
                    onClick={() => setFormData({ ...formData, scholarshipId: scheme._id })}
                    className={`block p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-400'
                        : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-heading font-bold text-sm text-[#0b2545]">
                            {scheme.name}
                          </span>
                          <span className="text-[10px] font-bold bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                            {scheme.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2">{scheme.description}</p>
                        <p className="text-xs font-mono font-bold text-emerald-700 pt-1">
                          Grant: ₹{scheme.financialBenefits?.annualGrant?.toLocaleString('en-IN')} / year
                        </p>
                      </div>

                      <input
                        type="radio"
                        name="scholarshipSelect"
                        checked={isSelected}
                        onChange={() => setFormData({ ...formData, scholarshipId: scheme._id })}
                        className="mt-1 w-4 h-4 text-[#0b2545]"
                      />
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 7: Document Upload Verification Checklist */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 7: Mandatory Certificate Checklist
              </h2>
              <p className="text-xs text-slate-500">Confirm you have uploaded required ST and academic certificates.</p>
            </div>

            <div className="space-y-3 text-xs">
              {[
                { name: 'ST Caste Certificate', desc: 'Issued by SDM / Tehsildar with digital sign' },
                { name: 'Annual Income Certificate', desc: 'Valid for current financial year 2026-27' },
                { name: 'Previous Academic Marksheet', desc: '10th / 12th / Degree marksheet' },
                { name: 'College Bonafide Certificate', desc: 'Certified by college principal or nodal desk' },
                { name: 'Bank Passbook / Cancelled Cheque', desc: 'Showing account number and IFSC clearly' },
                { name: 'Aadhaar Card Copy', desc: 'UIDAI identity card' },
              ].map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200"
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">{doc.name}</p>
                      <p className="text-[11px] text-slate-500">{doc.desc}</p>
                    </div>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    Ready for Verification
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 8: Final Review & Submit */}
        {currentStep === 8 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-heading font-bold text-[#0b2545]">
                Step 8: Final Review & Formal Submission
              </h2>
              <p className="text-xs text-slate-500">Please review your complete application dossier before final submission.</p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wider">
                  Target Scholarship Scheme
                </span>
                <p className="font-heading font-bold text-base text-[#0b2545]">
                  {selectedScheme?.name || 'Selected Scheme'}
                </p>
                <p className="text-xs text-emerald-800 font-mono font-bold">
                  Sanction Amount: ₹{selectedScheme?.financialBenefits?.annualGrant?.toLocaleString('en-IN')} / year
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-1">
                    Student Details
                  </h4>
                  <p><strong>Name:</strong> {formData.fullName}</p>
                  <p><strong>Category:</strong> ST ({formData.subTribe})</p>
                  <p><strong>Caste Cert:</strong> {formData.casteCertificateNo}</p>
                  <p><strong>Aadhaar:</strong> XXXX-XXXX-{formData.aadhaarLast4}</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-1">
                    Institution & Course
                  </h4>
                  <p><strong>Institution:</strong> {formData.institutionName}</p>
                  <p><strong>Course:</strong> {formData.courseName}</p>
                  <p><strong>Roll Number:</strong> {formData.rollNumber}</p>
                  <p><strong>Score:</strong> {formData.previousPercentage}%</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-1">
                    Income Details
                  </h4>
                  <p><strong>Annual Income:</strong> ₹{formData.annualIncome?.toLocaleString('en-IN')}</p>
                  <p><strong>Certificate No:</strong> {formData.incomeCertificateNo}</p>
                  <p><strong>Father Occupation:</strong> {formData.fatherOccupation}</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h4 className="font-bold text-slate-800 border-b border-slate-200 pb-1">
                    Bank (DBT Account)
                  </h4>
                  <p><strong>Account Holder:</strong> {formData.accountHolderName}</p>
                  <p><strong>Bank:</strong> {formData.bankName}</p>
                  <p><strong>Account No:</strong> {formData.accountNumber}</p>
                  <p><strong>IFSC Code:</strong> {formData.ifscCode}</p>
                </div>
              </div>

              <div className="p-3 bg-slate-100 rounded-xl text-[11px] text-slate-600">
                <strong>Solemn Affirmation:</strong> By clicking "Submit Application", I verify that all facts stated herein are authentic. Upon submission, this dossier will be locked and forwarded to the College Nodal Officer for verification.
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold flex items-center space-x-1.5 ${
              currentStep === 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-slate-50'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Step</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Progress</span>
            </button>

            {currentStep < 8 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-md"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-2.5 rounded-xl text-xs flex items-center space-x-2 shadow-md"
              >
                {isSubmitting ? (
                  <span>Submitting Dossier...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Submit Application</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
