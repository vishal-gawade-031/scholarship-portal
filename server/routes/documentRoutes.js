const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const {
  uploadDocument,
  getMyDocuments,
  deleteDocument,
  verifyIncomeAndCaste,
  getDocumentFile,
} = require('../controllers/documentController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/verify-income', upload.single('certificate'), verifyIncomeAndCaste);
router.post('/upload', upload.single('document'), uploadDocument);
router.get('/my', getMyDocuments);
router.get('/:id/file', getDocumentFile);
router.delete('/:id', deleteDocument);

module.exports = router;
