const jwt = require('jsonwebtoken');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'tribal_scholarship_secret_key_jwt_2026_secure',
    { expiresIn: '30d' }
  );
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, mobile, state, district, subTribe, aadhaarNumber } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }

    // Default to student if not specified or not authorized to create privileged roles
    const assignedRole = role || 'student';

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: assignedRole,
      mobile,
      state: state || 'Madhya Pradesh',
      district: district || 'Bhopal',
    });

    // If student, create linked StudentProfile
    if (assignedRole === 'student') {
      const studentProfile = await StudentProfile.create({
        user: user._id,
        subTribe: subTribe || 'Gond',
        aadhaarNumber: aadhaarNumber || '',
        domicileState: state || 'Madhya Pradesh',
        domicileDistrict: district || 'Bhopal',
      });

      user.profile = studentProfile._id;
      await user.save();
    }

    const token = generateToken(user._id);

    const populatedUser = await User.findById(user._id)
      .select('-password')
      .populate('profile')
      .populate('institution');

    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to the Tribal Scholarship Portal.',
      token,
      user: populatedUser,
    });
  } catch (error) {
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
