import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllInstitutions } from '../../store/slices/adminSlice';
import api from '../../services/api';
import { Building2, Search, Plus, CheckCircle2, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function InstitutionManagement() {
  const dispatch = useDispatch();
  const { institutions, isLoading } = useSelector((state) => state.admin);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newInst, setNewInst] = useState({
    name: '',
    code: '',
    type: 'Government',
    category: 'Higher Education',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    address: '',
    contactEmail: '',
    contactPhone: '',
    nodalOfficerName: '',
  });

  useEffect(() => {
    dispatch(fetchAllInstitutions());
  }, [dispatch]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/institutions', newInst);
      setShowModal(false);
      dispatch(fetchAllInstitutions());
    } catch (err) {
      alert(err.response?.data?.message || 'Creation failed');
    }
  };

  const filtered = institutions.filter(
    (i) =>
      i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.district.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Institutional Registry
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Registered Colleges & Institutions
          </h1>
          <p className="text-xs text-slate-500">
            AISHE and DISE authenticated institutions recognized for tribal scholarship disbursement.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Institution</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            placeholder="Search by college name or AISHE code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
          />
        </div>
        <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
          Active Campuses: <strong>{institutions.length}</strong>
        </span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <LoadingSpinner text="Fetching institution directory..." />
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500">No institutions found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Institution Name</th>
                  <th className="p-4">AISHE / DISE Code</th>
                  <th className="p-4">Category / Type</th>
                  <th className="p-4">District / State</th>
                  <th className="p-4">Nodal Officer</th>
                  <th className="p-4 text-right">Verification Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((inst) => (
                  <tr key={inst._id} className="hover:bg-slate-50/60">
                    <td className="p-4 font-bold text-slate-900">{inst.name}</td>
                    <td className="p-4 font-mono font-bold text-[#0b2545]">{inst.code}</td>
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded text-[10px] font-semibold">
                        {inst.type}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">
                      {inst.district}, {inst.state}
                    </td>
                    <td className="p-4 text-slate-800 font-medium">
                      {inst.nodalOfficerName || 'Assigned Officer'}
                    </td>
                    <td className="p-4 text-right">
                      <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>AISHE Verified</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal for adding institution */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-4 shadow-xl border border-slate-200 text-xs">
            <h3 className="font-heading font-bold text-lg text-[#0b2545]">
              Register New Academic Institution
            </h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block font-semibold mb-1">Institution Name</label>
                <input
                  type="text"
                  required
                  value={newInst.name}
                  onChange={(e) => setNewInst({ ...newInst, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">AISHE / DISE Code</label>
                  <input
                    type="text"
                    required
                    value={newInst.code}
                    onChange={(e) => setNewInst({ ...newInst, code: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">District</label>
                  <input
                    type="text"
                    required
                    value={newInst.district}
                    onChange={(e) => setNewInst({ ...newInst, district: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Nodal Officer Name</label>
                <input
                  type="text"
                  required
                  value={newInst.nodalOfficerName}
                  onChange={(e) => setNewInst({ ...newInst, nodalOfficerName: e.target.value })}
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
                  Save Institution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
