const express = require('express');
const router = express.Router();
const {
  getDashboardAnalytics,
  getAllStudents,
  getAllInstitutions,
  createInstitution,
  getAllOfficers,
  createOfficer,
  getSystemSettings,
  updateSystemSettings,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);
router.use(authorize('admin', 'super_admin'));

router.get('/analytics', getDashboardAnalytics);
router.get('/students', getAllStudents);
router.get('/institutions', getAllInstitutions);
router.post('/institutions', createInstitution);
router.get('/officers', getAllOfficers);
router.post('/officers', createOfficer);
router.get('/settings', getSystemSettings);
router.put('/settings', updateSystemSettings);

module.exports = router;
