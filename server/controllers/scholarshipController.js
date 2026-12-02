const Scholarship = require('../models/Scholarship');
const StudentProfile = require('../models/StudentProfile');

// Shared helper to evaluate a single scholarship against student criteria
const evaluateSchemeForStudent = (scheme, { category, familyIncome, percentage, educationLevel, state, courseName }) => {
  const issues = [];
  const targetCats = scheme.targetCategories?.length ? scheme.targetCategories : ['ST'];

  // 1. Category check (SC or ST)
  if (!category || !['SC', 'ST'].includes(category)) {
    issues.push('Applicant must belong to Scheduled Caste (SC) or Scheduled Tribe (ST) category.');
  } else if (!targetCats.includes(category)) {
    issues.push(
      `This scholarship is designated exclusively for ${targetCats.join(' / ')} students (your category: ${category}).`
    );
  }

  // 2. Family annual income check (manual non-negative numeric value)
  const income = Number(familyIncome);
  if (!Number.isFinite(income) || income < 0) {
    issues.push('Valid non-negative Annual Family Income is required for eligibility verification.');
  } else if (
    scheme.eligibilityCriteria?.maxIncomeLimit &&
    scheme.eligibilityCriteria.maxIncomeLimit > 0 &&
    income > scheme.eligibilityCriteria.maxIncomeLimit
  ) {
    issues.push(
      `Annual family income (₹${income.toLocaleString('en-IN')}) exceeds the scheme ceiling of ₹${scheme.eligibilityCriteria.maxIncomeLimit.toLocaleString('en-IN')}.`
    );
  }

  // 3. State / Domicile check
  const applicableStates = scheme.eligibilityCriteria?.applicableStates || ['All India'];
  if (
    state &&
    applicableStates.length > 0 &&
    !applicableStates.includes('All India') &&
    !applicableStates.some((s) => s.toLowerCase() === state.toLowerCase())
  ) {
    issues.push(`Restricted to domicile students of: ${applicableStates.join(', ')}.`);
  }

  // 4. Course / Education level applicability check
  if (scheme.educationLevel && scheme.educationLevel.length > 0) {
    if (!educationLevel) {
      issues.push(`Requires enrollment in: ${scheme.educationLevel.join(', ')}.`);
    } else {
      const normalizedLvl = educationLevel.toLowerCase();
      const matchesLevel = scheme.educationLevel.some(
        (lvl) => lvl.toLowerCase().includes(normalizedLvl) || normalizedLvl.includes(lvl.toLowerCase())
      );
      if (!matchesLevel) {
        issues.push(
          `Not applicable to your current academic level/course (${educationLevel}${courseName ? ` — ${courseName}` : ''}). Applicable levels: ${scheme.educationLevel.join(', ')}.`
        );
      }
    }
  }

  // 5. Minimum academic score check (when percentage is supplied)
  if (percentage !== undefined && percentage !== null && percentage !== '') {
    const marks = Number(percentage);
    const minReq = scheme.eligibilityCriteria?.minPercentageRequired || 0;
    if (Number.isFinite(marks) && marks < minReq) {
      issues.push(
        `Academic score (${marks}%) is below the minimum eligibility threshold of ${minReq}%.`
      );
    }
  }

  const isEligible = issues.length === 0;

  return {
    schemeId: scheme._id,
    name: scheme.name,
    code: scheme.code,
    category: scheme.category,
    description: scheme.description,
    ministry: scheme.ministry,
    schemeLevel: scheme.schemeLevel || 'Central Government',
    targetCategories: targetCats,
    educationLevel: scheme.educationLevel,
    annualGrant: scheme.financialBenefits?.annualGrant,
    financialBenefits: scheme.financialBenefits,
    eligibilityCriteria: scheme.eligibilityCriteria,
    requiredDocuments: scheme.requiredDocuments,
    applicationStartDate: scheme.applicationStartDate,
    applicationDeadline: scheme.applicationDeadline,
    officialPortalUrl: scheme.officialPortalUrl || 'https://scholarships.gov.in/',
    isEligible,
    eligibilityStatus: isEligible ? 'Eligible' : 'Not Eligible',
    reasons: issues,
  };
};

