const Application = require('../models/Application');
const Scholarship = require('../models/Scholarship');
const StudentProfile = require('../models/StudentProfile');
const Notification = require('../models/Notification');
const Document = require('../models/Document');
const Payment = require('../models/Payment');

// Helper to generate application number: e.g. ST-2026-84920
const generateAppNumber = () => {
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `ST-2026-${randomDigits}`;
};

// @desc    Save draft or create new application
// @route   POST /api/applications/save-draft
// @access  Private (Student)
exports.saveDraft = async (req, res, next) => {
  try {
    const studentId = req.user._id;
    const {
      applicationId,
      scholarshipId,
      currentStep,
      personalDetails,
      contactDetails,
      academicDetails,
      familyDetails,
      bankDetails,
    } = req.body;

    let application;

    if (applicationId) {
      // Update existing draft
      application = await Application.findOne({
        _id: applicationId,
        student: studentId,
      });

      if (!application) {
        return res.status(404).json({
          success: false,
          message: 'Draft application not found.',
        });
      }

      if (application.status !== 'Draft' && application.status !== 'Correction Required') {
        return res.status(400).json({
          success: false,
          message: 'Cannot modify an application that is already submitted or under review.',
        });
      }

      if (scholarshipId) application.scholarship = scholarshipId;
      if (currentStep) application.currentStep = currentStep;
      if (personalDetails) application.personalDetails = { ...application.personalDetails, ...personalDetails };
      if (contactDetails) application.contactDetails = { ...application.contactDetails, ...contactDetails };
      if (academicDetails) application.academicDetails = { ...application.academicDetails, ...academicDetails };
      if (familyDetails) application.familyDetails = { ...application.familyDetails, ...familyDetails };
      if (bankDetails) application.bankDetails = { ...application.bankDetails, ...bankDetails };

      await application.save();
    } else {
      // Create new draft
      if (!scholarshipId) {
        return res.status(400).json({
          success: false,
          message: 'Please specify the scholarship scheme to apply for.',
        });
      }

      // Check if student already has an active application for this scholarship
      const existing = await Application.findOne({
        student: studentId,
        scholarship: scholarshipId,
        status: { $nin: ['Rejected'] },
      });

      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'You already have an active application for this scholarship scheme.',
          applicationId: existing._id,
        });
      }

      const profile = await StudentProfile.findOne({ user: studentId });

      application = await Application.create({
        applicationNumber: generateAppNumber(),
        student: studentId,
        studentProfile: profile ? profile._id : undefined,
        scholarship: scholarshipId,
        isDraft: true,
        status: 'Draft',
        currentStep: currentStep || 1,
        personalDetails: personalDetails || { fullName: req.user.name },
        contactDetails: contactDetails || { email: req.user.email, mobile: req.user.mobile },
        academicDetails,
        familyDetails,
        bankDetails,
        timeline: [
          {
            stage: 'Draft Created',
            title: 'Application Initiated',
            description: 'Application draft was initiated by the student.',
            actorRole: 'student',
            actorName: req.user.name,
            status: 'Draft',
          },
        ],
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application draft saved successfully.',
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit final application
// @route   POST /api/applications/:id/submit
// @access  Private (Student)
exports.submitApplication = async (req, res, next) => {
  try {
    const applicationId = req.params.id;
    const studentId = req.user._id;

    const application = await Application.findOne({
      _id: applicationId,
      student: studentId,
    }).populate('scholarship');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    if (application.status !== 'Draft' && application.status !== 'Correction Required') {
      return res.status(400).json({
        success: false,
        message: `Application has already been submitted (Current Status: ${application.status}).`,
      });
    }

    // Attach any documents uploaded by student for this application
    const userDocuments = await Document.find({
      student: studentId,
      $or: [{ application: applicationId }, { application: null }],
    });

    application.documents = userDocuments.map((doc) => doc._id);
    application.isDraft = false;
    application.status = 'Under Institute Verification';
    application.submittedAt = new Date();

    // Add to timeline
    application.timeline.push({
      stage: 'Application Submission',
      title: 'Application Submitted Successfully',
      description: 'Application forwarded to the designated Institute Nodal Officer for verification.',
      actorRole: 'student',
      actorName: req.user.name,
      status: 'Submitted',
      timestamp: new Date(),
    });

    await application.save();

    // Create Notification
    await Notification.create({
      recipient: studentId,
      title: 'Application Submitted',
      message: `Your scholarship application (${application.applicationNumber}) for "${application.scholarship?.name}" has been submitted successfully and is now under Institute Verification.`,
      type: 'success',
      application: application._id,
      link: `/student/applications/${application._id}/tracking`,
    });

    res.status(200).json({
      success: true,
      message: 'Application submitted successfully! It is now in the verification pipeline.',
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applications of logged in student
// @route   GET /api/applications/my
// @access  Private (Student)
exports.getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ student: req.user._id })
      .populate('scholarship')
      .populate('institution')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single application by ID
// @route   GET /api/applications/:id
// @access  Private (Student, Officer, Admin)
exports.getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('student', 'name email mobile district state')
      .populate('studentProfile')
      .populate('scholarship')
      .populate('institution')
      .populate('documents');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    // Role check: Student can only view their own
    if (req.user.role === 'student' && application.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access to this application record.',
      });
    }

    res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get visual tracking timeline for an application
// @route   GET /api/applications/:id/tracking
// @access  Private (Student, Officer, Admin)
exports.trackApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('scholarship', 'name code financialBenefits')
      .populate('institution', 'name district state');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    // Standard official verification stages
    const standardStages = [
      { id: 'draft', title: 'Application Drafted', role: 'Student' },
      { id: 'submitted', title: 'Application Submitted', role: 'Student' },
      { id: 'institute', title: 'Institute Verification', role: 'College Nodal Officer' },
      { id: 'district', title: 'District Verification', role: 'District Welfare Officer' },
      { id: 'approved', title: 'State Scholarship Approval', role: 'Tribal Welfare Department' },
      { id: 'disbursement', title: 'PFMS / DBT Disbursement', role: 'Public Financial Management System' },
    ];

    res.status(200).json({
      success: true,
      applicationNumber: application.applicationNumber,
      status: application.status,
      scholarship: application.scholarship,
      institution: application.institution,
      timeline: application.timeline,
      standardStages,
      officerRemarks: application.officerRemarks,
      disbursementStatus: application.disbursementStatus,
      amountApproved: application.amountApproved,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged-in student's real Payment/DBT records
// @route   GET /api/applications/payments/my
// @access  Private (Student)
exports.getMyPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ student: req.user._id })
      .populate('scholarship', 'name code category')
      .populate('application', 'applicationNumber academicYear status')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      payments,
    });
  } catch (error) {
    next(error);
  }
};
