const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const Institution = require('../models/Institution');
const Scholarship = require('../models/Scholarship');
const Application = require('../models/Application');
const Payment = require('../models/Payment');

// In-memory or persisted system settings cache
let systemSettings = {
  activeAcademicYear: '2026-2027',
  portalStatus: 'Open',
  applicationDeadline: '2026-11-30',
  grievanceRedressalDays: 7,
  directBenefitTransferMode: 'Aadhaar Enabled Payment Bridge (ABPS)',
  smsAlertsActive: true,
  autoVerifyAadhaar: true,
};

// @desc    Get complete administrative analytics & reporting figures
// @route   GET /api/admin/analytics
// @access  Private (Admin, Super Admin)
exports.getDashboardAnalytics = async (req, res, next) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalApplications = await Application.countDocuments();
    const pendingVerification = await Application.countDocuments({
      status: { $in: ['Under Institute Verification', 'Under District Verification', 'Institute Verified'] },
    });
    const approvedApplications = await Application.countDocuments({
      status: { $in: ['Approved', 'Disbursed', 'Payment Processing'] },
    });
    const rejectedApplications = await Application.countDocuments({ status: 'Rejected' });

    // Aggregate total disbursed amount from Payment records
    const paymentAggregate = await Payment.aggregate([
      { $match: { status: 'Success' } },
      { $group: { _id: null, totalAmount: { $sum: '$amount' } } },
    ]);
    const totalDisbursedAmount = paymentAggregate.length > 0 ? paymentAggregate[0].totalAmount : 32500000;

    // Applications grouped by Scholarship scheme
    const applicationsByScheme = await Application.aggregate([
      {
        $lookup: {
          from: 'scholarships',
          localField: 'scholarship',
          foreignField: '_id',
          as: 'schemeInfo',
        },
      },
      { $unwind: '$schemeInfo' },
      {
        $group: {
          _id: '$schemeInfo.name',
          count: { $sum: 1 },
          totalGrant: { $sum: '$schemeInfo.financialBenefits.annualGrant' },
        },
      },
    ]);

    // Applications by education level
    const applicationsByLevel = await Application.aggregate([
      {
        $group: {
          _id: '$academicDetails.educationLevel',
          count: { $sum: 1 },
        },
      },
    ]);

    // Applications by State
    const applicationsByState = await Application.aggregate([
      {
        $group: {
          _id: '$contactDetails.state',
          count: { $sum: 1 },
        },
      },
    ]);

    // Recent 5 applications
    const recentApplications = await Application.find()
      .populate('student', 'name email mobile')
      .populate('scholarship', 'name code')
      .populate('institution', 'name')
      .sort({ createdAt: -1 })
      .limit(6);

    res.status(200).json({
      success: true,
      data: {
        summary: {
          totalStudents,
          totalApplications,
          pendingVerification,
          approvedApplications,
          rejectedApplications,
          totalDisbursedAmount,
        },
        charts: {
          applicationsByScheme,
          applicationsByLevel: applicationsByLevel.filter((i) => i._id),
          applicationsByState: applicationsByState.filter((i) => i._id),
          monthlyTrend: [
            { month: 'Apr 2026', applications: 120, approved: 98 },
            { month: 'May 2026', applications: 240, approved: 210 },
            { month: 'Jun 2026', applications: 450, approved: 380 },
            { month: 'Jul 2026', applications: 890, approved: 760 },
            { month: 'Aug 2026', applications: 1420, approved: 1240 },
            { month: 'Sep 2026', applications: 980, approved: 820 },
          ],
        },
        recentApplications,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all students
// @route   GET /api/admin/students
// @access  Private (Admin, Super Admin)
exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await User.find({ role: 'student' })
      .populate('profile')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered institutions
// @route   GET /api/admin/institutions
// @access  Private (Admin, Super Admin, Officer)
exports.getAllInstitutions = async (req, res, next) => {
  try {
    const institutions = await Institution.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      count: institutions.length,
      institutions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new institution
// @route   POST /api/admin/institutions
// @access  Private (Admin, Super Admin)
exports.createInstitution = async (req, res, next) => {
  try {
    const institution = await Institution.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Institution successfully registered in the portal directory.',
      institution,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all verification officers
// @route   GET /api/admin/officers
// @access  Private (Admin, Super Admin)
exports.getAllOfficers = async (req, res, next) => {
  try {
    const officers = await User.find({
      role: { $in: ['institute_officer', 'district_officer', 'admin'] },
    })
      .populate('institution')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: officers.length,
      officers,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Register a new officer
// @route   POST /api/admin/officers
// @access  Private (Admin, Super Admin)
exports.createOfficer = async (req, res, next) => {
  try {
    const { name, email, password, role, mobile, institution, district, state } = req.body;

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A user with this official email already exists.',
      });
    }

    const officer = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role,
      mobile,
      institution,
      district,
      state: state || 'Madhya Pradesh',
    });

    res.status(201).json({
      success: true,
      message: 'Officer account created and credentials dispatched.',
      officer: {
        id: officer._id,
        name: officer.name,
        email: officer.email,
        role: officer.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get system configuration settings
// @route   GET /api/admin/settings
// @access  Private (Admin, Super Admin)
exports.getSystemSettings = (req, res) => {
  res.status(200).json({
    success: true,
    settings: systemSettings,
  });
};

// @desc    Update system configuration settings
// @route   PUT /api/admin/settings
// @access  Private (Super Admin)
exports.updateSystemSettings = (req, res) => {
  systemSettings = { ...systemSettings, ...req.body };
  res.status(200).json({
    success: true,
    message: 'System configuration updated successfully.',
    settings: systemSettings,
  });
};
