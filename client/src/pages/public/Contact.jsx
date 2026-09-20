import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck, Building } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    applicationNumber: '',
    subject: 'Application Verification Query',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Grievance & Student Support Desk
        </span>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
          Contact Portal Administration
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Reach out to the Ministry of Tribal Affairs scholarship wing or submit an online grievance request.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Official Contact Directory */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0b2545] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
            <h3 className="font-heading font-bold text-lg text-amber-400">
              National Scholarship Directorate
            </h3>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Central Ministry Headquarters:</strong>
                  Ministry of Tribal Affairs, Government of India, Shastri Bhawan, Dr. Rajendra Prasad Road, New Delhi – 110001
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Toll-Free Helpline:</strong>
                  1800-11-7777 / 011-23388482
                  <p className="text-[11px] text-slate-400 mt-0.5">Working Days: 09:30 AM – 06:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Official Support Email:</strong>
                  scholarship-tribal@gov.in
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Resolution Turnaround:</strong>
                  Grievances addressed within 7 working days.
                </div>
              </div>
            </div>
          </div>

          {/* Regional Nodal Offices Box */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#0b2545] flex items-center space-x-2">
              <Building className="w-4 h-4 text-amber-600" />
              <span>State Tribal Welfare Directorates</span>
            </h4>
            <div className="space-y-2 text-xs text-slate-600">
              <p>• <strong>Madhya Pradesh:</strong> Tribal Museum Complex, Shyamla Hills, Bhopal</p>
              <p>• <strong>Jharkhand:</strong> Kalyan Bhawan, Morabadi, Ranchi</p>
              <p>• <strong>Odisha:</strong> SC & ST Development Department, Lok Seva Bhawan, Bhubaneswar</p>
              <p>• <strong>Chhattisgarh:</strong> Indravati Bhawan, Nawa Raipur, Atal Nagar</p>
            </div>
          </div>
        </div>

        {/* Right Column: Online Grievance Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-heading font-bold text-lg text-[#0b2545] border-b border-slate-100 pb-3">
              Online Grievance & Inquiry Form
            </h3>

            {submitted ? (
              <div className="p-8 text-center space-y-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-heading font-bold text-base text-emerald-950">
                  Grievance Ticket Registered Successfully!
                </h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Your grievance reference number is <strong>GRV-ST-2026-99214</strong>. A response will be dispatched to your registered email ({formData.email}) within 7 working days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#0b2545] text-white text-xs font-semibold px-4 py-2 rounded-lg mt-2"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Applicant Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Gond"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. applicant@tribal.gov.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Application ID (If applied)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. ST-2026-84920"
                      value={formData.applicationNumber}
                      onChange={(e) => setFormData({ ...formData, applicationNumber: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Subject / Nature of Inquiry <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  >
                    <option value="Application Verification Query">Application Verification Delay</option>
                    <option value="PFMS Payment Disbursement">PFMS Payment Not Credited / UTR Query</option>
                    <option value="Document Correction Support">Correction Required Document Resubmission</option>
                    <option value="Caste Certificate Validation">Caste Certificate Authentication Issue</option>
                    <option value="Other Inquiries">Other Technical Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Detailed Grievance Description <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide specific details, college name, and date of application submission..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 text-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Official Grievance Ticket</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
