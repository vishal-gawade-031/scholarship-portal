const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scholarship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Scholarship',
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    pfmsTransactionId: {
      type: String,
      unique: true,
      required: true,
    },
    bankAccountNumber: {
      type: String,
      required: true,
    },
    ifscCode: {
      type: String,
      required: true,
    },
    bankName: {
      type: String,
    },
    disbursementDate: {
      type: Date,
      default: Date.now,
    },
    academicYear: {
      type: String,
      default: '2026-2027',
    },
    status: {
      type: String,
      enum: ['Initiated', 'Processing', 'Success', 'Failed'],
      default: 'Success',
    },
    remarks: {
      type: String,
      default: 'Direct Benefit Transfer (DBT) credited via PFMS',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);
