import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { checkEligibility } from '../../store/slices/scholarshipSlice';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  AlertCircle,
  RotateCcw,
  Calendar,
} from 'lucide-react';
import IncomeVerificationWidget from '../../components/common/IncomeVerificationWidget';

export default function EligibilityChecker() {
  const dispatch = useDispatch();
  const { eligibilityResult, isLoading } = useSelector((state) => state.scholarships);

  const [formData, setFormData] = useState({
    category: 'ST',
    subTribe: 'Gond',
    educationLevel: 'Undergraduate',
    courseName: 'B.Tech Computer Science',
    familyIncome: 0,
    rdNumber: '',
    certificateNo: '',
    verificationMethod: 'Pending',
    incomeVerified: false,
    percentage: 78,
    state: 'Madhya Pradesh',
    institutionType: 'Government / Autonomous',
  });

  const [hasEvaluated, setHasEvaluated] = useState(false);
  const [verifyWarning, setVerifyWarning] = useState('');

  const handleIncomeVerified = (v) => {
    setVerifyWarning('');
    setFormData((prev) => ({
      ...prev,
      familyIncome: v.annualIncome,
      rdNumber: v.rdNumber || '',
      certificateNo: v.certificateNo || '',
      verificationMethod: v.method || 'RD Number',
      incomeVerified: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.incomeVerified || !formData.familyIncome) {
      setVerifyWarning(
        'Please verify your family income first by entering your RD Number or uploading your Income & ST Caste Certificate.'
      );
      return;
    }
    setVerifyWarning('');
    dispatch(
      checkEligibility({
        category: 'ST',
        familyIncome: formData.familyIncome,
        percentage: formData.percentage,
        educationLevel: formData.educationLevel,
        state: formData.state,
      })
    ).then(() => {
      setHasEvaluated(true);
    });
  };

  const handleReset = () => {
    setHasEvaluated(false);
    setVerifyWarning('');
    setFormData((prev) => ({
      ...prev,
      familyIncome: 0,
      rdNumber: '',
      certificateNo: '',
      verificationMethod: 'Pending',
      incomeVerified: false,
    }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Scheduled Tribe (ST) Eligibility Evaluation Wizard
        </span>
        <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
          Check Your ST Scholarship Eligibility
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Exclusively for Scheduled Tribe (ST) students. Verify your income automatically via RD Number or Certificate Upload to match across all active tribal schemes.
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {/* Social Category - Strictly ST Only */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Constitutional Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-semibold bg-emerald-50 text-emerald-900 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="ST">Scheduled Tribe (ST) — Exclusively Eligible</option>
              </select>
              <p className="text-[11px] text-emerald-700 mt-1">
                This portal is dedicated strictly to Scheduled Tribe (ST) candidates.
              </p>
            </div>

            {/* ST Sub-Tribe / PVTG */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Notified ST Sub-Tribe / PVTG <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.subTribe}
                onChange={(e) => setFormData({ ...formData, subTribe: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Gond">Gond</option>
                <option value="Bhil / Bhilala">Bhil / Bhilala</option>
                <option value="Santhal">Santhal</option>
                <option value="Baiga (PVTG)">Baiga (PVTG)</option>
                <option value="Sahariya (PVTG)">Sahariya (PVTG)</option>
                <option value="Bharia (PVTG)">Bharia (PVTG)</option>
                <option value="Munda">Munda</option>
                <option value="Oraon / Kurukh">Oraon / Kurukh</option>
                <option value="Other Notified ST">Other Notified ST</option>
              </select>
            </div>

            {/* Current Education Level */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Current Education Level <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.educationLevel}
                onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Class 9">Secondary School (Class 9)</option>
                <option value="Class 10">Secondary School (Class 10)</option>
                <option value="Class 11">Higher Secondary (Class 11)</option>
                <option value="Class 12">Higher Secondary (Class 12)</option>
                <option value="Diploma / Polytechnic">Diploma / Polytechnic / ITI</option>
                <option value="Undergraduate">Undergraduate (B.Tech, MBBS, B.Sc, B.Com, BA)</option>
                <option value="Postgraduate">Postgraduate (M.Tech, MBA, M.Sc, MA)</option>
                <option value="M.Phil / Ph.D">Doctoral Research (M.Phil / Ph.D)</option>
              </select>
            </div>

            {/* Academic Percentage */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Marks Obtained in Previous Exam (%) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                required
                value={formData.percentage}
                onChange={(e) => setFormData({ ...formData, percentage: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-800 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
              />
              <p className="text-[11px] text-slate-400 mt-1">Cut-off ranges between 40% and 60% by scheme.</p>
            </div>

            {/* Domicile State */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Domicile State <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Jharkhand">Jharkhand</option>
                <option value="Odisha">Odisha</option>
                <option value="Chhattisgarh">Chhattisgarh</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Assam">Assam</option>
                <option value="Other States">Other State / UT</option>
              </select>
            </div>

            {/* Institution Category */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Institution Type
              </label>
              <select
                value={formData.institutionType}
                onChange={(e) => setFormData({ ...formData, institutionType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Government / Autonomous">Government / Autonomous / EMRS</option>
                <option value="Institute of National Eminence">Premier Institute (IIT, NIT, IIM, AIIMS)</option>
                <option value="Private Aided">Private Aided / Vocational ITI</option>
                <option value="Foreign University">Recognized Foreign University (Abroad)</option>
              </select>
            </div>
          </div>

          {/* Automatic Income Verification (RD Number or Certificate Upload) */}
          <IncomeVerificationWidget
            annualIncome={formData.familyIncome}
            rdNumber={formData.rdNumber}
            certificateNo={formData.certificateNo}
            verificationMethod={formData.verificationMethod}
            incomeVerified={formData.incomeVerified}
            endpoint="/scholarships/verify-income"
            onVerified={handleIncomeVerified}
          />

          {verifyWarning && (
            <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center space-x-2 text-amber-900 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-700" />
              <span>{verifyWarning}</span>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Evaluation</span>
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md text-xs flex items-center space-x-2"
            >
              {isLoading ? (
                <span>Evaluating Criteria...</span>
              ) : (
                <>
                  <span>Run ST Eligibility Evaluation</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Results Section */}
      {hasEvaluated && eligibilityResult && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div
            className={`p-6 rounded-2xl border ${
              eligibilityResult.eligibleCount > 0
                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                : 'bg-rose-50/70 border-rose-300 text-rose-950'
            } flex items-center justify-between flex-wrap gap-4`}
          >
            <div className="flex items-center space-x-3">
              {eligibilityResult.eligibleCount > 0 ? (
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                  <XCircle className="w-7 h-7" />
                </div>
              )}
              <div>
                <h3 className="font-heading font-extrabold text-lg">
                  {eligibilityResult.eligibleCount > 0
                    ? `Eligible for ${eligibilityResult.eligibleCount} ST Scholarship Schemes!`
                    : 'Currently Ineligible Based on Verified Parameters'}
                </h3>
                <p className="text-xs opacity-80 mt-0.5">
                  Evaluated {eligibilityResult.totalEvaluated} ST scholarship schemes using verified income ₹
                  {Number(formData.familyIncome).toLocaleString('en-IN')}.
                </p>
              </div>
            </div>

            {eligibilityResult.eligibleCount > 0 && (
              <Link
                to="/register"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition-colors"
              >
                Register & Apply Now
              </Link>
            )}
          </div>

          {/* Individual Scheme Result Breakdown Cards */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-base text-[#0b2545]">
              Scheme Evaluation Scorecard
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {eligibilityResult.results?.map((res) => (
                <div
                  key={res.schemeId}
                  className={`p-5 rounded-2xl border transition-all ${
                    res.isEligible
                      ? 'bg-white border-emerald-300 shadow-sm ring-1 ring-emerald-200'
                      : 'bg-slate-50/80 border-slate-200 opacity-85'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {res.category}
                      </span>
                      <h4 className="font-heading font-bold text-sm text-[#0b2545] mt-1.5">
                        {res.name}
                      </h4>
                      <p className="text-xs text-emerald-700 font-mono font-semibold mt-1">
                        Grant: ₹{res.annualGrant?.toLocaleString('en-IN')} / year
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1 flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>
                          Closes: {new Date(res.applicationDeadline).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                        </span>
                      </p>
                    </div>

                    {res.isEligible ? (
                      <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Eligible</span>
                      </span>
                    ) : (
                      <span className="bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 shrink-0">
                        <XCircle className="w-3 h-3 text-rose-600" />
                        <span>Ineligible</span>
                      </span>
                    )}
                  </div>

                  {/* Reasons or Next Steps */}
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs">
                    {res.isEligible ? (
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-700 font-medium">Criteria matched 100%!</span>
                        <Link
                          to={`/student/apply?schemeId=${res.schemeId}`}
                          className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-3 py-1.5 rounded-lg text-[11px]"
                        >
                          Apply Scheme
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-1 text-slate-500">
                        <p className="font-semibold text-rose-700 text-[11px]">Reasons for Ineligibility:</p>
                        <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                          {res.reasons.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
