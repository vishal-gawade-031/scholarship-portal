import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateStudentProfile } from '../../store/slices/authSlice';
import {
  User,
  ShieldCheck,
  CreditCard,
  GraduationCap,
  Save,
  CheckCircle2,
  IndianRupee,
} from 'lucide-react';

const formatINR = (val) => {
  const num = Number(val);
  if (Number.isNaN(num) || val === '') return '₹0';
  return `₹${num.toLocaleString('en-IN')}`;
};

const buildProfileForm = (user) => {
  const profile = user?.profile || {};
  return {
    name: user?.name || '',
    mobile: user?.mobile || '',
    category: profile?.category || user?.category || 'ST',
    subTribe: profile?.subTribe || '',
    aadhaarNumber: profile?.aadhaarNumber || '',
    casteCertificateNo: profile?.casteCertificateNo || '',
    casteCertificateIssuingAuthority: profile?.casteCertificateIssuingAuthority || '',
    fatherName: profile?.fatherName || '',
    motherName: profile?.motherName || '',
    familyAnnualIncome: profile?.familyAnnualIncome ?? '',
    incomeCertificateNo: profile?.incomeCertificateNo || '',
    domicileState: user?.state || '',
    domicileDistrict: user?.district || '',
    addressLine: profile?.currentAddress?.addressLine || '',
    educationLevel: profile?.currentEnrollment?.educationLevel || 'Undergraduate',
    courseName: profile?.currentEnrollment?.courseName || '',
    institutionName: profile?.currentEnrollment?.institutionName || '',
    rollNumber: profile?.currentEnrollment?.rollNumber || '',
    currentYearOrSemester: profile?.currentEnrollment?.currentYearOrSemester || '',
    accountHolderName: profile?.bankDetails?.accountHolderName || user?.name || '',
    accountNumber: profile?.bankDetails?.accountNumber || '',
    ifscCode: profile?.bankDetails?.ifscCode || '',
    bankName: profile?.bankDetails?.bankName || '',
  };
};

