const Application = require('../models/Application');
const VerificationLog = require('../models/VerificationLog');
const Notification = require('../models/Notification');
const Document = require('../models/Document');
const Payment = require('../models/Payment');

// @desc    Get queue of applications pending verification
// @route   GET /api/verification/queue
// @access  Private (Institute Officer, District Officer, Admin)
exports.getVerificationQueue = async (req, res, next) => {
  try {
    const { status, schemeId, search } = req.query;
    const userRole = req.user.role;

    let filter = {};

    if (userRole === 'institute_officer') {
      if (req.user.institution) {
        filter.institution = req.user.institution;
      }
      if (status === 'pending') {
        filter.status = 'Under Institute Verification';
      } else if (status === 'approved') {
        filter.status = { $in: ['Institute Verified', 'Under District Verification', 'District Verified', 'Approved', 'Disbursed'] };
      } else if (status === 'rejected') {
        filter.status = 'Rejected';
      } else if (!status) {
        filter.status = { $in: ['Under Institute Verification', 'Institute Verified'] };
      }
    } else if (userRole === 'district_officer') {
      if (status === 'pending') {
        filter.status = { $in: ['Under District Verification', 'Institute Verified'] };
      } else if (status === 'approved') {
        filter.status = { $in: ['District Verified', 'Approved', 'Disbursed'] };
      } else if (status === 'rejected') {
        filter.status = 'Rejected';
      } else if (!status) {
        filter.status = { $in: ['Under District Verification', 'Institute Verified', 'District Verified', 'Approved'] };
      }
    } else if (userRole === 'admin' || userRole === 'super_admin') {
      if (status) filter.status = status;
    }

    if (schemeId) {
      filter.scholarship = schemeId;
    }

    let applications = await Application.find(filter)
      .populate('student', 'name email mobile district state')
      .populate('scholarship', 'name code financialBenefits category')
      .populate('institution', 'name code district')
      .populate('documents')
      .sort({ updatedAt: -1 });

    if (search) {
      const searchLower = search.toLowerCase();
      applications = applications.filter(
        (app) =>
          app.applicationNumber.toLowerCase().includes(searchLower) ||
          app.student?.name.toLowerCase().includes(searchLower) ||
          app.scholarship?.name.toLowerCase().includes(searchLower)
      );
    }

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Process verification action (Approve / Reject / Correction Required)
// @route   POST /api/verification/:applicationId/action
// @access  Private (Institute Officer, District Officer, Admin)
exports.processVerificationAction = async (req, res, next) => {
  try {
    const { applicationId } = req.params;
    const { action, remarks, deficiencyFields } = req.body;
    const officer = req.user;

    if (!action || !remarks) {
      return res.status(400).json({
        success: false,
        message: 'Both action decision and detailed remarks are required.',
      });
    }

    const application = await Application.findById(applicationId)
      .populate('student')
      .populate('scholarship');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application record not found.',
      });
    }

    let newStatus = application.status;
    let timelineTitle = '';
    let notificationType = 'info';
    let stageName = '';

    if (officer.role === 'institute_officer') {
      stageName = 'Institute Verification';
      if (action === 'Approve') {
        newStatus = 'Under District Verification';
        timelineTitle = 'Verified by Institute Nodal Officer';
        notificationType = 'success';
      } else if (action === 'Correction Requested') {
        newStatus = 'Correction Required';
        timelineTitle = 'Correction Requested by Institute Officer';
        notificationType = 'action_required';
      } else if (action === 'Reject') {
        newStatus = 'Rejected';
        timelineTitle = 'Application Rejected by Institute';
        notificationType = 'warning';
      }
    } else if (officer.role === 'district_officer') {
      stageName = 'District Verification';
      if (action === 'Approve') {
        newStatus = 'Approved';
        timelineTitle = 'Sanctioned & Approved by District Welfare Officer';
        notificationType = 'success';
        application.approvedAt = new Date();
        application.amountApproved = application.scholarship?.financialBenefits?.annualGrant || 50000;
        application.disbursementStatus = 'Processing';

        // Create initial PFMS Payment ledger record
        const pfmsId = `PFMS-ST-2026-${Math.floor(100000 + Math.random() * 900000)}`;
        await Payment.create({
          application: application._id,
          student: application.student._id,
          scholarship: application.scholarship._id,
          amount: application.amountApproved,
          pfmsTransactionId: pfmsId,
          bankAccountNumber: application.bankDetails?.accountNumber || '38920192831',
          ifscCode: application.bankDetails?.ifscCode || 'SBIN0001234',
          bankName: application.bankDetails?.bankName || 'State Bank of India',
          disbursementDate: new Date(),
          status: 'Success',
        });
      } else if (action === 'Correction Requested') {
        newStatus = 'Correction Required';
        timelineTitle = 'Correction Requested by District Officer';
        notificationType = 'action_required';
      } else if (action === 'Reject') {
        newStatus = 'Rejected';
        timelineTitle = 'Application Rejected at District Level';
        notificationType = 'warning';
      }
    } else if (officer.role === 'admin' || officer.role === 'super_admin') {
      stageName = 'State Administrative Review';
      if (action === 'Approve') {
        newStatus = 'Approved';
        timelineTitle = 'Final State Sanction Approved';
        notificationType = 'success';
        application.approvedAt = new Date();
        application.amountApproved = application.scholarship?.financialBenefits?.annualGrant || 50000;
        application.disbursementStatus = 'Processing';
      } else if (action === 'Reject') {
        newStatus = 'Rejected';
        timelineTitle = 'Rejected by State Administrator';
        notificationType = 'warning';
      }
    }

    application.status = newStatus;
    application.officerRemarks = remarks;
    application.assignedOfficer = officer._id;

    // Append to timeline
    application.timeline.push({
      stage: stageName,
      title: timelineTitle,
      description: remarks,
      actorRole: officer.role,
      actorName: officer.name,
      status: newStatus,
      timestamp: new Date(),
    });

    await application.save();

    // Create Verification Audit Log
    await VerificationLog.create({
      application: application._id,
      officer: officer._id,
      officerRole: officer.role,
      stage: stageName,
      action,
      remarks,
      deficiencyFields: deficiencyFields || [],
    });

    // Notify Student
    await Notification.create({
      recipient: application.student._id,
      title: `Update on Application ${application.applicationNumber}`,
      message: `Status updated to "${newStatus}" by ${stageName}: "${remarks}"`,
      type: notificationType,
      application: application._id,
      link: `/student/applications/${application._id}/tracking`,
    });

    res.status(200).json({
      success: true,
      message: `Verification action '${action}' processed successfully. Status changed to ${newStatus}.`,
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify or Reject a specific student document
// @route   PUT /api/verification/documents/:documentId
// @access  Private (Officer, Admin)
exports.verifyDocument = async (req, res, next) => {
  try {
    const { documentId } = req.params;
    const { status, remarks } = req.body;

    const doc = await Document.findByIdAndUpdate(
      documentId,
      {
        status,
        remarks,
        verifiedBy: req.user._id,
      },
      { new: true }
    );

    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Document not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: `Document status updated to ${status}.`,
      document: doc,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Officer dashboard statistics
// @route   GET /api/verification/statistics
// @access  Private (Officer, Admin)
exports.getOfficerStatistics = async (req, res, next) => {
  try {
    const role = req.user.role;
    let pendingStatus = ['Under Institute Verification'];
    if (role === 'district_officer') {
      pendingStatus = ['Under District Verification', 'Institute Verified'];
    }

    const pendingCount = await Application.countDocuments({ status: { $in: pendingStatus } });
    const approvedCount = await Application.countDocuments({ status: { $in: ['Approved', 'Disbursed', 'District Verified'] } });
    const rejectedCount = await Application.countDocuments({ status: 'Rejected' });
    const totalCount = await Application.countDocuments();

    res.status(200).json({
      success: true,
      stats: {
        pending: pendingCount,
        approved: approvedCount,
        rejected: rejectedCount,
        total: totalCount,
      },
    });
  } catch (error) {
    next(error);
  }
};
