const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    aadhaarNumber: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: ['SC', 'ST'],
      required: true,
      default: 'ST',
    },
    subTribe: {
      type: String,
      trim: true,
      default: '',
    },
    casteCertificateNo: {
      type: String,
      trim: true,
    },
    casteCertificateIssueDate: {
      type: Date,
    },
    casteCertificateIssuingAuthority: {
      type: String,
      trim: true,
      default: 'Sub-Divisional Magistrate (SDM)',
    },
    dateOfBirth: {
      type: Date,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
    },
    fatherName: {
      type: String,
      trim: true,
    },
    motherName: {
      type: String,
      trim: true,
    },
    familyAnnualIncome: {
      type: Number,
      default: 0,
    },
    incomeCertificateNo: {
      type: String,
      trim: true,
    },
    rdNumber: {
      type: String,
      trim: true,
    },
    incomeVerificationMethod: {
      type: String,
      enum: ['RD Number', 'Certificate Upload', 'Pending'],
      default: 'Pending',
    },
    incomeVerified: {
      type: Boolean,
      default: false,
    },
    isBPLorEWS: {
      type: Boolean,
      default: false,
    },
    domicileState: {
      type: String,
      trim: true,
      default: 'Madhya Pradesh',
    },
    domicileDistrict: {
      type: String,
      trim: true,
    },
    currentAddress: {
      addressLine: String,
      district: String,
      state: String,
      pincode: String,
    },
    permanentAddress: {
      addressLine: String,
      district: String,
      state: String,
      pincode: String,
    },
    academicDetails: [
      {
        level: String,
        instituteName: String,
        boardUniversity: String,
        passingYear: Number,
        percentage: Number,
        rollNumber: String,
      },
    ],
    currentEnrollment: {
      institution: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Institution',
      },
      institutionName: String,
      courseName: String,
      educationLevel: String,
      department: String,
      currentYearOrSemester: String,
      admissionYear: Number,
      rollNumber: String,
    },
    bankDetails: {
      accountHolderName: String,
      accountNumber: String,
      ifscCode: String,
      bankName: String,
      branchName: String,
      isAadhaarLinked: {
        type: Boolean,
        default: true,
      },
    },
    isProfileComplete: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
