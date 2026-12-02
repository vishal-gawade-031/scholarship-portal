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
  ExternalLink,
  FileText,
  IndianRupee,
} from 'lucide-react';

export default function EligibilityChecker() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { eligibilityResult, isLoading } = useSelector((state) => state.scholarships);

  const [formData, setFormData] = useState({
    category: user?.profile?.category || user?.category || 'ST',
    educationLevel: user?.profile?.currentEnrollment?.educationLevel || 'Undergraduate',
    courseName: user?.profile?.currentEnrollment?.courseName || '',
    familyIncome: user?.profile?.familyAnnualIncome ? String(user.profile.familyAnnualIncome) : '',
    percentage: '75',
    state: user?.state || 'Karnataka',
  });

  const [hasEvaluated, setHasEvaluated] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleIncomeChange = (raw) => {
    if (raw === '') {
      setFormData((prev) => ({ ...prev, familyIncome: '' }));
      return;
    }
    setFormData((prev) => ({ ...prev, familyIncome: raw.replace(/[^\d]/g, '') }));
  };

  const formattedInr =
    formData.familyIncome !== '' && Number.isFinite(Number(formData.familyIncome))
      ? `₹${Number(formData.familyIncome).toLocaleString('en-IN')}`
      : '₹0';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.familyIncome === '' || Number(formData.familyIncome) < 0) {
      setValidationError('Please enter a valid non-negative Annual Family Income (₹).');
      return;
    }
    setValidationError('');
    dispatch(
      checkEligibility({
        category: formData.category,
        familyIncome: Number(formData.familyIncome),
        percentage: formData.percentage === '' ? undefined : Number(formData.percentage),
        educationLevel: formData.educationLevel,
        state: formData.state,
        courseName: formData.courseName,
      })
    ).then(() => {
      setHasEvaluated(true);
    });
  };

  const handleReset = () => {
    setHasEvaluated(false);
    setValidationError('');
    setFormData((prev) => ({ ...prev, familyIncome: '', courseName: '' }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          SC & ST Scholarship Eligibility & Recommendation Finder
        </span>
        <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
          Check Your SC / ST Scholarship Eligibility
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Evaluates your category, manually entered annual family income, course, academic level, and domicile across Central & State schemes.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Caste Category (SC / ST Only) <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-semibold bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="SC">Scheduled Caste (SC)</option>
                <option value="ST">Scheduled Tribe (ST)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Current Academic Level <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.educationLevel}
                onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Class 9">Secondary School (Class 9)</option>
                <option value="Class 10">Secondary School (Class 10)</option>
                <option value="Class 11">Higher Secondary (Class 11)</option>
                <option value="Class 12">Higher Secondary (Class 12)</option>
                <option value="Diploma / Polytechnic">Diploma / Polytechnic / ITI</option>
                <option value="Undergraduate">Undergraduate (B.Tech, B.Sc, B.Com, BA)</option>
                <option value="Postgraduate">Postgraduate (MCA, M.Tech, MBA, M.Sc, MA)</option>
                <option value="M.Phil">M.Phil</option>
                <option value="Ph.D">Ph.D</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Total Annual Family Income (₹) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-500 font-bold">₹</span>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  value={formData.familyIncome}
                  onChange={(e) => handleIncomeChange(e.target.value)}
                  placeholder="e.g. 150000"
                  className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-slate-200 font-mono font-bold text-slate-900 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                />
              </div>
              <p className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center space-x-1">
                <IndianRupee className="w-3 h-3" />
                <span>Formatted Income: {formattedInr} / year</span>
              </p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Previous Exam Marks (%) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                required
                value={formData.percentage}
                onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono font-semibold text-slate-800 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">Course Name</label>
              <input
                type="text"
                value={formData.courseName}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                placeholder="e.g. MCA / B.Tech CSE"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">Domicile State</label>
              <select
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
              >
                <option value="Karnataka">Karnataka</option>
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Jharkhand">Jharkhand</option>
                <option value="Odisha">Odisha</option>
                <option value="Chhattisgarh">Chhattisgarh</option>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Assam">Assam</option>
                <option value="Other State / UT">Other State / UT</option>
              </select>
            </div>
          </div>

          {validationError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center space-x-2 text-rose-800">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center space-x-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Inputs</span>
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md text-xs flex items-center space-x-2"
            >
              <span>{isLoading ? 'Evaluating Criteria...' : 'Find Eligible Scholarships'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {hasEvaluated && eligibilityResult && (
        <div className="space-y-6">
          <div
            className={`p-6 rounded-2xl border flex items-center justify-between flex-wrap gap-4 ${
              eligibilityResult.eligibleCount > 0
                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                : 'bg-rose-50/70 border-rose-300 text-rose-950'
            }`}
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
                    ? `Recommended: ${eligibilityResult.eligibleCount} Eligible Scholarships for ${formData.category}`
                    : 'No Matching Schemes for Entered Criteria'}
                </h3>
                <p className="text-xs opacity-85 mt-0.5">
                  Evaluated {eligibilityResult.totalEvaluated} Central & State schemes for Category {formData.category}, Income {formattedInr}, Level {formData.educationLevel}.
                </p>
              </div>
            </div>

            {eligibilityResult.eligibleCount > 0 && !user && (
              <Link
                to={formData.category === 'SC' ? '/register/sc' : '/register/st'}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm"
              >
                Register as {formData.category} Student
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {eligibilityResult.results?.map((res) => (
              <div
                key={res.schemeId}
                className={`p-6 rounded-2xl border flex flex-col justify-between space-y-4 ${
                  res.isEligible
                    ? 'bg-white border-emerald-300 shadow-sm ring-1 ring-emerald-200'
                    : 'bg-slate-50/90 border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#0b2545] text-amber-300">
                        {res.schemeLevel}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 border border-indigo-200">
                        {res.targetCategories?.join(' / ')}
                      </span>
                    </div>

                    {res.isEligible ? (
                      <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{res.eligibilityStatus}</span>
                      </span>
                    ) : (
                      <span className="bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 shrink-0">
                        <XCircle className="w-3 h-3 text-rose-600" />
                        <span>{res.eligibilityStatus}</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#0b2545]">{res.name}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{res.ministry}</p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs space-y-1">
                    <p className="font-bold text-emerald-700 font-mono">
                      Grant Benefit: ₹{res.annualGrant?.toLocaleString('en-IN')} / yr
                    </p>
                    <p className="text-[11px] text-slate-600">{res.financialBenefits?.description}</p>
                    <p className="text-[11px] text-slate-500 flex items-center space-x-1 pt-1">
                      <Calendar className="w-3 h-3" />
                      <span>
                        Deadline: {new Date(res.applicationDeadline).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                      </span>
                    </p>
                  </div>

                  {res.requiredDocuments?.length > 0 && (
                    <div className="text-[11px] text-slate-600">
                      <p className="font-semibold text-slate-800 flex items-center space-x-1 mb-1">
                        <FileText className="w-3.5 h-3.5 text-amber-600" />
                        <span>Required Documents:</span>
                      </p>
                      <p className="text-[11px] text-slate-500">{res.requiredDocuments.join(', ')}</p>
                    </div>
                  )}

                  {!res.isEligible && res.reasons?.length > 0 && (
                    <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-xl text-[11px] text-rose-800 space-y-1">
                      <p className="font-bold">Eligibility / Applicability Remarks:</p>
                      <ul className="list-disc list-inside space-y-0.5">
                        {res.reasons.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <a
                    href={res.officialPortalUrl || 'https://scholarships.gov.in/'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-semibold text-[#0b2545] hover:underline flex items-center space-x-1"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  {res.isEligible && (
                    <Link
                      to={`/student/apply?schemeId=${res.schemeId}`}
                      className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-3.5 py-1.5 rounded-lg text-[11px]"
                    >
                      Apply Now
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
