import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout, clearAuthError } from '../../store/slices/authSlice';
import api from '../../services/api';
import {
  Award,
  Upload,
  FileText,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  IndianRupee,
  Loader2,
} from 'lucide-react';

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const INDIAN_STATES = [
  'Karnataka',
  'Madhya Pradesh',
  'Maharashtra',
  'Jharkhand',
  'Odisha',
  'Chhattisgarh',
  'Rajasthan',
  'Gujarat',
  'Assam',
  'Telangana',
  'Andhra Pradesh',
  'Tamil Nadu',
  'West Bengal',
  'Uttar Pradesh',
  'Other State / UT',
];

const EDUCATION_LEVELS = [
  'Class 11',
  'Class 12',
  'Diploma / Polytechnic',
  'Undergraduate',
  'Postgraduate',
  'M.Phil',
  'Ph.D',
];

export default function CategoryRegistrationForm({ category = 'SC' }) {
  const isSC = category === 'SC';
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(logout());
    dispatch(clearAuthError());
  }, [dispatch]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: 'Male',
    state: 'Karnataka',
    district: '',
    institutionName: '',
    courseName: '',
    educationLevel: 'Undergraduate',
    currentAcademicYear: '1st Year',
    rollNumber: '',
    subTribe: isSC ? 'Scheduled Caste (SC)' : 'Gond',
    familyAnnualIncome: '',
  });

  const [docs, setDocs] = useState({
    casteCertificate: null,
    incomeCertificate: null,
    studentPhoto: null,
    collegeIdCard: null,
    previousMarksheet: null,
  });

  const [previews, setPreviews] = useState({});
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Revoke object URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [previews]);

  const docSpecs = [
    {
      key: 'casteCertificate',
      label: isSC ? 'SC Caste Certificate' : 'ST Caste / Tribe Certificate',
      accept: '.jpg,.jpeg,.png,.pdf',
      imageOnly: false,
      hint: 'JPG, JPEG, PNG or PDF (Max 5 MB)',
    },
    {
      key: 'incomeCertificate',
      label: 'Family Income Certificate',
      accept: '.jpg,.jpeg,.png,.pdf',
      imageOnly: false,
      hint: 'JPG, JPEG, PNG or PDF (Max 5 MB)',
    },
    {
      key: 'studentPhoto',
      label: 'Student Photograph',
      accept: '.jpg,.jpeg,.png',
      imageOnly: true,
      hint: 'JPG, JPEG or PNG image only (Max 5 MB)',
    },
    {
      key: 'collegeIdCard',
      label: 'College ID Card',
      accept: '.jpg,.jpeg,.png,.pdf',
      imageOnly: false,
      hint: 'JPG, JPEG, PNG or PDF (Max 5 MB)',
    },
    {
      key: 'previousMarksheet',
      label: 'Previous Year Marks Card',
      accept: '.jpg,.jpeg,.png,.pdf',
      imageOnly: false,
      hint: 'JPG, JPEG, PNG or PDF (Max 5 MB)',
    },
  ];

  const handleFileChange = (spec, file) => {
    setErrorMsg('');
    if (!file) return;

    const allowedRegex = spec.imageOnly ? /^image\/(jpeg|jpg|png)$/i : /^(image\/(jpeg|jpg|png)|application\/pdf)$/i;
    const extAllowed = spec.imageOnly ? /\.(jpe?g|png)$/i : /\.(jpe?g|png|pdf)$/i;

    if (!allowedRegex.test(file.type) || !extAllowed.test(file.name)) {
      setErrorMsg(`${spec.label}: Invalid file type. Allowed: ${spec.hint}.`);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg(`${spec.label}: File exceeds 5 MB maximum size.`);
      return;
    }

    if (previews[spec.key]) {
      URL.revokeObjectURL(previews[spec.key]);
    }

    const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
    setDocs((prev) => ({ ...prev, [spec.key]: file }));
    setPreviews((prev) => ({ ...prev, [spec.key]: previewUrl }));
  };

  const handleRemoveFile = (key) => {
    if (previews[key]) URL.revokeObjectURL(previews[key]);
    setDocs((prev) => ({ ...prev, [key]: null }));
    setPreviews((prev) => ({ ...prev, [key]: null }));
  };

  const handleIncomeChange = (raw) => {
    if (raw === '') {
      setFormData((prev) => ({ ...prev, familyAnnualIncome: '' }));
      return;
    }
    // Accept digits only (reject negative signs, letters, symbols)
    const digitsOnly = raw.replace(/[^\d]/g, '');
    setFormData((prev) => ({ ...prev, familyAnnualIncome: digitsOnly }));
  };

  const formattedInr =
    formData.familyAnnualIncome !== '' && Number.isFinite(Number(formData.familyAnnualIncome))
      ? `₹${Number(formData.familyAnnualIncome).toLocaleString('en-IN')}`
      : '₹0';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!/^\d{10}$/.test(formData.mobile)) {
      setErrorMsg('Mobile Number must be exactly 10 digits.');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Password and Confirm Password do not match.');
      return;
    }
    if (formData.familyAnnualIncome === '' || Number(formData.familyAnnualIncome) < 0) {
      setErrorMsg('Please enter a valid non-negative Total Annual Family Income.');
      return;
    }

    for (const spec of docSpecs) {
      if (!docs[spec.key]) {
        setErrorMsg(`Please upload the mandatory document: ${spec.label}.`);
        return;
      }
    }

    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      const payload = new FormData();
      payload.append('category', category);
      payload.append('name', formData.name.trim());
      payload.append('email', formData.email.trim());
      payload.append('mobile', formData.mobile.trim());
      payload.append('password', formData.password);
      payload.append('dateOfBirth', formData.dateOfBirth);
      payload.append('gender', formData.gender);
      payload.append('state', formData.state);
      payload.append('district', formData.district.trim());
      payload.append('institutionName', formData.institutionName.trim());
      payload.append('courseName', formData.courseName.trim());
      payload.append('educationLevel', formData.educationLevel);
      payload.append('currentAcademicYear', formData.currentAcademicYear);
      payload.append('rollNumber', formData.rollNumber.trim());
      payload.append('subTribe', formData.subTribe);
      payload.append('familyAnnualIncome', formData.familyAnnualIncome);

      for (const spec of docSpecs) {
        payload.append(spec.key, docs[spec.key]);
      }

      localStorage.removeItem('tribal_token');
      localStorage.removeItem('tribal_user');

      const res = await api.post('/auth/register', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (evt) => {
          if (evt.total) {
            setUploadProgress(Math.round((evt.loaded * 100) / evt.total));
          }
        },
      });

      setSuccessMsg(res.data.message || 'Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login', {
          replace: true,
          state: {
            registeredEmail: formData.email.trim(),
            registeredMessage: `${category} Student Registration successful! Sign in with your newly created credentials.`,
          },
        });
      }, 900);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Registration failed. Please verify your details.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to="/register"
          className="text-xs font-semibold text-slate-600 hover:text-[#0b2545] flex items-center space-x-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Category Selection</span>
        </Link>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold border ${
            isSC
              ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }`}
        >
          Caste Category: {category}
        </span>
      </div>

      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0b2545] text-amber-400 shadow-md">
          <Award className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545]">
          {isSC ? 'Scheduled Caste (SC) Student Registration' : 'Scheduled Tribe (ST) Student Registration'}
        </h1>
        <p className="text-xs text-slate-500">
          Complete your profile, enter manual annual family income, and upload all 5 mandatory certificates.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        {errorMsg && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-start space-x-2 text-rose-800">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start space-x-2 text-emerald-800">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Section 1: Personal, Account & Academic Details */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-sm font-heading font-bold text-[#0b2545] border-b border-slate-100 pb-2">
            1. Student Personal, Academic & Account Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="student@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Mobile Number (10 digits only) <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                required
                maxLength={10}
                value={formData.mobile}
                onChange={(e) =>
                  setFormData({ ...formData, mobile: e.target.value.replace(/[^\d]/g, '').slice(0, 10) })
                }
                placeholder="10-digit mobile number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Caste Category <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                readOnly
                value={isSC ? 'SC (Scheduled Caste)' : 'ST (Scheduled Tribe)'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-[#0b2545]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Date of Birth <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Gender <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                State <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                District <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                placeholder="e.g. Belagavi"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                College / University Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.institutionName}
                onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                placeholder="e.g. Jain College of Engineering, Belagavi"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Academic Level <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.educationLevel}
                onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Course Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.courseName}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                placeholder="e.g. MCA / B.Tech / B.Sc"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Current Academic Year <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.currentAcademicYear}
                onChange={(e) => setFormData({ ...formData, currentAcademicYear: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="5th Year">5th Year</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Admission / Enrollment Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.rollNumber}
                onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                placeholder="e.g. 2JI25MC023"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Password <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Confirm Password <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Re-enter password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Annual Family Income Details */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h2 className="text-sm font-heading font-bold text-[#0b2545] flex items-center space-x-2">
              <IndianRupee className="w-4 h-4 text-emerald-700" />
              <span>2. Annual Family Income Details</span>
            </h2>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Entered: {formattedInr}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Total Annual Family Income (₹) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-500 font-bold">₹</span>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={formData.familyAnnualIncome}
                  onChange={(e) => handleIncomeChange(e.target.value)}
                  placeholder="e.g. 150000"
                  className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-slate-900 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Enter numbers only (e.g., 150000 for {formattedInr === '₹0' ? '₹1,50,000' : formattedInr}). Negative values are not permitted.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-[11px] text-slate-600">
              Your manual income entry is stored directly with your profile and verified against your uploaded <strong>Family Income Certificate</strong> below during scrutiny.
            </div>
          </div>
        </div>

        {/* Section 3: Mandatory Document Upload Section */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-sm font-heading font-bold text-[#0b2545] border-b border-slate-100 pb-2">
              3. Mandatory Document Upload Section (5 Documents Required)
            </h2>
            <p className="text-[11px] text-slate-500 mt-1">
              Upload each required certificate separately. Preview images are shown automatically for JPG/PNG uploads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {docSpecs.map((spec, idx) => {
              const file = docs[spec.key];
              const previewUrl = previews[spec.key];
              return (
                <div
                  key={spec.key}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                    file ? 'bg-emerald-50/40 border-emerald-300' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-slate-900">
                        {idx + 1}. {spec.label} <span className="text-rose-500">*</span>
                      </p>
                      <p className="text-[11px] text-slate-500">{spec.hint}</p>
                    </div>
                    {file && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        Attached
                      </span>
                    )}
                  </div>

                  {file && (
                    <div className="p-2.5 bg-white rounded-xl border border-slate-200 flex items-center gap-3">
                      {previewUrl ? (
                        <img
                          src={previewUrl}
                          alt={spec.label}
                          className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center shrink-0 border border-rose-200">
                          <FileText className="w-6 h-6" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] font-semibold text-slate-800 truncate">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(spec.key)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                        title="Remove Document"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <label className="cursor-pointer inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold text-[11px] transition-colors">
                    {file ? <RefreshCw className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{file ? `Replace ${spec.label}` : `Upload ${spec.label}`}</span>
                    <input
                      type="file"
                      accept={spec.accept}
                      className="hidden"
                      onChange={(e) => {
                        handleFileChange(spec, e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              );
            })}
          </div>
        </div>

        {isSubmitting && (
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
            <div className="flex justify-between text-[11px] font-semibold text-[#0b2545]">
              <span>Uploading documents & creating {category} student account...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-emerald-600 h-2 transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3.5 rounded-2xl shadow-md text-xs flex items-center justify-center space-x-2 disabled:opacity-60"
        >
          {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>
            {isSubmitting
              ? 'Submitting Registration & Documents...'
              : `Complete ${category} Student Registration`}
          </span>
        </button>
      </form>
    </div>
  );
}
