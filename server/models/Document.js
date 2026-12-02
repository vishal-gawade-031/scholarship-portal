const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
    },
    documentType: {
      type: String,
      required: true,
      enum: [
        'Aadhaar Card',
        'SC Caste Certificate',
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'Bonafide / Admission Letter',
        'Bank Passbook / Cancelled Cheque',
        'Passport Size Photograph',
        'College ID Card',
        'Domicile Certificate',
        'Fee Receipt',
        'Other Supporting Document',
      ],
    },
    fileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
    },
    mimeType: {
      type: String,
    },
    status: {
      type: String,
      enum: ['Uploaded', 'Pending Verification', 'Verified', 'Rejected'],
      default: 'Uploaded',
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    remarks: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Document', documentSchema);
