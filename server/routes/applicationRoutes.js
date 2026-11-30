const express = require('express');
const router = express.Router();
const {
  saveDraft,
  submitApplication,
  getMyApplications,
  getApplicationById,
  trackApplication,
  getMyPayments,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/save-draft', protect, authorize('student'), saveDraft);
router.post('/:id/submit', protect, authorize('student'), submitApplication);
router.get('/my', protect, authorize('student'), getMyApplications);
router.get('/payments/my', protect, authorize('student'), getMyPayments);
router.get('/:id/tracking', protect, trackApplication);
router.get('/:id', protect, getApplicationById);

module.exports = router;
