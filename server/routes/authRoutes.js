const express = require('express');
const router = express.Router();
const {
  register,
  login,
  logout,
  getMe,
  updateAccount,
  changePassword,
  forgotPassword,
  resetPassword,
  updateProfile,
  getDemoCredentials,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const registrationUploads = upload.fields([
  { name: 'casteCertificate', maxCount: 1 },
  { name: 'incomeCertificate', maxCount: 1 },
  { name: 'studentPhoto', maxCount: 1 },
  { name: 'collegeIdCard', maxCount: 1 },
  { name: 'previousMarksheet', maxCount: 1 },
]);

router.post('/register', registrationUploads, register);
router.post('/login', login);
router.post('/logout', protect, logout);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', protect, getMe);
router.put('/account', protect, updateAccount);
router.put('/change-password', protect, changePassword);
router.put('/profile', protect, updateProfile);
router.get('/demo-credentials', getDemoCredentials);

module.exports = router;
