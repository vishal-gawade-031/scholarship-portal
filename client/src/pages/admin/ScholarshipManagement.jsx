import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchScholarships } from '../../store/slices/scholarshipSlice';
import api from '../../services/api';
import { Award, Plus, Edit, Trash2, Calendar, IndianRupee, ShieldCheck, CheckCircle2 } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ScholarshipManagement() {
  const dispatch = useDispatch();
  const { items: scholarships, isLoading } = useSelector((state) => state.scholarships);
  const [showModal, setShowModal] = useState(false);
  const [newScheme, setNewScheme] = useState({
    name: '',
    code: '',
    category: 'Post-Matric',
    schemeLevel: 'Central Government',
    targetCategoryChoice: 'SC/ST',
    officialPortalUrl: 'https://scholarships.gov.in/',
    description: '',
    annualGrant: 45000,
    maxIncomeLimit: 250000,
    minPercentageRequired: 50,
    applicationStartDate: '2026-08-01T09:00',
    applicationDeadline: '2026-11-30T23:59',
  });

  useEffect(() => {
    dispatch(fetchScholarships());
  }, [dispatch]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const targetCategories =
        newScheme.targetCategoryChoice === 'SC/ST'
          ? ['SC', 'ST']
          : [newScheme.targetCategoryChoice];
      await api.post('/scholarships', {
        name: newScheme.name,
        code: newScheme.code,
        category: newScheme.category,
        schemeLevel: newScheme.schemeLevel,
        targetCategories,
        officialPortalUrl: newScheme.officialPortalUrl,
        description: newScheme.description,
        financialBenefits: {
          annualGrant: Number(newScheme.annualGrant),
          tuitionFeeCovered: true,
        },
        eligibilityCriteria: {
          maxIncomeLimit: Number(newScheme.maxIncomeLimit),
          minPercentageRequired: Number(newScheme.minPercentageRequired),
        },
        applicationStartDate: new Date(newScheme.applicationStartDate),
        applicationDeadline: new Date(newScheme.applicationDeadline),
      });
      setShowModal(false);
      dispatch(fetchScholarships());
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create scheme');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Scheme Administration
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Tribal Scholarship Schemes & Guidelines
          </h1>
          <p className="text-xs text-slate-500">
            Configure Centrally Sponsored tribal scholarship programs, grant allowances, and annual deadlines.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Tribal Scheme</span>
        </button>
      </div>

      {/* Schemes Grid */}
      {isLoading ? (
        <LoadingSpinner text="Fetching scholarship schemes..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scholarships.map((scheme) => (
            <div
              key={scheme._id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="bg-[#0b2545] text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {scheme.category}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                    Code: {scheme.code}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-base text-[#0b2545]">{scheme.name}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-3 leading-relaxed">
                    {scheme.description}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Annual Outlay</span>
                    <span className="font-mono font-bold text-emerald-700 text-sm">
                      ₹{scheme.financialBenefits?.annualGrant?.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Income Limit</span>
                    <span className="font-bold text-slate-800">
                      ₹{(scheme.eligibilityCriteria?.maxIncomeLimit / 100000).toFixed(1)} Lakh/yr
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Cut-off Score</span>
                    <span className="font-bold text-slate-800">
                      {scheme.eligibilityCriteria?.minPercentageRequired}% marks
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Opens / Closes (Date & Time)</span>
                    <span className="font-semibold text-emerald-700 block text-[11px]">
                      {scheme.applicationStartDate
                        ? new Date(scheme.applicationStartDate).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
                        : '01 Aug 2026, 9:00 AM'}
                    </span>
                    <span className="font-semibold text-rose-600 block text-[11px]">
                      {new Date(scheme.applicationDeadline).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="inline-flex items-center space-x-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Scheme Active & Open</span>
                </span>
                <span className="text-slate-400 font-mono text-[11px]">AY: 2026-2027</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Scheme Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-4 shadow-xl border border-slate-200 text-xs">
            <h3 className="font-heading font-bold text-lg text-[#0b2545]">
              Add New Scholarship Scheme
            </h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block font-semibold mb-1">Scheme Name</label>
                <input
                  type="text"
                  required
                  value={newScheme.name}
                  onChange={(e) => setNewScheme({ ...newScheme, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Scheme Code</label>
                  <input
                    type="text"
                    required
                    value={newScheme.code}
                    onChange={(e) => setNewScheme({ ...newScheme, code: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={newScheme.category}
                    onChange={(e) => setNewScheme({ ...newScheme, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="SC/ST">SC/ST</option>
                    <option value="Pre-Matric">Pre-Matric</option>
                    <option value="Post-Matric">Post-Matric</option>
                    <option value="Top Class Education">Top Class Education</option>
                    <option value="Fellowship">Fellowship</option>
                    <option value="Overseas Studies">Overseas Studies</option>
                    <option value="PVTG Special">PVTG Special</option>
                    <option value="Vocational & Skill">Vocational & Skill</option>
                    <option value="STEM & Hostel">STEM & Hostel</option>
                    <option value="Merit Incentive">Merit Incentive</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Target Category</label>
                  <select
                    value={newScheme.targetCategoryChoice}
                    onChange={(e) => setNewScheme({ ...newScheme, targetCategoryChoice: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="SC/ST">SC & ST</option>
                    <option value="SC">SC Only</option>
                    <option value="ST">ST Only</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Scheme Level</label>
                  <select
                    value={newScheme.schemeLevel}
                    onChange={(e) => setNewScheme({ ...newScheme, schemeLevel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="Central Government">Central Government</option>
                    <option value="State Government">State Government</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Official Portal URL</label>
                <input
                  type="url"
                  value={newScheme.officialPortalUrl}
                  onChange={(e) => setNewScheme({ ...newScheme, officialPortalUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Start Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={newScheme.applicationStartDate}
                    onChange={(e) => setNewScheme({ ...newScheme, applicationStartDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Deadline Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={newScheme.applicationDeadline}
                    onChange={(e) => setNewScheme({ ...newScheme, applicationDeadline: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Annual Grant (₹)</label>
                <input
                  type="number"
                  required
                  value={newScheme.annualGrant}
                  onChange={(e) => setNewScheme({ ...newScheme, annualGrant: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={newScheme.description}
                  onChange={(e) => setNewScheme({ ...newScheme, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0b2545] text-white font-bold rounded-xl"
                >
                  Save Scheme
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
