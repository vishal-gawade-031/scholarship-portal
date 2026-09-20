const Document = require('../models/Document');
const Application = require('../models/Application');
const path = require('path');
const fs = require('fs');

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
