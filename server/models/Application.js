const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    applicationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    studentProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudentProfile',
    },
    scholarship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Scholarship',
      required: true,
    },
    institution: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institution',
    },
    academicYear: {
      type: String,
      default: '2026-2027',
    },
    currentStep: {
      type: Number,
      default: 1,
    },
    isDraft: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: [
        'Draft',
        'Submitted',
        'Under Institute Verification',
        'Institute Verified',
        'Under District Verification',
        'District Verified',
        'Correction Required',
        'Approved',
        'Rejected',
        'Payment Processing',
        'Disbursed',
      ],
      default: 'Submitted',
    },
    personalDetails: {
      fullName: String,
      dob: Date,
      gender: String,
      category: { type: String, default: 'ST' },
      subTribe: String,
      casteCertificateNo: String,
      aadhaarLast4: String,
      fatherName: String,
      motherName: String,
    },
    contactDetails: {
      email: String,
      mobile: String,
      addressLine: String,
      district: String,
      state: String,
      pincode: String,
    },
    academicDetails: {
      educationLevel: String,
      institutionName: String,
      institutionCode: String,
      courseName: String,
      currentYearOrSemester: String,
      rollNumber: String,
      previousCourse: String,
      previousPercentage: Number,
      passingYear: Number,
    },
    familyDetails: {
      annualIncome: Number,
      incomeCertificateNo: String,
      rdNumber: String,
      incomeVerificationMethod: String,
      incomeVerified: { type: Boolean, default: false },
      isBPL: Boolean,
      fatherOccupation: String,
      motherOccupation: String,
    },
    bankDetails: {
      accountHolderName: String,
      accountNumber: String,
      ifscCode: String,
      bankName: String,
      branchName: String,
      isAadhaarLinked: Boolean,
    },
    documents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Document',
      },
    ],
    timeline: [
      {
        stage: String,
        title: String,
        description: String,
        actorRole: String,
        actorName: String,
        status: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    officerRemarks: {
      type: String,
    },
    assignedOfficer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    amountApproved: {
      type: Number,
      default: 0,
    },
    disbursementStatus: {
      type: String,
      enum: ['Not Started', 'Pending', 'Processing', 'Disbursed', 'Failed'],
      default: 'Not Started',
    },
    submittedAt: {
      type: Date,
    },
    approvedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
