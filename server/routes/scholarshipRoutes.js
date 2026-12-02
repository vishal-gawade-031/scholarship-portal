const express = require('express');
const router = express.Router();
const {
  getAllScholarships,
  getScholarshipById,
  checkEligibility,
  getRecommendations,
  createScholarship,
  updateScholarship,
  deleteScholarship,
} = require('../controllers/scholarshipController');
const { verifyIncomeAndCaste } = require('../controllers/documentController');
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/', getAllScholarships);
router.get('/recommendations', protect, authorize('student'), getRecommendations);
router.post('/check-eligibility', checkEligibility);
router.post('/verify-income', upload.single('certificate'), verifyIncomeAndCaste);
router.get('/:id', getScholarshipById);

router.post('/', protect, authorize('admin', 'super_admin'), createScholarship);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateScholarship);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteScholarship);

module.exports = router;