// @desc    Get all active scholarship schemes with filters
// @route   GET /api/scholarships
// @access  Public
exports.getAllScholarships = async (req, res, next) => {
  try {
    const { search, category, targetCategory, schemeLevel, educationLevel, maxIncome, sort } = req.query;
    let query = { isActive: true };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } },
        { ministry: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      query.category = category;
    }

    if (targetCategory && ['SC', 'ST'].includes(targetCategory.toUpperCase())) {
      query.targetCategories = { $in: [targetCategory.toUpperCase()] };
    }

    if (schemeLevel) {
      query.schemeLevel = schemeLevel;
    }

    if (educationLevel) {
      query.educationLevel = { $in: [educationLevel] };
    }

    if (maxIncome) {
      query['eligibilityCriteria.maxIncomeLimit'] = { $gte: Number(maxIncome) };
    }

    let queryExec = Scholarship.find(query);

    if (sort === 'deadline') {
      queryExec = queryExec.sort({ applicationDeadline: 1 });
    } else if (sort === 'grant-high') {
      queryExec = queryExec.sort({ 'financialBenefits.annualGrant': -1 });
    } else if (sort === 'grant-low') {
      queryExec = queryExec.sort({ 'financialBenefits.annualGrant': 1 });
    } else {
      queryExec = queryExec.sort({ createdAt: 1 });
    }

    const scholarships = await queryExec;

    res.status(200).json({
      success: true,
      count: scholarships.length,
      scholarships,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single scholarship by ID
// @route   GET /api/scholarships/:id
// @access  Public
exports.getScholarshipById = async (req, res, next) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: 'Scholarship scheme not found.',
      });
    }

    res.status(200).json({
      success: true,
      scholarship,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Multi-criteria Eligibility Checker (SC & ST Categories)
// @route   POST /api/scholarships/check-eligibility
// @access  Public
exports.checkEligibility = async (req, res, next) => {
  try {
    const { category, familyIncome, percentage, educationLevel, state, courseName } = req.body;
    const normalizedCategory = (category || '').toUpperCase();

    if (!['SC', 'ST'].includes(normalizedCategory)) {
      return res.status(400).json({
        success: false,
        message: 'This portal supports Scheduled Caste (SC) and Scheduled Tribe (ST) students only.',
      });
    }

    if (familyIncome === undefined || familyIncome === '' || Number(familyIncome) < 0) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid non-negative Annual Family Income.',
      });
    }

    const allSchemes = await Scholarship.find({ isActive: true });
    const results = allSchemes.map((scheme) =>
      evaluateSchemeForStudent(scheme, {
        category: normalizedCategory,
        familyIncome,
        percentage,
        educationLevel,
        state,
        courseName,
      })
    );

    const eligibleCount = results.filter((r) => r.isEligible).length;

    res.status(200).json({
      success: true,
      eligibleCount,
      totalEvaluated: results.length,
      results,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Personalized Scholarship Recommendations based on logged-in StudentProfile
// @route   GET /api/scholarships/recommendations
// @access  Private (Student)
exports.getRecommendations = async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    const category = (profile?.category || req.user.category || 'ST').toUpperCase();
    const familyAnnualIncome = profile?.familyAnnualIncome ?? 0;
    const state = profile?.domicileState || req.user.state || '';
    const district = profile?.domicileDistrict || req.user.district || '';
    const courseName = profile?.currentEnrollment?.courseName || '';
    const academicYear = profile?.currentEnrollment?.currentYearOrSemester || '';
    const institutionName = profile?.currentEnrollment?.institutionName || '';

    // Infer educationLevel from profile.currentEnrollment.educationLevel or courseName
    let educationLevel = profile?.currentEnrollment?.educationLevel || '';
    if (!educationLevel && courseName) {
      const c = courseName.toLowerCase();
      if (c.includes('ph.d') || c.includes('phd') || c.includes('m.phil')) educationLevel = 'Ph.D';
      else if (c.includes('m.tech') || c.includes('mca') || c.includes('mba') || c.includes('m.sc') || c.includes('ma '))
        educationLevel = 'Postgraduate';
      else if (c.includes('diploma') || c.includes('polytechnic') || c.includes('iti'))
        educationLevel = 'Diploma / Polytechnic';
      else if (c.includes('11')) educationLevel = 'Class 11';
      else if (c.includes('12')) educationLevel = 'Class 12';
      else educationLevel = 'Undergraduate';
    }

    const latestAcademic =
      profile?.academicDetails && profile.academicDetails.length > 0
        ? profile.academicDetails[profile.academicDetails.length - 1]
        : null;
    const percentage = latestAcademic?.percentage;

    const allSchemes = await Scholarship.find({ isActive: true }).sort({ applicationDeadline: 1 });
    const evaluated = allSchemes.map((scheme) =>
      evaluateSchemeForStudent(scheme, {
        category,
        familyIncome: familyAnnualIncome,
        percentage,
        educationLevel,
        state,
        courseName,
      })
    );

    const recommended = evaluated.filter((r) => r.isEligible);
    const otherSchemes = evaluated.filter((r) => !r.isEligible);

    res.status(200).json({
      success: true,
      studentSummary: {
        name: req.user.name,
        category,
        familyAnnualIncome,
        state,
        district,
        institutionName,
        courseName,
        educationLevel: educationLevel || 'Not Specified',
        academicYear,
      },
      recommendedCount: recommended.length,
      totalEvaluated: evaluated.length,
      recommended,
      otherSchemes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new scholarship (Admin)
// @route   POST /api/scholarships
// @access  Private (Admin, Super Admin)
exports.createScholarship = async (req, res, next) => {
  try {
    const scholarship = await Scholarship.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Scholarship scheme added successfully.',
      scholarship,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update scholarship scheme (Admin)
// @route   PUT /api/scholarships/:id
// @access  Private (Admin, Super Admin)
exports.updateScholarship = async (req, res, next) => {
  try {
    const scholarship = await Scholarship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: 'Scholarship scheme not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Scholarship scheme updated successfully.',
      scholarship,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete/Deactivate scholarship scheme
// @route   DELETE /api/scholarships/:id
// @access  Private (Admin, Super Admin)
exports.deleteScholarship = async (req, res, next) => {
  try {
    const scholarship = await Scholarship.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: 'Scholarship scheme not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Scholarship scheme deactivated successfully.',
    });
  } catch (error) {
    next(error);
  }
};
