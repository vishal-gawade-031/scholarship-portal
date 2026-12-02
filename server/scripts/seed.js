const mongoose = require('mongoose');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const Institution = require('../models/Institution');
const Scholarship = require('../models/Scholarship');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const Payment = require('../models/Payment');
const VerificationLog = require('../models/VerificationLog');

const seedData = async () => {
  console.log('[Seed] Starting database population...');

  // 1. Clear existing collections
  await User.deleteMany({});
  await StudentProfile.deleteMany({});
  await Institution.deleteMany({});
  await Scholarship.deleteMany({});
  await Application.deleteMany({});
  await Notification.deleteMany({});
  await Payment.deleteMany({});
  await VerificationLog.deleteMany({});

  console.log('[Seed] Cleared collections.');

  // 2. Create Institutions
  const institutions = await Institution.insertMany([
    {
      name: 'Maulana Azad National Institute of Technology (MANIT)',
      code: 'AISHE-U-0284',
      type: 'Government',
      category: 'Higher Education',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      address: 'Link Road Number 3, Near Kali Mata Mandir, Bhopal',
      contactEmail: 'nodal.scholarship@manit.ac.in',
      contactPhone: '0755-4051000',
      nodalOfficerName: 'Dr. Ramesh Sharma',
      isVerified: true,
      isActive: true,
    },
    {
      name: 'Indira Gandhi National Tribal University (IGNTU)',
      code: 'AISHE-U-0271',
      type: 'Autonomous',
      category: 'Research Institute',
      state: 'Madhya Pradesh',
      district: 'Anuppur',
      address: 'Village Lalpur, Amarkantak, Anuppur',
      contactEmail: 'scholarship@igntu.ac.in',
      contactPhone: '07629-269701',
      nodalOfficerName: 'Prof. Alok Markam',
      isVerified: true,
      isActive: true,
    },
    {
      name: 'Government Autonomous Tribal Degree College',
      code: 'AISHE-C-33821',
      type: 'Government',
      category: 'Higher Education',
      state: 'Madhya Pradesh',
      district: 'Mandla',
      address: 'Civil Lines, Mandla',
      contactEmail: 'principal.mandla@mp.gov.in',
      contactPhone: '07642-251022',
      nodalOfficerName: 'Dr. Sunita Dhurve',
      isVerified: true,
      isActive: true,
    },
    {
      name: 'Eklavya Model Residential School (EMRS)',
      code: 'DISE-23240100101',
      type: 'Tribal Residential School / EMRS',
      category: 'Secondary / Senior Secondary',
      state: 'Madhya Pradesh',
      district: 'Jhabua',
      address: 'Near Tribal Museum, Jhabua',
      contactEmail: 'emrs.jhabua@tribal.gov.in',
      contactPhone: '07392-244012',
      nodalOfficerName: 'Shri Vikram Bhabhor',
      isVerified: true,
      isActive: true,
    },
  ]);

  console.log(`[Seed] Seeded ${institutions.length} institutions.`);

  // 3. Create Scholarship Schemes
  const scholarships = await Scholarship.insertMany([
    {
      name: 'Pre-Matric Scholarship for ST Students',
      code: 'PRE_MATRIC_ST',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      category: 'Pre-Matric',
      educationLevel: ['Class 9', 'Class 10'],
      description:
        'Centrally Sponsored Scheme to support parents of ST children for education of their wards studying in classes IX and X, to minimise drop-out rates especially in transition from elementary to secondary stage.',
      financialBenefits: {
        annualGrant: 4500,
        tuitionFeeCovered: true,
        maintenanceAllowance: 3500,
        booksAndStationery: 1000,
        description: 'Covers day scholars allowance (₹3,500/yr) and hostellers allowance (₹7,000/yr) plus book grants.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 250000,
        minPercentageRequired: 45,
        applicableStates: ['All India'],
        conditions: [
          'Must belong to Scheduled Tribe',
          'Studying in Class IX or X in a recognized Government / Aided school',
          'Annual family income does not exceed ₹2.50 Lakh per annum',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-01T09:00:00+05:30'),
      applicationDeadline: new Date('2026-11-30T17:30:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'Post-Matric Scholarship for ST Students',
      code: 'POST_MATRIC_ST',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      category: 'Post-Matric',
      educationLevel: ['Class 11', 'Class 12', 'Diploma / Polytechnic', 'Undergraduate', 'Postgraduate'],
      description:
        'Comprehensive financial assistance to Scheduled Tribe students studying at post-matriculation or post-secondary stages to enable them to complete their higher education.',
      financialBenefits: {
        annualGrant: 54000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 14400,
        booksAndStationery: 4000,
        description: 'Full mandatory non-refundable fees reimbursed + monthly maintenance allowance credited through DBT.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 250000,
        minPercentageRequired: 50,
        applicableStates: ['All India'],
        conditions: [
          'Must be a bonafide Scheduled Tribe student',
          'Admitted to an accredited post-matriculation degree/diploma program',
          'Family income from all sources must not exceed ₹2.50 Lakhs per annum',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'Bonafide / Admission Letter',
        'Bank Passbook / Cancelled Cheque',
        'Passport Size Photograph',
      ],
      applicationStartDate: new Date('2026-08-05T10:00:00+05:30'),
      applicationDeadline: new Date('2026-12-15T23:59:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'National Fellowship for ST Students (NFST)',
      code: 'NFST',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      category: 'Fellowship',
      educationLevel: ['M.Phil', 'Ph.D', 'Post-Doctoral'],
      description:
        'Prestigious national research fellowship awarded to meritorious ST scholars pursuing regular, full-time M.Phil. and Ph.D. degrees in Science, Humanities, Social Sciences and Engineering & Technology.',
      financialBenefits: {
        annualGrant: 456000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 38000,
        booksAndStationery: 25000,
        description: 'JRF @ ₹37,000/month for first 2 years, SRF @ ₹42,000/month for next 3 years + HRA & contingency.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 600000,
        minPercentageRequired: 55,
        applicableStates: ['All India'],
        conditions: [
          'Must have qualified UGC-NET / CSIR-NET or secured admission to full-time Ph.D./M.Phil.',
          'Postgraduate degree with minimum 55% aggregate marks',
          'Age relaxation as per Government of India ST norms',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Postgraduate Degree & Marksheet',
        'Ph.D. Registration / Admission Letter',
        'Synopsis / Research Proposal',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-10T10:00:00+05:30'),
      applicationDeadline: new Date('2026-10-31T18:00:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'Top Class Education Scholarship for ST Students',
      code: 'TOP_CLASS_ST',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      category: 'Top Class Education',
      educationLevel: ['Undergraduate', 'Postgraduate'],
      description:
        'Financial support to ST students who secure admission to notified premier institutes of excellence (IITs, IIMs, NITs, AIIMS, NLUs, NIDs, etc.).',
      financialBenefits: {
        annualGrant: 220000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 36000,
        booksAndStationery: 5000,
        description: 'Full tuition fee reimbursement + ₹3,000/mo living allowance + ₹45,000 one-time computer grant.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 600000,
        minPercentageRequired: 60,
        applicableStates: ['All India'],
        conditions: [
          'Enrolled in one of the 250+ notified Institutes of National Eminence',
          'Family income ceiling of ₹6.00 Lakhs per annum',
          'Selected through competitive national entrance exams (JEE, CAT, NEET, CLAT)',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Income Certificate',
        'Admission Offer Letter & Rank Card',
        'Fee Structure Breakdown',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-15T09:30:00+05:30'),
      applicationDeadline: new Date('2026-11-15T17:00:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'National Overseas Scholarship for ST Students (NOS)',
      code: 'NOS',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      category: 'Overseas Studies',
      educationLevel: ['Postgraduate', 'Ph.D'],
      description:
        'Financial assistance to selected ST students for pursuing higher studies abroad (Masters level courses and Ph.D.) in top-ranked international universities.',
      financialBenefits: {
        annualGrant: 1850000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 1200000,
        booksAndStationery: 100000,
        description: 'Full overseas tuition fees + US $15,400 annual living allowance + return economy airfare and health insurance.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 800000,
        minPercentageRequired: 60,
        applicableStates: ['All India'],
        conditions: [
          'Must hold unconditional offer letter from QS top 500 ranked foreign university',
          'Family income from all sources must not exceed ₹8.00 Lakh per annum',
          'Age below 35 years as on the first day of application year',
        ],
      },
      requiredDocuments: [
        'Valid Passport',
        'ST Caste Certificate',
        'Income Certificate',
        'Foreign University Unconditional Offer Letter',
        'GRE / GMAT / IELTS / TOEFL Scorecard',
        'Previous Degree Transcripts',
      ],
      applicationStartDate: new Date('2026-07-20T10:00:00+05:30'),
      applicationDeadline: new Date('2026-10-15T17:30:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'PVTG Special Educational Empowerment Grant',
      code: 'PVTG_SPECIAL_ST',
      ministry: 'Ministry of Tribal Affairs (PM-JANMAN), Government of India',
      category: 'PVTG Special',
      educationLevel: ['Class 9', 'Class 10', 'Class 11', 'Class 12', 'Diploma / Polytechnic', 'Undergraduate', 'Postgraduate'],
      description:
        'Dedicated financial assistance for students belonging to Particularly Vulnerable Tribal Groups (PVTGs) such as Baiga, Sahariya, and Bharia to ensure zero drop-outs across school and university education.',
      financialBenefits: {
        annualGrant: 35000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 18000,
        booksAndStationery: 5000,
        description: 'Covers full academic fees, residential hostel stipend, and book/digital device allowance.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 400000,
        minPercentageRequired: 40,
        applicableStates: ['All India'],
        conditions: [
          'Applicant must belong to a notified ST / PVTG community',
          'Relaxed 40% qualifying score threshold to promote higher retention',
          'Verified family income up to ₹4.00 Lakhs per annum',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Income Certificate',
        'Bonafide / Admission Letter',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-01T09:00:00+05:30'),
      applicationDeadline: new Date('2026-12-20T18:00:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'EMRS Merit & Board Excellence Scholarship for ST Students',
      code: 'EMRS_MERIT_ST',
      ministry: 'National Education Society for Tribal Students (NESTS)',
      category: 'Merit Incentive',
      educationLevel: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
      description:
        'Merit incentive grant supporting high-achieving ST students enrolled in Eklavya Model Residential Schools and recognized tribal secondary institutions.',
      financialBenefits: {
        annualGrant: 18000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 12000,
        booksAndStationery: 6000,
        description: 'Annual merit stipend plus coaching and laboratory reference material allowance.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 300000,
        minPercentageRequired: 60,
        applicableStates: ['All India'],
        conditions: [
          'Must belong to Scheduled Tribe (ST) category',
          'Minimum 60% marks in previous board or annual school examination',
          'Annual family income below ₹3.00 Lakhs',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-12T10:00:00+05:30'),
      applicationDeadline: new Date('2026-11-25T17:00:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'ST Girl Students STEM & Hostel Incentive Scheme',
      code: 'ST_GIRLS_STEM',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      category: 'STEM & Hostel',
      educationLevel: ['Diploma / Polytechnic', 'Undergraduate', 'Postgraduate'],
      description:
        'Targeted scholarship and hostel subsidy encouraging Scheduled Tribe women scholars to pursue Science, Technology, Engineering, Medicine, and Management programs.',
      financialBenefits: {
        annualGrant: 42000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 24000,
        booksAndStationery: 6000,
        description: 'Monthly hostel & mess support (₹2,000/mo) + technical book/software allowance.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 350000,
        minPercentageRequired: 50,
        applicableStates: ['All India'],
        conditions: [
          'Exclusively for Scheduled Tribe (ST) female candidates or STEM hostellers',
          'Enrolled in recognized Polytechnic, UG, or PG STEM degree',
          'Annual family income ceiling of ₹3.50 Lakhs',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'Bonafide / Admission Letter',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-18T09:00:00+05:30'),
      applicationDeadline: new Date('2026-12-10T18:30:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'Tribal Youth Vocational & Technical Skill Scholarship',
      code: 'ST_VOCATIONAL_SKILL',
      ministry: 'Ministry of Tribal Affairs & NSDC',
      category: 'Vocational & Skill',
      educationLevel: ['Class 11', 'Class 12', 'Diploma / Polytechnic'],
      description:
        'Supports Scheduled Tribe youth enrolled in ITI, Polytechnic, and NSQF-aligned technical diploma courses to build employable industry skills.',
      financialBenefits: {
        annualGrant: 28000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 15000,
        booksAndStationery: 5000,
        description: 'Tool-kit grant + tuition support + monthly stipend during practical training.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 300000,
        minPercentageRequired: 45,
        applicableStates: ['All India'],
        conditions: [
          'Must hold valid ST Caste Certificate',
          'Admitted to recognized ITI, Polytechnic, or Technical Vocational institute',
          'Annual family income up to ₹3.00 Lakhs',
        ],
      },
      requiredDocuments: [
        'Aadhaar Card',
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'Bonafide / Admission Letter',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-25T10:00:00+05:30'),
      applicationDeadline: new Date('2026-12-30T23:59:00+05:30'),
      academicYear: '2026-2027',
      schemeLevel: 'Central Government',
      targetCategories: ['ST'],
      officialPortalUrl: 'https://scholarships.gov.in/',
      isActive: true,
    },
    {
      name: 'National Scholarship for SC Students',
      code: 'NATIONAL_SC_TOP_CLASS',
      ministry: 'Ministry of Social Justice and Empowerment, Government of India',
      schemeLevel: 'Central Government',
      targetCategories: ['SC'],
      officialPortalUrl: 'https://scholarships.gov.in/',
      category: 'SC',
      educationLevel: ['Undergraduate', 'Postgraduate'],
      description:
        'Central Sector Scholarship Scheme of Top Class Education for Scheduled Caste (SC) students admitted to full-time UG/PG courses in notified premier institutions (IITs, IIMs, NITs, AIIMS, Central Universities, etc.).',
      financialBenefits: {
        annualGrant: 200000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 86000,
        booksAndStationery: 0,
        description:
          'Full tuition fee in Government institutes (capped at ₹2,00,000/yr in private notified institutes) + ₹86,000 academic allowance in 1st year (₹41,000/yr in subsequent years).',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Caste (SC)',
        maxIncomeLimit: 800000,
        minPercentageRequired: 50,
        applicableStates: ['All India'],
        conditions: [
          'Must belong to Scheduled Caste (SC) category with valid Caste Certificate',
          'Annual family income from all sources must not exceed ₹8.00 Lakh per annum',
          'Admitted as a fresh full-time student in a notified premier institution (max 2 siblings per family)',
        ],
      },
      requiredDocuments: [
        'SC Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'Bonafide / Admission Letter',
        'Bank Passbook / Cancelled Cheque',
        'Passport Size Photograph',
      ],
      applicationStartDate: new Date('2026-08-01T10:00:00+05:30'),
      applicationDeadline: new Date('2026-12-20T23:59:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'National Scholarship for ST Students',
      code: 'NATIONAL_ST_SCHOLARSHIP',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      schemeLevel: 'Central Government',
      targetCategories: ['ST'],
      officialPortalUrl: 'https://tribal.nic.in/',
      category: 'ST',
      educationLevel: ['Undergraduate', 'Postgraduate'],
      description:
        'Central Sector National Scholarship component under MoTA supporting meritorious ST students pursuing professional degree and postgraduate courses in notified Top Class institutions across India.',
      financialBenefits: {
        annualGrant: 250000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 26400,
        booksAndStationery: 5000,
        description:
          '100% tuition fee in Govt institutions (capped at ₹2,50,000/yr in private institutions) + ₹2,200/month stipend + ₹3,000–₹5,000/yr books + ₹45,000 one-time computer grant.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 600000,
        minPercentageRequired: 55,
        applicableStates: ['All India'],
        conditions: [
          'Applicant must belong to a notified Scheduled Tribe (ST) community',
          'Annual gross family income from all sources must not exceed ₹6.00 Lakh per annum',
          'Enrolled full-time in a notified institution for Engineering, Medicine, Management, Law, or Professional PG/UG',
        ],
      },
      requiredDocuments: [
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'College ID Card',
        'Bonafide / Admission Letter',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-05T09:00:00+05:30'),
      applicationDeadline: new Date('2026-12-22T18:00:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'Post-Matric Scholarship for SC/ST Students',
      code: 'POST_MATRIC_SC_ST_JOINT',
      ministry: 'Ministry of Social Justice & Empowerment / Ministry of Tribal Affairs (NSP & State Portals)',
      schemeLevel: 'State Government',
      targetCategories: ['SC', 'ST'],
      officialPortalUrl: 'https://scholarships.gov.in/',
      category: 'SC/ST',
      educationLevel: ['Class 11', 'Class 12', 'Diploma / Polytechnic', 'Undergraduate', 'Postgraduate', 'Ph.D'],
      description:
        'Centrally Sponsored & State-administered Post-Matric Scholarship providing compulsory non-refundable fee reimbursement and monthly maintenance allowance to eligible SC and ST students pursuing higher education after Class 10.',
      financialBenefits: {
        annualGrant: 54000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 13500,
        booksAndStationery: 3000,
        description:
          'Reimbursement of compulsory non-refundable tuition/examination fees fixed by fee committees + monthly hosteller/day-scholar maintenance allowance via DBT.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Caste (SC) / Scheduled Tribe (ST)',
        maxIncomeLimit: 250000,
        minPercentageRequired: 45,
        applicableStates: ['All India'],
        conditions: [
          'Must belong to Scheduled Caste (SC) or Scheduled Tribe (ST) category',
          'Total annual parental/guardian income must not exceed ₹2,50,000 per annum',
          'Passed Class 10 and pursuing recognized post-matriculation course (Class 11 to Ph.D.)',
        ],
      },
      requiredDocuments: [
        'SC Caste Certificate',
        'ST Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'College ID Card',
        'Bank Passbook / Cancelled Cheque',
      ],
      applicationStartDate: new Date('2026-08-10T09:30:00+05:30'),
      applicationDeadline: new Date('2026-12-28T23:59:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'Post-Matric Scholarship for SC Students (PMS-SC)',
      code: 'POST_MATRIC_SC',
      ministry: 'Ministry of Social Justice and Empowerment, Government of India',
      schemeLevel: 'Central Government',
      targetCategories: ['SC'],
      officialPortalUrl: 'https://socialjustice.gov.in/',
      category: 'Post-Matric',
      educationLevel: ['Class 11', 'Class 12', 'Diploma / Polytechnic', 'Undergraduate', 'Postgraduate', 'Ph.D'],
      description:
        'Flagship Central Government scheme (60:40 Central-State funding via DBT) enabling Scheduled Caste students from Class 11 through Ph.D. to complete post-matriculation and professional education.',
      financialBenefits: {
        annualGrant: 54000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 14400,
        booksAndStationery: 4000,
        description:
          'Full compulsory non-refundable fees reimbursed + group-wise academic allowance for Hostellers and Day Scholars credited directly to Aadhaar-seeded bank account.',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Caste (SC)',
        maxIncomeLimit: 250000,
        minPercentageRequired: 45,
        applicableStates: ['All India'],
        conditions: [
          'Must hold valid Scheduled Caste (SC) Certificate issued by competent authority',
          'Annual family income must not exceed ₹2,50,000 from all sources',
          'Pursuing recognized post-matriculation course in India',
        ],
      },
      requiredDocuments: [
        'SC Caste Certificate',
        'Income Certificate',
        'Previous Marksheet',
        'College ID Card',
        'Passport Size Photograph',
      ],
      applicationStartDate: new Date('2026-08-01T09:00:00+05:30'),
      applicationDeadline: new Date('2026-12-25T23:59:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
    {
      name: 'National Fellowship and Scholarship for Higher Education of ST Students',
      code: 'NFSHEST_ST',
      ministry: 'Ministry of Tribal Affairs, Government of India',
      schemeLevel: 'Central Government',
      targetCategories: ['ST'],
      officialPortalUrl: 'https://tribal.nic.in/',
      category: 'Fellowship',
      educationLevel: ['M.Phil', 'Ph.D'],
      description:
        'Central Sector Scheme of MoTA (Part-A National Fellowship, 750 fresh slots/year) providing monthly research fellowships, HRA, and contingency grants to ST scholars pursuing regular full-time M.Phil. and Ph.D. degrees.',
      financialBenefits: {
        annualGrant: 336000,
        tuitionFeeCovered: true,
        maintenanceAllowance: 336000,
        booksAndStationery: 25000,
        description:
          'Fellowship stipend of ₹25,000/month (M.Phil) and ₹28,000/month (Ph.D) + ₹10,000–₹25,000/yr contingency + HRA as per UGC/GoI norms (no income ceiling for M.Phil/Ph.D Fellowship).',
      },
      eligibilityCriteria: {
        targetCommunity: 'Scheduled Tribe (ST)',
        maxIncomeLimit: 0,
        minPercentageRequired: 55,
        applicableStates: ['All India'],
        conditions: [
          'Must belong to Scheduled Tribe (ST) category',
          'No family income ceiling for the M.Phil/Ph.D National Fellowship component',
          'Admitted to regular full-time M.Phil. or Ph.D. in a recognized UGC/Central/State university',
        ],
      },
      requiredDocuments: [
        'ST Caste Certificate',
        'Previous Marksheet',
        'College ID Card',
        'Passport Size Photograph',
        'Ph.D. / M.Phil. Admission Letter',
      ],
      applicationStartDate: new Date('2026-08-15T10:00:00+05:30'),
      applicationDeadline: new Date('2026-12-18T17:30:00+05:30'),
      academicYear: '2026-2027',
      isActive: true,
    },
  ]);

  console.log(`[Seed] Seeded ${scholarships.length} tribal scholarship schemes.`);

  // 4. Create Users for all 5 roles
  const defaultPassword = 'Password@123';

  // Super Admin
  const superAdmin = await User.create({
    name: 'Shri A. K. Munda (IAS)',
    email: 'superadmin@tribal.gov.in',
    password: defaultPassword,
    role: 'super_admin',
    mobile: '9876543210',
    district: 'New Delhi',
    state: 'Delhi',
  });

  // Scholarship Admin
  const admin = await User.create({
    name: 'Rajesh Kumar Maravi',
    email: 'admin@tribal.gov.in',
    password: defaultPassword,
    role: 'admin',
    mobile: '9823456781',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
  });

  // District Verification Officer
  const districtOfficer = await User.create({
    name: 'Pooja Verma (DWO)',
    email: 'district@tribal.gov.in',
    password: defaultPassword,
    role: 'district_officer',
    mobile: '9845123456',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
  });

  // Institute Nodal Officer (attached to MANIT Bhopal)
  const instituteOfficer = await User.create({
    name: 'Dr. Ramesh Sharma',
    email: 'institute@college.edu.in',
    password: defaultPassword,
    role: 'institute_officer',
    mobile: '9425012345',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    institution: institutions[0]._id,
  });

  // Student 1: Rahul Gond (Applicant)
  const student1 = await User.create({
    name: 'Rahul Gond',
    email: 'student@tribal.gov.in',
    password: defaultPassword,
    role: 'student',
    mobile: '9754128930',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    institution: institutions[0]._id,
  });

  const studentProfile1 = await StudentProfile.create({
    user: student1._id,
    aadhaarNumber: 'XXXX-XXXX-9842',
    category: 'ST',
    subTribe: 'Gond',
    casteCertificateNo: 'MP/ST/2023/88921',
    casteCertificateIssueDate: new Date('2023-04-12'),
    casteCertificateIssuingAuthority: 'Sub-Divisional Magistrate (SDM), Bhopal',
    dateOfBirth: new Date('2003-08-15'),
    gender: 'Male',
    fatherName: 'Mangal Gond',
    motherName: 'Sunita Gond',
    familyAnnualIncome: 120000,
    incomeCertificateNo: 'INC/MP/2025/11029',
    rdNumber: 'RD-MP-2026-11029',
    incomeVerificationMethod: 'RD Number',
    incomeVerified: true,
    isBPLorEWS: true,
    domicileState: 'Madhya Pradesh',
    domicileDistrict: 'Bhopal',
    currentAddress: {
      addressLine: 'Tribal Boys Hostel, MANIT Campus, Near Gate 2',
      district: 'Bhopal',
      state: 'Madhya Pradesh',
      pincode: '462003',
    },
    permanentAddress: {
      addressLine: 'Village Pipariya, Tehsil Samnapur',
      district: 'Dindori',
      state: 'Madhya Pradesh',
      pincode: '481880',
    },
    academicDetails: [
      {
        level: '10th Secondary',
        instituteName: 'Govt Higher Secondary Tribal School Dindori',
        boardUniversity: 'MP Board',
        passingYear: 2020,
        percentage: 84.5,
        rollNumber: '2020MP100921',
      },
      {
        level: '12th Higher Secondary',
        instituteName: 'Govt Model Higher Secondary School Bhopal',
        boardUniversity: 'MP Board',
        passingYear: 2022,
        percentage: 82.0,
        rollNumber: '2022MP120455',
      },
    ],
    currentEnrollment: {
      institution: institutions[0]._id,
      institutionName: institutions[0].name,
      courseName: 'Bachelor of Technology (Computer Science)',
      educationLevel: 'Undergraduate',
      department: 'Computer Science and Engineering',
      currentYearOrSemester: 'Year 3 (Semester 5)',
      admissionYear: 2023,
      rollNumber: '231110048',
    },
    bankDetails: {
      accountHolderName: 'Rahul Gond',
      accountNumber: '38920192831',
      ifscCode: 'SBIN0001608',
      bankName: 'State Bank of India',
      branchName: 'MANIT Campus Branch Bhopal',
      isAadhaarLinked: true,
    },
    isProfileComplete: true,
  });

  student1.profile = studentProfile1._id;
  await student1.save();

  // Student 2: Sneha Bhil
  const student2 = await User.create({
    name: 'Sneha Bhil',
    email: 'sneha@tribal.gov.in',
    password: defaultPassword,
    role: 'student',
    mobile: '9123456789',
    district: 'Jhabua',
    state: 'Madhya Pradesh',
    institution: institutions[1]._id,
  });

  const studentProfile2 = await StudentProfile.create({
    user: student2._id,
    aadhaarNumber: 'XXXX-XXXX-6712',
    category: 'ST',
    subTribe: 'Bhil',
    casteCertificateNo: 'MP/ST/2022/45102',
    dateOfBirth: new Date('2002-03-22'),
    gender: 'Female',
    fatherName: 'Kishan Bhil',
    motherName: 'Kamla Bhil',
    familyAnnualIncome: 95000,
    domicileState: 'Madhya Pradesh',
    domicileDistrict: 'Jhabua',
    isProfileComplete: true,
    bankDetails: {
      accountHolderName: 'Sneha Bhil',
      accountNumber: '40192839210',
      ifscCode: 'UBIN0532190',
      bankName: 'Union Bank of India',
      branchName: 'Jhabua Main Branch',
      isAadhaarLinked: true,
    },
  });

  student2.profile = studentProfile2._id;
  await student2.save();

  // Student 4 (Demo SC Student): Priya Kamble
  const scStudent = await User.create({
    name: 'Priya Kamble',
    email: 'scstudent@socialjustice.gov.in',
    password: defaultPassword,
    role: 'student',
    category: 'SC',
    mobile: '9880112233',
    district: 'Belagavi',
    state: 'Karnataka',
    institution: institutions[0]._id,
  });

  const scProfile = await StudentProfile.create({
    user: scStudent._id,
    aadhaarNumber: 'XXXX-XXXX-4410',
    category: 'SC',
    subTribe: 'Scheduled Caste (SC)',
    casteCertificateNo: 'KA/SC/2025/77120',
    dateOfBirth: new Date('2003-05-14'),
    gender: 'Female',
    familyAnnualIncome: 180000,
    domicileState: 'Karnataka',
    domicileDistrict: 'Belagavi',
    academicDetails: [
      {
        level: 'Undergraduate',
        instituteName: 'Visvesvaraya Technological University (VTU) Belagavi',
        boardUniversity: 'VTU',
        passingYear: 2025,
        percentage: 79.5,
        rollNumber: '2JI25MC001',
      },
    ],
    currentEnrollment: {
      institution: institutions[0]._id,
      institutionName: 'Jain College of Engineering, Belagavi',
      courseName: 'Master of Computer Applications (MCA)',
      educationLevel: 'Postgraduate',
      currentYearOrSemester: '3rd Semester',
      rollNumber: '2JI25MC001',
    },
    isProfileComplete: true,
  });

  scStudent.profile = scProfile._id;
  await scStudent.save();

  // Student 3: Amit Santhal
  const student3 = await User.create({
    name: 'Amit Santhal',
    email: 'amit@tribal.gov.in',
    password: defaultPassword,
    role: 'student',
    mobile: '9345678901',
    district: 'Mandla',
    state: 'Madhya Pradesh',
    institution: institutions[2]._id,
  });

  const studentProfile3 = await StudentProfile.create({
    user: student3._id,
    aadhaarNumber: 'XXXX-XXXX-3341',
    category: 'ST',
    subTribe: 'Santhal',
    casteCertificateNo: 'MP/ST/2024/10294',
    dateOfBirth: new Date('2004-11-10'),
    gender: 'Male',
    fatherName: 'Birsa Santhal',
    motherName: 'Phulo Santhal',
    familyAnnualIncome: 110000,
    domicileState: 'Madhya Pradesh',
    domicileDistrict: 'Mandla',
    isProfileComplete: true,
    bankDetails: {
      accountHolderName: 'Amit Santhal',
      accountNumber: '50192834019',
      ifscCode: 'BKID0009812',
      bankName: 'Bank of India',
      branchName: 'Mandla Branch',
      isAadhaarLinked: true,
    },
  });

  student3.profile = studentProfile3._id;
  await student3.save();

  console.log('[Seed] Seeded demo users for all 5 roles.');

  // 5. Create Sample Applications in various lifecycle stages
  // Application 1: Rahul Gond -> Post-Matric ST (Under Institute Verification)
  const app1 = await Application.create({
    applicationNumber: 'ST-2026-84920',
    student: student1._id,
    studentProfile: studentProfile1._id,
    scholarship: scholarships[1]._id, // Post-Matric
    institution: institutions[0]._id, // MANIT
    academicYear: '2026-2027',
    currentStep: 8,
    isDraft: false,
    status: 'Under Institute Verification',
    personalDetails: {
      fullName: 'Rahul Gond',
      dob: new Date('2003-08-15'),
      gender: 'Male',
      category: 'ST',
      subTribe: 'Gond',
      casteCertificateNo: 'MP/ST/2023/88921',
      aadhaarLast4: '9842',
      fatherName: 'Mangal Gond',
      motherName: 'Sunita Gond',
    },
    contactDetails: {
      email: student1.email,
      mobile: student1.mobile,
      addressLine: 'Tribal Boys Hostel, MANIT Campus, Near Gate 2',
      district: 'Bhopal',
      state: 'Madhya Pradesh',
      pincode: '462003',
    },
    academicDetails: {
      educationLevel: 'Undergraduate',
      institutionName: institutions[0].name,
      institutionCode: institutions[0].code,
      courseName: 'Bachelor of Technology (Computer Science)',
      currentYearOrSemester: 'Year 3',
      rollNumber: '231110048',
      previousCourse: '12th Science',
      previousPercentage: 82.0,
      passingYear: 2022,
    },
    familyDetails: {
      annualIncome: 120000,
      incomeCertificateNo: 'INC/MP/2025/11029',
      isBPL: true,
      fatherOccupation: 'Cultivator / Farmer',
      motherOccupation: 'Homemaker',
    },
    bankDetails: {
      accountHolderName: 'Rahul Gond',
      accountNumber: '38920192831',
      ifscCode: 'SBIN0001608',
      bankName: 'State Bank of India',
      branchName: 'MANIT Campus Branch Bhopal',
      isAadhaarLinked: true,
    },
    timeline: [
      {
        stage: 'Application Submission',
        title: 'Application Form Submitted',
        description: 'Complete student dossier and credentials submitted for online verification.',
        actorRole: 'student',
        actorName: 'Rahul Gond',
        status: 'Submitted',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        stage: 'Institute Review',
        title: 'Assigned to College Nodal Officer',
        description: 'Transcripts and bonafide enrollment under scrutiny by MANIT Scholarship Desk.',
        actorRole: 'institute_officer',
        actorName: 'Dr. Ramesh Sharma',
        status: 'Under Institute Verification',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  });

  // Application 2: Rahul Gond -> Top Class Education (Approved & Disbursed)
  const app2 = await Application.create({
    applicationNumber: 'ST-2026-19402',
    student: student1._id,
    studentProfile: studentProfile1._id,
    scholarship: scholarships[3]._id, // Top Class
    institution: institutions[0]._id, // MANIT
    academicYear: '2025-2026',
    currentStep: 8,
    isDraft: false,
    status: 'Disbursed',
    amountApproved: 220000,
    disbursementStatus: 'Disbursed',
    personalDetails: {
      fullName: 'Rahul Gond',
      dob: new Date('2003-08-15'),
      gender: 'Male',
      category: 'ST',
      subTribe: 'Gond',
      casteCertificateNo: 'MP/ST/2023/88921',
      aadhaarLast4: '9842',
      fatherName: 'Mangal Gond',
    },
    contactDetails: {
      email: student1.email,
      mobile: student1.mobile,
      district: 'Bhopal',
      state: 'Madhya Pradesh',
    },
    academicDetails: {
      educationLevel: 'Undergraduate',
      institutionName: institutions[0].name,
      courseName: 'Bachelor of Technology (Computer Science)',
    },
    bankDetails: {
      accountHolderName: 'Rahul Gond',
      accountNumber: '38920192831',
      ifscCode: 'SBIN0001608',
      bankName: 'State Bank of India',
    },
    timeline: [
      {
        stage: 'Application Submission',
        title: 'Submitted by Student',
        description: 'Application successfully registered with valid JEE Rank card.',
        actorRole: 'student',
        status: 'Submitted',
        timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      },
      {
        stage: 'Institute Verification',
        title: 'Verified by MANIT Nodal Officer',
        description: 'Premier institute admission confirmed with 100% attendance.',
        actorRole: 'institute_officer',
        status: 'Institute Verified',
        timestamp: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
      },
      {
        stage: 'District Verification',
        title: 'Endorsed by District Officer',
        description: 'ST quota authenticity and income documents verified.',
        actorRole: 'district_officer',
        status: 'District Verified',
        timestamp: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      },
      {
        stage: 'State Approval',
        title: 'Sanction Order Issued',
        description: 'Scholarship grant sanctioned by Ministry of Tribal Affairs.',
        actorRole: 'admin',
        status: 'Approved',
        timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      },
      {
        stage: 'DBT Payment',
        title: 'Funds Disbursed via PFMS',
        description: 'Full grant amount credited to Aadhaar-seeded SBI bank account.',
        actorRole: 'system',
        status: 'Disbursed',
        timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
    ],
    submittedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    approvedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  });

  // Create corresponding Payment ledger
  await Payment.create({
    application: app2._id,
    student: student1._id,
    scholarship: scholarships[3]._id,
    amount: 220000,
    pfmsTransactionId: 'PFMS-ST-2026-884910',
    bankAccountNumber: '38920192831',
    ifscCode: 'SBIN0001608',
    bankName: 'State Bank of India',
    disbursementDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    status: 'Success',
    remarks: 'DBT Payment credited successfully to bank account ending in 2831',
  });

  // Application 3: Sneha Bhil -> NFST Fellowship (Draft)
  await Application.create({
    applicationNumber: 'ST-2026-30219',
    student: student2._id,
    studentProfile: studentProfile2._id,
    scholarship: scholarships[2]._id, // NFST
    academicYear: '2026-2027',
    currentStep: 4,
    isDraft: true,
    status: 'Draft',
    personalDetails: {
      fullName: 'Sneha Bhil',
      dob: new Date('2002-03-22'),
      gender: 'Female',
      category: 'ST',
      subTribe: 'Bhil',
    },
    contactDetails: {
      email: student2.email,
      mobile: student2.mobile,
      district: 'Jhabua',
      state: 'Madhya Pradesh',
    },
    timeline: [
      {
        stage: 'Draft Created',
        title: 'Draft Application Saved',
        description: 'Draft saved at Step 4: Family Details.',
        actorRole: 'student',
        status: 'Draft',
      },
    ],
  });

  // Application 4: Amit Santhal -> Under District Verification
  const app4 = await Application.create({
    applicationNumber: 'ST-2026-77821',
    student: student3._id,
    studentProfile: studentProfile3._id,
    scholarship: scholarships[0]._id, // Pre-Matric ST
    institution: institutions[2]._id,
    academicYear: '2026-2027',
    currentStep: 8,
    isDraft: false,
    status: 'Under District Verification',
    personalDetails: {
      fullName: 'Amit Santhal',
      dob: new Date('2004-11-10'),
      gender: 'Male',
      category: 'ST',
      subTribe: 'Santhal',
    },
    contactDetails: {
      email: student3.email,
      mobile: student3.mobile,
      district: 'Mandla',
      state: 'Madhya Pradesh',
    },
    timeline: [
      {
        stage: 'Application Submission',
        title: 'Submitted by Student',
        description: 'Pre-Matric form submitted with caste certificate.',
        actorRole: 'student',
        status: 'Submitted',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        stage: 'Institute Verification',
        title: 'Endorsed by College Principal',
        description: 'Bonafide enrollment verified and forwarded to District Welfare Officer.',
        actorRole: 'institute_officer',
        actorName: 'Dr. Sunita Dhurve',
        status: 'Institute Verified',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
    submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  });

  // 6. Create Notifications
  await Notification.insertMany([
    {
      recipient: student1._id,
      title: 'Application Under Review',
      message: 'Your application ST-2026-84920 has been received and is currently being inspected by your College Nodal Officer.',
      type: 'info',
      application: app1._id,
      link: `/student/applications/${app1._id}/tracking`,
    },
    {
      recipient: student1._id,
      title: 'Scholarship Disbursed! 🎉',
      message: '₹2,20,000 has been credited via PFMS (Ref: PFMS-ST-2026-884910) to your SBI Account.',
      type: 'success',
      application: app2._id,
      link: `/student/payment-status`,
    },
    {
      recipient: instituteOfficer._id,
      title: 'New Student Application Received',
      message: 'Rahul Gond (MANIT) has submitted an application for Post-Matric Scholarship for ST Students.',
      type: 'action_required',
      application: app1._id,
      link: `/officer/verification`,
    },
    {
      recipient: districtOfficer._id,
      title: 'Pending District Endorsement',
      message: 'Application ST-2026-77821 (Amit Santhal) has been verified by the institute and awaits your review.',
      type: 'action_required',
      application: app4._id,
      link: `/officer/verification`,
    },
  ]);

  console.log('[Seed] Seeded sample applications and notifications.');
  console.log('[Seed] Database initialization complete!');
};

// Automatic seed if collections are empty
const autoSeedIfEmpty = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('[Seed] Database is empty. Running initial seeding automatically...');
      await seedData();
    } else {
      console.log(`[Seed] Database already populated with ${userCount} users.`);
    }
  } catch (error) {
    console.error('[Seed] Auto-seed check error:', error.message);
  }
};

// If run directly: node scripts/seed.js
if (require.main === module) {
  require('dotenv').config();
  const { connectDB } = require('../config/db');

  connectDB()
    .then(async () => {
      await seedData();
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seeding failed:', err);
      process.exit(1);
    });
}

module.exports = { seedData, autoSeedIfEmpty };
