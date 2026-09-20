import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateStudentProfile } from '../../store/slices/authSlice';
import {
  User,
  ShieldCheck,
  Building,
  CreditCard,
  GraduationCap,
  Save,
  CheckCircle2,
  AlertCircle,
  FileText,
  MapPin,
} from 'lucide-react';

export default function StudentProfile() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const profile = user?.profile || {};

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    mobile: user?.mobile || '',
    subTribe: profile?.subTribe || 'Gond',
    aadhaarNumber: profile?.aadhaarNumber || 'XXXX-XXXX-9842',
    casteCertificateNo: profile?.casteCertificateNo || 'MP/ST/2023/88921',
    casteCertificateIssuingAuthority:
      profile?.casteCertificateIssuingAuthority || 'Sub-Divisional Magistrate (SDM), Bhopal',
    fatherName: profile?.fatherName || 'Mangal Gond',
    motherName: profile?.motherName || 'Sunita Gond',
    familyAnnualIncome: profile?.familyAnnualIncome || 120000,
    incomeCertificateNo: profile?.incomeCertificateNo || 'INC/MP/2025/11029',
    domicileState: user?.state || 'Madhya Pradesh',
    domicileDistrict: user?.district || 'Bhopal',
    addressLine: profile?.currentAddress?.addressLine || 'Tribal Boys Hostel, MANIT Campus, Near Gate 2',
    courseName: profile?.currentEnrollment?.courseName || 'Bachelor of Technology (Computer Science)',
    institutionName: profile?.currentEnrollment?.institutionName || 'Maulana Azad National Institute of Technology (MANIT)',
    rollNumber: profile?.currentEnrollment?.rollNumber || '231110048',
    currentYearOrSemester: profile?.currentEnrollment?.currentYearOrSemester || 'Year 3 (Semester 5)',
    accountHolderName: profile?.bankDetails?.accountHolderName || user?.name || 'Rahul Gond',
    accountNumber: profile?.bankDetails?.accountNumber || '38920192831',
    ifscCode: profile?.bankDetails?.ifscCode || 'SBIN0001608',
    bankName: profile?.bankDetails?.bankName || 'State Bank of India',
  });

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(
      updateStudentProfile({
        userUpdates: {
          name: formData.name,
          mobile: formData.mobile,
          state: formData.domicileState,
          district: formData.domicileDistrict,
        },
        profileUpdates: {
          subTribe: formData.subTribe,
          aadhaarNumber: formData.aadhaarNumber,
          casteCertificateNo: formData.casteCertificateNo,
          casteCertificateIssuingAuthority: formData.casteCertificateIssuingAuthority,
          fatherName: formData.fatherName,
          motherName: formData.motherName,
          familyAnnualIncome: formData.familyAnnualIncome,
          incomeCertificateNo: formData.incomeCertificateNo,
          domicileState: formData.domicileState,
          domicileDistrict: formData.domicileDistrict,
          currentAddress: {
            addressLine: formData.addressLine,
            district: formData.domicileDistrict,
            state: formData.domicileState,
          },
          currentEnrollment: {
            institutionName: formData.institutionName,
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
            Aadhaar Seeded • ST Verified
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
              <label className="block font-semibold text-slate-700 mb-1">Aadhaar (Last 4 digits)</label>
              <input
                type="text"
                disabled
                value={formData.aadhaarNumber}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-500"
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

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Family Annual Income (₹)</label>
              <input
                type="number"
                value={formData.familyAnnualIncome}
                onChange={(e) => setFormData({ ...formData, familyAnnualIncome: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
              />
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
