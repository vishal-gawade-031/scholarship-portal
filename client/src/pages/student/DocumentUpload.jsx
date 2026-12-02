import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Upload,
  FileText,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function DocumentUpload() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [documentType, setDocumentType] = useState('ST Caste Certificate');
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const docTypes = [
    'SC Caste Certificate',
    'ST Caste Certificate',
    'Income Certificate',
    'Previous Marksheet',
    'College ID Card',
    'Bonafide / Admission Letter',
    'Bank Passbook / Cancelled Cheque',
    'Aadhaar Card',
    'Passport Size Photograph',
    'Fee Receipt',
    'Other Supporting Document',
  ];

  const handleViewDocument = async (docId) => {
    try {
      const res = await api.get(`/documents/${docId}/file`, { responseType: 'blob' });
      const blobUrl = URL.createObjectURL(res.data);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Unable to open document securely.');
    }
  };

  const fetchDocs = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/documents/my');
      setDocuments(res.data.documents || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setErrorMessage('Please select a certificate file (PDF, JPG, PNG) to upload.');
      return;
    }

    setIsUploading(true);
    setErrorMessage('');
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('document', file);
      formData.append('documentType', documentType);

      const res = await api.post('/documents/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setMessage(res.data.message || 'Certificate uploaded successfully!');
      setFile(null);
      fetchDocs();
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Upload failed.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this uploaded document?')) return;
    try {
      await api.delete(`/documents/${id}`);
      fetchDocs();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Document Repository
        </span>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
          Student Document Management
        </h1>
        <p className="text-xs text-slate-500">
          Upload and track official certificates required for institutional scrutiny and scholarship disbursement.
        </p>
      </div>

      {/* Upload Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <h3 className="font-heading font-bold text-base text-[#0b2545] flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Upload className="w-5 h-5 text-amber-600" />
          <span>Upload New Certificate or Document</span>
        </h3>

        {message && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-medium flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-3.5 bg-rose-50 border border-rose-300 text-rose-900 rounded-xl text-xs font-medium flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleUpload} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Select Document Type <span className="text-rose-500">*</span>
            </label>
            <select
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none bg-white font-medium"
            >
              {docTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Choose File (PDF, JPG, PNG - Max 5MB) <span className="text-rose-500">*</span>
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-700 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-800 hover:file:bg-slate-200"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={isUploading}
              className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-2.5 rounded-xl transition-all shadow-md text-xs flex items-center justify-center space-x-2"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading...' : 'Upload Certificate'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Uploaded Documents List */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
        <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3">
          Uploaded Documents & Verification Status
        </h3>

        {isLoading ? (
          <LoadingSpinner text="Loading uploaded documents..." />
        ) : documents.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500 space-y-2">
            <FileText className="w-10 h-10 text-slate-300 mx-auto" />
            <p>No certificates uploaded yet. Please upload required documents using the form above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Document Type</th>
                  <th className="p-3">File Name</th>
                  <th className="p-3">Uploaded Date</th>
                  <th className="p-3">Verification Status</th>
                  <th className="p-3">Officer Remarks</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {documents.map((doc) => (
                  <tr key={doc._id} className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900 flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span>{doc.documentType}</span>
                    </td>
                    <td className="p-3 font-mono text-slate-600 truncate max-w-[150px]">
                      {doc.fileName}
                    </td>
                    <td className="p-3 text-slate-500">
                      {new Date(doc.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="p-3">
                      <StatusBadge status={doc.status} />
                    </td>
                    <td className="p-3 text-slate-500 italic">
                      {doc.remarks || 'Pending review by officer'}
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => handleViewDocument(doc._id)}
                        className="inline-flex p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="View File"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(doc._id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                        title="Delete Document"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
