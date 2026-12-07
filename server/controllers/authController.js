const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const Document = require('../models/Document');
const Notification = require('../models/Notification');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAFE_USER_SELECT = '-password -resetPasswordToken -resetPasswordExpires';

const cleanupUploadedFiles = (filesObj) => {
  if (!filesObj) return;
  Object.values(filesObj).flat().forEach((f) => {
    if (f?.path && fs.existsSync(f.path)) {
      try {
        fs.unlinkSync(f.path);
      } catch (_) {}
    }
  });
};

// Generate JWT token with tokenVersion for server-side logout invalidation
const generateToken = (id, tokenVersion = 0) => {
  return jwt.sign(
    { id, tokenVersion },
    process.env.JWT_SECRET || 'tribal_scholarship_secret_key_jwt_2026_secure',
    { expiresIn: '30d' }
  );
};

// @desc    Register a new SC or ST student with profile, manual income & documents
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const {
      name,
      email,
      username,
      password,
      mobile,
      state,
      district,
      category,
      subTribe,
      aadhaarNumber,
      dateOfBirth,
      gender,
      institutionName,
      courseName,
      educationLevel,
      currentAcademicYear,
      rollNumber,
      familyAnnualIncome,
    } = req.body;

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanUsername = typeof username === 'string' && username.trim() ? username.trim().toLowerCase() : undefined;
    const cleanMobile = typeof mobile === 'string' ? mobile.trim() : '';
    const casteCategory = (typeof category === 'string' ? category : 'ST').trim().toUpperCase();

    if (!cleanName || !cleanEmail || !password || !cleanMobile) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Full name, email address, 10-digit mobile number, and password are required.',
      });
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (!['SC', 'ST'].includes(casteCategory)) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Caste Category must be either SC (Scheduled Caste) or ST (Scheduled Tribe).',
      });
    }

    if (!/^\d{10}$/.test(cleanMobile)) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Mobile number must be exactly 10 digits.',
      });
    }

    if (typeof password !== 'string' || password.length < 6) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    let parsedIncome = 0;
    const hasIncomeInput = familyAnnualIncome !== undefined && familyAnnualIncome !== '' && familyAnnualIncome !== null;
    if (hasIncomeInput) {
      parsedIncome = Number(familyAnnualIncome);
      if (!Number.isFinite(parsedIncome) || parsedIncome < 0) {
        cleanupUploadedFiles(req.files);
        return res.status(400).json({
          success: false,
          message: 'Total Annual Family Income must be a valid non-negative number.',
        });
      }
    }

    // Prevent duplicate registrations using email, mobile number, or username
    const duplicateClauses = [{ email: cleanEmail }, { mobile: cleanMobile }];
    if (cleanUsername) {
      duplicateClauses.push({ username: cleanUsername });
    }
    const existingUser = await User.findOne({ $or: duplicateClauses });
    if (existingUser) {
      cleanupUploadedFiles(req.files);
      let duplicateField = 'mobile number';
      if (existingUser.email === cleanEmail) duplicateField = 'email address';
      else if (cleanUsername && existingUser.username === cleanUsername) duplicateField = 'username';
      return res.status(409).json({
        success: false,
        message: `An account with this ${duplicateField} already exists.`,
      });
    }

    // Validate mandatory 5 documents when submitted via multipart SC/ST registration
    const files = req.files || {};
    const requiredDocFields = [
      { key: 'casteCertificate', type: casteCategory === 'SC' ? 'SC Caste Certificate' : 'ST Caste Certificate' },
      { key: 'incomeCertificate', type: 'Income Certificate' },
      { key: 'studentPhoto', type: 'Passport Size Photograph', imageOnly: true },
      { key: 'collegeIdCard', type: 'College ID Card' },
      { key: 'previousMarksheet', type: 'Previous Marksheet' },
    ];

    const hasAnyFiles = Object.keys(files).length > 0;
    if (hasAnyFiles) {
      for (const docField of requiredDocFields) {
        const uploaded = files[docField.key]?.[0];
        if (!uploaded) {
          cleanupUploadedFiles(req.files);
          return res.status(400).json({
            success: false,
            message: `${docField.type} is mandatory for ${casteCategory} student registration.`,
          });
        }
        if (docField.imageOnly && !/^image\/(jpeg|jpg|png|webp)$/i.test(uploaded.mimetype)) {
          cleanupUploadedFiles(req.files);
          return res.status(400).json({
            success: false,
            message: 'Student Photograph must be a valid image file (JPG, JPEG, or PNG).',
          });
        }
      }
    }

    // Strictly assign 'student' on public self-registration
    const userPayload = {
      name: cleanName,
      email: cleanEmail,
      password,
      role: 'student',
      category: casteCategory,
      mobile: cleanMobile,
      state: state || 'Karnataka',
      district: district || 'Belagavi',
    };
    if (cleanUsername) {
      userPayload.username = cleanUsername;
    }

    const user = await User.create(userPayload);

    const studentProfile = await StudentProfile.create({
      user: user._id,
      category: casteCategory,
      subTribe: subTribe || (casteCategory === 'SC' ? 'Scheduled Caste (SC)' : 'Scheduled Tribe (ST)'),
      aadhaarNumber: aadhaarNumber || '',
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      gender: gender || undefined,
      domicileState: state || 'Karnataka',
      domicileDistrict: district || 'Belagavi',
      familyAnnualIncome: parsedIncome,
      incomeVerified: false,
      incomeVerificationMethod: 'Pending',
      currentEnrollment: {
        institutionName: institutionName || '',
        courseName: courseName || '',
        educationLevel: educationLevel || 'Undergraduate',
        currentYearOrSemester: currentAcademicYear || '',
        rollNumber: rollNumber || '',
      },
      isProfileComplete: Boolean(institutionName && courseName && rollNumber),
    });

    user.profile = studentProfile._id;
    await user.save();

    // Create a welcome notification for the newly registered user
    await Notification.create({
      recipient: user._id,
      title: 'Welcome to National Tribal Scholarship Portal',
      message: `Hello ${user.name}, your account has been created successfully. Complete your profile and explore eligible ${casteCategory} scholarship schemes.`,
      type: 'info',
      link: '/student/profile',
    });

    // Save uploaded documents linked to this student account
    const savedDocuments = [];
    if (hasAnyFiles) {
      for (const docField of requiredDocFields) {
        const f = files[docField.key][0];
        const docRecord = await Document.create({
          student: user._id,
          documentType: docField.type,
          fileName: f.originalname,
          filePath: `/uploads/${f.filename}`,
          fileSize: f.size,
          mimeType: f.mimetype,
          status: 'Uploaded',
        });
        savedDocuments.push(docRecord);
      }
    }

    res.status(201).json({
      success: true,
      message: `${casteCategory} Student Registration successful! Please log in with your newly created credentials.`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        category: user.category,
      },
      documentsUploaded: savedDocuments.length,
    });
  } catch (error) {
    cleanupUploadedFiles(req.files);
    next(error);
  }
};

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const rawIdentifier = req.body.email || req.body.username || req.body.identifier;
    const { password } = req.body;

    if (!rawIdentifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email/username and password.',
      });
    }

    const cleanIdentifier = String(rawIdentifier).trim().toLowerCase();

    // Check for user by email or username (select password explicitly)
    const user = await User.findOne({
      $or: [{ email: cleanIdentifier }, { username: cleanIdentifier }],
    }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. No user found with this email or username.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Incorrect password.',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account is deactivated. Please contact portal administrator.',
      });
    }

    const token = generateToken(user._id, user.tokenVersion ?? 0);

    const populatedUser = await User.findById(user._id)
      .select(SAFE_USER_SELECT)
      .populate('profile')
      .populate('institution');

    res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: populatedUser,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user & invalidate active tokens server-side
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { $inc: { tokenVersion: 1 } });
    res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get currently logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select(SAFE_USER_SELECT)
      .populate('profile')
      .populate('institution');

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update basic account details (all authenticated roles)
// @route   PUT /api/auth/account
// @access  Private
exports.updateAccount = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { name, mobile, state, district, username } = req.body;

    const updates = {};
    if (typeof name === 'string') {
      const cleanName = name.trim();
      if (!cleanName) {
        return res.status(400).json({ success: false, message: 'Name cannot be empty.' });
      }
      updates.name = cleanName;
    }

    if (typeof mobile === 'string' && mobile.trim() !== '') {
      const cleanMobile = mobile.trim();
      if (!/^\d{10}$/.test(cleanMobile)) {
        return res.status(400).json({ success: false, message: 'Mobile number must be exactly 10 digits.' });
      }
      const conflict = await User.findOne({ mobile: cleanMobile, _id: { $ne: userId } });
      if (conflict) {
        return res.status(409).json({ success: false, message: 'Mobile number is already linked to another account.' });
      }
      updates.mobile = cleanMobile;
    }

    if (typeof username === 'string' && username.trim() !== '') {
      const cleanUsername = username.trim().toLowerCase();
      const conflict = await User.findOne({ username: cleanUsername, _id: { $ne: userId } });
      if (conflict) {
        return res.status(409).json({ success: false, message: 'Username is already taken.' });
      }
      updates.username = cleanUsername;
    }

    if (typeof state === 'string') updates.state = state.trim();
    if (typeof district === 'string') updates.district = district.trim();

    const updatedUser = await User.findByIdAndUpdate(userId, updates, {
      new: true,
      runValidators: true,
    })
      .select(SAFE_USER_SELECT)
      .populate('profile')
      .populate('institution');

    res.status(200).json({
      success: true,
      message: 'Account details updated successfully.',
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Change password for currently logged-in user
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.',
      });
    }

    if (typeof newPassword !== 'string' || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password must be different from your current password.',
      });
    }

    user.password = newPassword;
    user.tokenVersion = (user.tokenVersion ?? 0) + 1;
    await user.save();

    const token = generateToken(user._id, user.tokenVersion);

    res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
      token,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Request password reset code
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res, next) => {
  try {
    const rawIdentifier = req.body.email || req.body.identifier;
    if (!rawIdentifier) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your registered email address or username.',
      });
    }

    const cleanIdentifier = String(rawIdentifier).trim().toLowerCase();
    const user = await User.findOne({
      $or: [{ email: cleanIdentifier }, { username: cleanIdentifier }],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account found with that email address or username.',
      });
    }

    // Generate 6-digit reset verification code
    const resetCode = String(crypto.randomInt(100000, 999999));
    const hashedCode = crypto.createHash('sha256').update(resetCode).digest('hex');

    user.resetPasswordToken = hashedCode;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save({ validateBeforeSave: false });

    // Local portal has no external SMTP; expose verification code only outside production
    const responsePayload = {
      success: true,
      message: 'Password reset verification code generated. It is valid for 15 minutes.',
    };
    if (process.env.NODE_ENV !== 'production') {
      responsePayload.demoResetCode = resetCode;
    }

    res.status(200).json(responsePayload);
  } catch (error) {
    next(error);
  }
};

