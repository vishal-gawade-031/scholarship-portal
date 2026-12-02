const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    ministry: {
      type: String,
      default: 'Ministry of Tribal Affairs, Government of India',
    },
    schemeLevel: {
      type: String,
      enum: ['Central Government', 'State Government'],
      default: 'Central Government',
    },
    targetCategories: {
      type: [String],
      enum: ['SC', 'ST'],
      default: ['ST'],
    },
    officialPortalUrl: {
      type: String,
      trim: true,
      default: 'https://scholarships.gov.in/',
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: [
        'SC',
        'ST',
        'SC/ST',
        'Pre-Matric',
        'Post-Matric',
        'Top Class Education',
        'Fellowship',
        'Overseas Studies',
        'PVTG Special',
        'Vocational & Skill',
        'STEM & Hostel',
        'Merit Incentive',
      ],
      required: true,
    },
    educationLevel: [
      {
        type: String,
      },
    ],
    financialBenefits: {
      annualGrant: {
        type: Number,
        required: true,
      },
      tuitionFeeCovered: {
        type: Boolean,
        default: true,
      },
      maintenanceAllowance: {
        type: Number,
        default: 0,
      },
      booksAndStationery: {
        type: Number,
        default: 0,
      },
      description: {
        type: String,
      },
    },
    eligibilityCriteria: {
      targetCommunity: {
        type: String,
        default: 'Scheduled Tribe (ST)',
      },
      maxIncomeLimit: {
        type: Number,
        required: true,
      },
      minPercentageRequired: {
        type: Number,
        default: 50,
      },
      applicableStates: [String],
      conditions: [String],
    },
    requiredDocuments: [
      {
        type: String,
      },
    ],
    applicationStartDate: {
      type: Date,
      default: () => new Date('2026-08-01T09:00:00+05:30'),
    },
    applicationDeadline: {
      type: Date,
      required: true,
    },
    academicYear: {
      type: String,
      default: '2026-2027',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Scholarship', scholarshipSchema);
