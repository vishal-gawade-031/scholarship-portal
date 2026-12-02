const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const Document = require('../models/Document');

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

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign(
    { id },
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

    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanMobile = (mobile || '').trim();
    const casteCategory = (category || 'ST').trim().toUpperCase();

    if (!name || !cleanEmail || !password || !cleanMobile) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Full name, email address, 10-digit mobile number, and password are required.',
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

    if (password.length < 6) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    if (familyAnnualIncome === undefined || familyAnnualIncome === '' || familyAnnualIncome === null) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Total Annual Family Income is required.',
      });
    }

    const parsedIncome = Number(familyAnnualIncome);
    if (!Number.isFinite(parsedIncome) || parsedIncome < 0) {
      cleanupUploadedFiles(req.files);
      return res.status(400).json({
        success: false,
        message: 'Total Annual Family Income must be a valid non-negative number.',
      });
    }

    // Prevent duplicate registrations using email OR mobile number
    const existingUser = await User.findOne({
      $or: [{ email: cleanEmail }, { mobile: cleanMobile }],
    });
    if (existingUser) {
      cleanupUploadedFiles(req.files);
      const duplicateField = existingUser.email === cleanEmail ? 'email address' : 'mobile number';
      return res.status(400).json({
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
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password,
      role: 'student',
      category: casteCategory,
      mobile: cleanMobile,
      state: state || 'Karnataka',
      district: district || 'Belagavi',
    });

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
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    // Check for user (select password explicitly)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. No user found with this email.',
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

    const token = generateToken(user._id);

    const populatedUser = await User.findById(user._id)
      .select('-password')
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

// @desc    Get currently logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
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

// @desc    Update student profile
// @route   PUT /api/auth/profile
// @access  Private (Student)
exports.updateProfile = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { userUpdates, profileUpdates } = req.body;

    if (userUpdates) {
      await User.findByIdAndUpdate(userId, userUpdates, { new: true, runValidators: true });
    }

    if (profileUpdates) {
      await StudentProfile.findOneAndUpdate(
        { user: userId },
        { ...profileUpdates, isProfileComplete: true },
        { new: true, upsert: true, runValidators: true }
      );
    }

    const updatedUser = await User.findById(userId)
      .select('-password')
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