// @desc    Reset password with verification code
// @route   POST /api/auth/reset-password
// @access  Public
exports.resetPassword = async (req, res, next) => {
  try {
    const rawIdentifier = req.body.email || req.body.identifier;
    const { resetCode, newPassword } = req.body;

    if (!rawIdentifier || !resetCode || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Email/username, verification code, and new password are required.',
      });
    }

    if (typeof newPassword !== 'string' || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    const cleanIdentifier = String(rawIdentifier).trim().toLowerCase();
    const hashedCode = crypto.createHash('sha256').update(String(resetCode).trim()).digest('hex');

    const user = await User.findOne({
      $or: [{ email: cleanIdentifier }, { username: cleanIdentifier }],
      resetPasswordToken: hashedCode,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpires');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset verification code.',
      });
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    user.tokenVersion = (user.tokenVersion ?? 0) + 1;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password reset successful. Please sign in with your new password.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update student profile
// @route   PUT /api/auth/profile
// @access  Private (Student)
exports.updateProfile = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { userUpdates, profileUpdates } = req.body;

    if (userUpdates) {
      const allowedUserUpdates = {};
      if (typeof userUpdates.name === 'string' && userUpdates.name.trim()) {
        allowedUserUpdates.name = userUpdates.name.trim();
      }
      if (typeof userUpdates.mobile === 'string' && /^\d{10}$/.test(userUpdates.mobile.trim())) {
        allowedUserUpdates.mobile = userUpdates.mobile.trim();
      }
      if (typeof userUpdates.state === 'string') allowedUserUpdates.state = userUpdates.state.trim();
      if (typeof userUpdates.district === 'string') allowedUserUpdates.district = userUpdates.district.trim();
      if (userUpdates.category && ['SC', 'ST'].includes(userUpdates.category)) {
        allowedUserUpdates.category = userUpdates.category;
      }

      if (Object.keys(allowedUserUpdates).length > 0) {
        await User.findByIdAndUpdate(userId, allowedUserUpdates, { new: true, runValidators: true });
      }
    }

    if (profileUpdates) {
      await StudentProfile.findOneAndUpdate(
        { user: userId },
        { ...profileUpdates, isProfileComplete: true },
        { new: true, upsert: true, runValidators: true }
      );
    }

    const updatedUser = await User.findById(userId)
      .select(SAFE_USER_SELECT)
      .populate('profile')
      .populate('institution');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get demo credentials for easy testing & viva demonstration
// @route   GET /api/auth/demo-credentials
// @access  Public
exports.getDemoCredentials = (req, res) => {
  res.status(200).json({
    success: true,
    credentials: [
      {
        role: 'student',
        roleLabel: 'ST Student (Applicant)',
        email: 'student@tribal.gov.in',
        password: 'Password@123',
        description: 'Scheduled Tribe student with draft and submitted applications, profile and tracking.',
      },
      {
        role: 'institute_officer',
        roleLabel: 'Institute / College Nodal Officer',
        email: 'institute@college.edu.in',
        password: 'Password@123',
        description: 'Verifies enrolled ST student documents, marksheets, bonafide certificates.',
      },
      {
        role: 'district_officer',
        roleLabel: 'District Welfare Officer',
        email: 'district@tribal.gov.in',
        password: 'Password@123',
        description: 'Validates caste certificates, income thresholds, and forwards to state treasury.',
      },
      {
        role: 'admin',
        roleLabel: 'Scholarship Administrator',
        email: 'admin@tribal.gov.in',
        password: 'Password@123',
        description: 'Manages schemes, application clearing, institutional registries and disbursements.',
      },
      {
        role: 'super_admin',
        roleLabel: 'Super Administrator',
        email: 'superadmin@tribal.gov.in',
        password: 'Password@123',
        description: 'Full portal governance, officer allocation, audit logs and system configuration.',
      },
    ],
  });
};
