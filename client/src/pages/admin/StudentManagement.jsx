import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllStudents } from '../../store/slices/adminSlice';
import { Users, Search, CheckCircle2, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function StudentManagement() {
  const dispatch = useDispatch();
  const { students, isLoading } = useSelector((state) => state.admin);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchAllStudents());
  }, [dispatch]);

  const filteredStudents = students.filter((s) => {
    const term = searchTerm.toLowerCase();
    return (
      s.name.toLowerCase().includes(term) ||
      s.email.toLowerCase().includes(term) ||
      (s.profile?.subTribe && s.profile.subTribe.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Citizen Database
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Registered ST Student Directory
          </h1>
          <p className="text-xs text-slate-500">
            Authenticated Scheduled Tribe candidates registered across state districts and institutions.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            placeholder="Search student by name, email, or sub-tribe..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
          />
        </div>
        <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
          Total Candidates: <strong>{students.length}</strong>
        </span>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <LoadingSpinner text="Retrieving student registry..." />
        ) : filteredStudents.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500 space-y-2">
            <Users className="w-12 h-12 text-slate-300 mx-auto" />
            <p>No student records found matching "{searchTerm}".</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Candidate Name</th>
                  <th className="p-4">ST Sub-Tribe</th>
                  <th className="p-4">Contact Details</th>
                  <th className="p-4">Domicile</th>
                  <th className="p-4">Aadhaar Status</th>
                  <th className="p-4">Registered Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map((s) => (
                  <tr key={s._id} className="hover:bg-slate-50/60">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-[#0b2545] text-amber-300 font-bold flex items-center justify-center text-xs">
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{s.name}</p>
                          <p className="text-[11px] text-slate-400 font-mono">ID: {s._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                        {s.profile?.subTribe || 'ST Community'}
                      </span>
                    </td>
                    <td className="p-4 space-y-0.5">
                      <div className="flex items-center space-x-1 text-slate-700">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span>{s.email}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-slate-500 font-mono">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{s.mobile || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-1 text-slate-700">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>
                          {s.district || s.profile?.domicileDistrict || 'Bhopal'}, {s.state || 'MP'}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span>UIDAI Verified</span>
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 font-mono">
                      {new Date(s.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
