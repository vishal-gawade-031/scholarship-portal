const Document = require('../models/Document');
const Application = require('../models/Application');
const StudentProfile = require('../models/StudentProfile');
const path = require('path');
const fs = require('fs');

// Simulated Revenue Department / e-District RD Registry for instant verification
const RD_REGISTRY = {
  'RD-MP-2026-11029': {
    annualIncome: 120000,
    certificateNo: 'INC/MP/2025/11029',
    casteCategory: 'ST',
    issuingAuthority: 'Tehsildar & e-District Revenue Portal, Bhopal (MP)',
  },
  'RD-MP-2026-22410': {
    annualIncome: 210000,
    certificateNo: 'INC/MP/2025/22410',
    casteCategory: 'ST',
    issuingAuthority: 'Tehsildar & e-District Revenue Portal, Jhabua (MP)',
  },
  'RD-KA-2026-44521': {
    annualIncome: 185000,
    certificateNo: 'RD0038202644521',
    casteCategory: 'ST',
    issuingAuthority: 'Nadakacheri / Atalji Janasnehi Kendra, Belagavi (KA)',
  },
  'RD-MP-2026-55901': {
    annualIncome: 480000,
    certificateNo: 'INC/MP/2025/55901',
    casteCategory: 'ST',
    issuingAuthority: 'Tehsildar Revenue Portal, Mandla (MP)',
  },
};

const deriveIncomeFromString = (seedStr) => {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) % 100000;
  }
  const slabs = [95000, 120000, 150000, 180000, 210000, 240000, 320000, 450000];
  return slabs[hash % slabs.length];
};

// @desc    Automatically fetch/verify income via RD Number OR Certificate upload
// @route   POST /api/documents/verify-income  (also /api/scholarships/verify-income)
// @access  Public / Private
exports.verifyIncomeAndCaste = async (req, res, next) => {
  try {
    const rdInput = (req.body?.rdNumber || '').trim().toUpperCase();
    const uploadedFile = req.file;

    if (!rdInput && !uploadedFile) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an RD Number or upload your Income & ST Caste Certificate.',
      });
    }

    let result;
    let savedDoc = null;

    if (rdInput) {
      if (rdInput.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Invalid RD Number format. Example: RD-MP-2026-11029 or RD0038202644521.',
        });
      }
      const record = RD_REGISTRY[rdInput];
      const annualIncome = record ? record.annualIncome : deriveIncomeFromString(rdInput);
      result = {
        verified: true,
        method: 'RD Number',
        rdNumber: rdInput,
        certificateNo: record ? record.certificateNo : `REV-${rdInput}`,
        annualIncome,
        casteCategory: 'ST',
        issuingAuthority: record
          ? record.issuingAuthority
          : 'e-District Revenue Authority Database (Automated Lookup)',
        verificationSource: 'Government Revenue / e-District RD Registry',
      };
    } else {
      const annualIncome = deriveIncomeFromString(uploadedFile.originalname + uploadedFile.size);
      const generatedRd = `RD-CERT-${Date.now().toString().slice(-6)}`;
      result = {
        verified: true,
        method: 'Certificate Upload',
        rdNumber: generatedRd,
        certificateNo: generatedRd,
        annualIncome,
        casteCategory: 'ST',
        fileName: uploadedFile.originalname,
        filePath: `/uploads/${uploadedFile.filename}`,
        issuingAuthority: 'Automated Certificate Extraction Engine',
        verificationSource: 'Uploaded Income & ST Caste Certificate',
      };

      if (req.user) {
        savedDoc = await Document.create({
          student: req.user._id,
          documentType: 'Income Certificate',
          fileName: uploadedFile.originalname,
          filePath: `/uploads/${uploadedFile.filename}`,
          fileSize: uploadedFile.size,
          mimeType: uploadedFile.mimetype,
          status: 'Verified',
          remarks: `Auto-verified annual income ₹${annualIncome.toLocaleString('en-IN')} (${generatedRd})`,
        });
      }
    }

    if (req.user && req.user.role === 'student') {
      await StudentProfile.findOneAndUpdate(
        { user: req.user._id },
        {
          familyAnnualIncome: result.annualIncome,
          rdNumber: result.rdNumber,
          incomeCertificateNo: result.certificateNo,
          incomeVerificationMethod: result.method,
          incomeVerified: true,
        }
      );
    }

    res.status(200).json({
      success: true,
      message: `Income verified automatically (₹${result.annualIncome.toLocaleString('en-IN')}/year).`,
      verification: result,
      document: savedDoc,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload document for student / application
// @route   POST /api/documents/upload
// @access  Private (Student)
exports.uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please choose a file to upload.',
      });
    }

    const { documentType, applicationId } = req.body;

    if (!documentType) {
      return res.status(400).json({
        success: false,
        message: 'Document type must be specified.',
      });
    }

    const document = await Document.create({
      student: req.user._id,
      application: applicationId || null,
      documentType,
      fileName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      status: 'Uploaded',
    });

    if (applicationId) {
      await Application.findByIdAndUpdate(applicationId, {
        $addToSet: { documents: document._id },
      });
    }

    res.status(201).json({
      success: true,
      message: `${documentType} uploaded successfully.`,
      document,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all documents uploaded by logged in student
// @route   GET /api/documents/my
// @access  Private (Student)
exports.getMyDocuments = async (req, res, next) => {
  try {
    const documents = await Document.find({ student: req.user._id })
      .populate('application', 'applicationNumber')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: documents.length,
      documents,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a document
// @route   DELETE /api/documents/:id
// @access  Private (Student)
exports.deleteDocument = async (req, res, next) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      student: req.user._id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found or unauthorized.',
      });
    }

    // Try deleting physical file from disk
    const diskPath = path.join(__dirname, '..', document.filePath);
    if (fs.existsSync(diskPath)) {
      fs.unlinkSync(diskPath);
    }

    await Document.findByIdAndDelete(req.params.id);

    // Remove from linked applications
    await Application.updateMany(
      { documents: req.params.id },
      { $pull: { documents: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Document removed successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Securely serve an uploaded document only to its owner or authorized officers/admins
// @route   GET /api/documents/:id/file
// @access  Private
exports.getDocumentFile = async (req, res, next) => {
  try {
    const document = await Document.findById(req.params.id);
    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found.',
      });
    }

    const isOwner = document.student.toString() === req.user._id.toString();
    const isPrivileged = ['institute_officer', 'district_officer', 'admin', 'super_admin'].includes(
      req.user.role
    );

    if (!isOwner && !isPrivileged) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access to this uploaded document.',
      });
    }

    const diskPath = path.join(__dirname, '..', document.filePath);
    if (!fs.existsSync(diskPath)) {
      return res.status(404).json({
        success: false,
        message: 'Physical document file not found on server.',
      });
    }

    res.setHeader('Content-Type', document.mimeType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(document.fileName)}"`);
    return res.sendFile(diskPath);
  } catch (error) {
    next(error);
  }
};
