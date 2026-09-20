const express = require('express');
const router = express.Router();
const {
  saveDraft,
  submitApplication,
  getMyApplications,
  getApplicationById,
  trackApplication,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/save-draft', protect, authorize('student'), saveDraft);
router.post('/:id/submit', protect, authorize('student'), submitApplication);
router.get('/my', protect, authorize('student'), getMyApplications);
router.get('/:id/tracking', protect, trackApplication);
router.get('/:id', protect, getApplicationById);

module.exports = router;