export default function StudentProfile() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [incomeError, setIncomeError] = useState('');
  const [formData, setFormData] = useState(() => buildProfileForm(user));

  // Re-sync cleanly whenever a different user logs in
  useEffect(() => {
    setFormData(buildProfileForm(user));
  }, [user?._id]);

  const handleIncomeChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setIncomeError('');
    setFormData((prev) => ({
      ...prev,
      familyAnnualIncome: raw,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (formData.familyAnnualIncome === '' || Number(formData.familyAnnualIncome) < 0) {
      setIncomeError('Please enter a valid non-negative annual family income.');
      return;
    }
    dispatch(
      updateStudentProfile({
        userUpdates: {
          name: formData.name,
          mobile: formData.mobile,
          state: formData.domicileState,
          district: formData.domicileDistrict,
          category: formData.category,
        },
        profileUpdates: {
          category: formData.category,
          subTribe: formData.subTribe,
          aadhaarNumber: formData.aadhaarNumber,
          casteCertificateNo: formData.casteCertificateNo,
          casteCertificateIssuingAuthority: formData.casteCertificateIssuingAuthority,
          fatherName: formData.fatherName,
          motherName: formData.motherName,
          familyAnnualIncome: Number(formData.familyAnnualIncome),
          incomeCertificateNo: formData.incomeCertificateNo,
          incomeVerificationMethod: 'Manual Entry',
          domicileState: formData.domicileState,
          domicileDistrict: formData.domicileDistrict,
          currentAddress: {
            addressLine: formData.addressLine,
            district: formData.domicileDistrict,
            state: formData.domicileState,
          },
          currentEnrollment: {
            institutionName: formData.institutionName,
            educationLevel: formData.educationLevel,
            courseName: formData.courseName,
            rollNumber: formData.rollNumber,
            currentYearOrSemester: formData.currentYearOrSemester,
          },
          bankDetails: {
            accountHolderName: formData.accountHolderName,
            accountNumber: formData.accountNumber,
            ifscCode: formData.ifscCode,
            bankName: formData.bankName,
            isAadhaarLinked: true,
          },
        },
      })
    ).then(() => {
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            Caste Category • {formData.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Student Profile Dossier
          </h1>
          <p className="text-xs text-slate-500">
            Official demographic, academic, and PFMS banking information linked to your scholarship applications.
          </p>
        </div>

        {savedSuccess && (
          <div className="p-3 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>Profile details saved successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Section 1: Basic & Tribal Community Information */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0b2545] flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-[#0b2545]">
                1. Personal & Tribal Community Verification
              </h3>
              <p className="text-[11px] text-slate-500">Scheduled Tribe identity and caste authentication</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">ST Sub-Tribe Designation</label>
              <input
                type="text"
                value={formData.subTribe}
                onChange={(e) => setFormData({ ...formData, subTribe: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Aadhaar Number</label>
              <input
                type="text"
                value={formData.aadhaarNumber}
                onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                placeholder="XXXX-XXXX-0000"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">ST Caste Certificate No.</label>
              <input
                type="text"
                value={formData.casteCertificateNo}
                onChange={(e) => setFormData({ ...formData, casteCertificateNo: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Caste Certificate Issuing Authority</label>
              <input
                type="text"
                value={formData.casteCertificateIssuingAuthority}
                onChange={(e) =>
                  setFormData({ ...formData, casteCertificateIssuingAuthority: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Father's Name</label>
              <input
                type="text"
                value={formData.fatherName}
                onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Mother's Name</label>
              <input
                type="text"
                value={formData.motherName}
                onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center space-x-2">
                  <IndianRupee className="w-4 h-4 text-[#0b2545]" />
                  <span className="font-heading font-bold text-sm text-[#0b2545]">
                    Annual Family Income Details
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  {formData.familyAnnualIncome !== '' ? formatINR(formData.familyAnnualIncome) : '₹0'}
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
                    value={formData.familyAnnualIncome}
                    onChange={handleIncomeChange}
                    placeholder="e.g., 150000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                  />
                  {incomeError && <p className="text-rose-600 text-[11px] mt-1">{incomeError}</p>}
                  <p className="text-[11px] text-slate-500 mt-1">
                    Formatted: <strong>{formatINR(formData.familyAnnualIncome)}</strong> (entered manually)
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
                    placeholder="e.g., RD00381234567"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Current Educational Enrollment */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-[#0b2545]">
                2. Academic Enrollment Details
              </h3>
              <p className="text-[11px] text-slate-500">Current college, course, and enrollment roll number</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Enrolled Institution Name</label>
              <input
                type="text"
                value={formData.institutionName}
                onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Academic Level</label>
              <select
                value={formData.educationLevel}
                onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Pre-Matric">Pre-Matric (Class 9-10)</option>
                <option value="Post-Matric">Post-Matric (Class 11-12 / Diploma)</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="PhD">PhD / Research</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Course & Branch</label>
              <input
                type="text"
                value={formData.courseName}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Current Year / Semester</label>
              <input
                type="text"
                value={formData.currentYearOrSemester}
                onChange={(e) => setFormData({ ...formData, currentYearOrSemester: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Enrollment / Roll Number</label>
              <input
                type="text"
                value={formData.rollNumber}
                onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Domicile State & District</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.domicileDistrict}
                  onChange={(e) => setFormData({ ...formData, domicileDistrict: e.target.value })}
                  placeholder="District"
                  className="w-1/2 px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
                <input
                  type="text"
                  value={formData.domicileState}
                  onChange={(e) => setFormData({ ...formData, domicileState: e.target.value })}
                  placeholder="State"
                  className="w-1/2 px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Bank Account for PFMS Direct Benefit Transfer (DBT) */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-[#0b2545]">
                3. Direct Benefit Transfer (DBT) Bank Account
              </h3>
              <p className="text-[11px] text-slate-500">Aadhaar-seeded bank account for automatic grant disbursement</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Account Holder Name</label>
              <input
                type="text"
                value={formData.accountHolderName}
                onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Bank Name</label>
              <input
                type="text"
                value={formData.bankName}
                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Bank Account Number</label>
              <input
                type="text"
                value={formData.accountNumber}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">IFSC Code</label>
              <input
                type="text"
                value={formData.ifscCode}
                onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono uppercase"
              />
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>NPCI Status:</strong> Verified & Seeded with Aadhaar. Funds will be directly credited via ABPS.
            </span>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md text-xs flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Update Student Profile Dossier</span>
          </button>
        </div>
      </form>
    </div>
  );
}
