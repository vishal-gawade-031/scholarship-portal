const mongoose = require('mongoose');

const verificationLogSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
    },
    officer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    officerRole: {
      type: String,
      enum: ['institute_officer', 'district_officer', 'admin', 'super_admin'],
      required: true,
    },
    stage: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      enum: ['Approve', 'Approved', 'Reject', 'Rejected', 'Correction Requested', 'Correction Required', 'Forwarded', 'Remark Added'],
      required: true,
    },
    remarks: {
      type: String,
      required: true,
    },
    deficiencyFields: [String],
    verifiedDocuments: [
      {
        documentId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Document',
        },
        documentType: String,
        status: String,
        remark: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('VerificationLog', verificationLogSchema);
