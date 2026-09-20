import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllOfficers } from '../../store/slices/adminSlice';
import api from '../../services/api';
import { Users, UserPlus, ShieldCheck, Mail, Phone, Building, CheckCircle2 } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function OfficerManagement() {
  const dispatch = useDispatch();
  const { officers, isLoading } = useSelector((state) => state.admin);
  const [showModal, setShowModal] = useState(false);
  const [newOfficer, setNewOfficer] = useState({
    name: '',
    email: '',
    password: 'Password@123',
    role: 'institute_officer',
    mobile: '',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
  });

  useEffect(() => {
    dispatch(fetchAllOfficers());
  }, [dispatch]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/officers', newOfficer);
      setShowModal(false);
      dispatch(fetchAllOfficers());
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create officer account');
    }
  };

  const getRoleBadge = (role) => {
    if (role === 'institute_officer') {
      return <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded text-[10px]">College Nodal Officer</span>;
    }
    if (role === 'district_officer') {
      return <span className="bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded text-[10px]">District Welfare Officer</span>;
    }
    return <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded text-[10px]">Administrator</span>;
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Role Access Control
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Verification Officer Governance
          </h1>
          <p className="text-xs text-slate-500">
            Manage institutional nodal officers, district welfare officers, and credentials.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm"
        >
          <UserPlus className="w-4 h-4" />
          <span>Provision New Officer</span>
        </button>
      </div>

      {/* Officers Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <LoadingSpinner text="Retrieving officer directory..." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Officer Name</th>
                  <th className="p-4">Jurisdiction Role</th>
                  <th className="p-4">Official Email</th>
                  <th className="p-4">Mobile Number</th>
                  <th className="p-4">Assigned Location</th>
                  <th className="p-4 text-right">Account Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {officers.map((officer) => (
                  <tr key={officer._id} className="hover:bg-slate-50/60">
                    <td className="p-4 font-bold text-slate-900">{officer.name}</td>
                    <td className="p-4">{getRoleBadge(officer.role)}</td>
                    <td className="p-4 font-mono text-slate-700">{officer.email}</td>
                    <td className="p-4 font-mono text-slate-600">{officer.mobile || '9845012345'}</td>
                    <td className="p-4 text-slate-600">
                      {officer.institution?.name || `${officer.district || 'Bhopal'}, ${officer.state || 'MP'}`}
                    </td>
                    <td className="p-4 text-right">
                      <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Active</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Provision Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-4 shadow-xl border border-slate-200 text-xs">
            <h3 className="font-heading font-bold text-lg text-[#0b2545]">
              Provision New Officer Account
            </h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block font-semibold mb-1">Officer Full Name</label>
                <input
                  type="text"
                  required
                  value={newOfficer.name}
                  onChange={(e) => setNewOfficer({ ...newOfficer, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Official Email</label>
                  <input
                    type="email"
                    required
                    value={newOfficer.email}
                    onChange={(e) => setNewOfficer({ ...newOfficer, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Jurisdiction Role</label>
                  <select
                    value={newOfficer.role}
                    onChange={(e) => setNewOfficer({ ...newOfficer, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="institute_officer">College Nodal Officer</option>
                    <option value="district_officer">District Welfare Officer</option>
                    <option value="admin">Scholarship Administrator</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Mobile</label>
                  <input
                    type="tel"
                    required
                    value={newOfficer.mobile}
                    onChange={(e) => setNewOfficer({ ...newOfficer, mobile: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">District</label>
                  <input
                    type="text"
                    required
                    value={newOfficer.district}
                    onChange={(e) => setNewOfficer({ ...newOfficer, district: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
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
                  Provision Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
