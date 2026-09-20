const express = require('express');
const router = express.Router();
const {
  getVerificationQueue,
  processVerificationAction,
  verifyDocument,
  getOfficerStatistics,
} = require('../controllers/verificationController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);
router.use(authorize('institute_officer', 'district_officer', 'admin', 'super_admin'));

router.get('/queue', getVerificationQueue);
router.get('/statistics', getOfficerStatistics);
router.post('/:applicationId/action', processVerificationAction);
router.put('/documents/:documentId', verifyDocument);

module.exports = router;
