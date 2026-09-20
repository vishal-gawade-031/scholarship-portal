const Scholarship = require('../models/Scholarship');

// @desc    Get all active scholarship schemes with filters
// @route   GET /api/scholarships
// @access  Public
exports.getAllScholarships = async (req, res, next) => {
  try {
    const { search, category, educationLevel, maxIncome, sort } = req.query;
    let query = { isActive: true };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      query.category = category;
    }

    if (educationLevel) {
      query.educationLevel = { $in: [educationLevel] };
    }

    if (maxIncome) {
      query['eligibilityCriteria.maxIncomeLimit'] = { $gte: Number(maxIncome) };
    }

    let queryExec = Scholarship.find(query);

    // Sorting
    if (sort === 'deadline') {
      queryExec = queryExec.sort({ applicationDeadline: 1 });
    } else if (sort === 'grant-high') {
      queryExec = queryExec.sort({ 'financialBenefits.annualGrant': -1 });
    } else if (sort === 'grant-low') {
      queryExec = queryExec.sort({ 'financialBenefits.annualGrant': 1 });
    } else {
      queryExec = queryExec.sort({ createdAt: -1 });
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

// @desc    Multi-criteria Eligibility Checker
// @route   POST /api/scholarships/check-eligibility
// @access  Public
exports.checkEligibility = async (req, res, next) => {
  try {
    const { category, familyIncome, percentage, educationLevel, state } = req.body;

    const income = Number(familyIncome) || 0;
    const marks = Number(percentage) || 0;

    // Must be Scheduled Tribe (ST) for this dedicated tribal portal
    const isST = category === 'ST';

    const allSchemes = await Scholarship.find({ isActive: true });

    const results = allSchemes.map((scheme) => {
      const issues = [];

      if (!isST) {
        issues.push('Applicant must belong to the Scheduled Tribe (ST) category.');
      }

      if (income > scheme.eligibilityCriteria.maxIncomeLimit) {
        issues.push(
          `Annual family income (₹${income.toLocaleString()}) exceeds the scheme ceiling of ₹${scheme.eligibilityCriteria.maxIncomeLimit.toLocaleString()}.`
        );
      }

      if (marks < scheme.eligibilityCriteria.minPercentageRequired) {
        issues.push(
          `Academic score (${marks}%) is below the minimum eligibility threshold of ${scheme.eligibilityCriteria.minPercentageRequired}%.`
        );
      }

      if (educationLevel && scheme.educationLevel && scheme.educationLevel.length > 0) {
        const matchesLevel = scheme.educationLevel.some((lvl) =>
          lvl.toLowerCase().includes(educationLevel.toLowerCase()) ||
          educationLevel.toLowerCase().includes(lvl.toLowerCase())
        );
        if (!matchesLevel) {
          issues.push(`Scheme is designated for: ${scheme.educationLevel.join(', ')}.`);
        }
      }

      const isEligible = issues.length === 0;

      return {
        schemeId: scheme._id,
        name: scheme.name,
        code: scheme.code,
        category: scheme.category,
        annualGrant: scheme.financialBenefits.annualGrant,
        applicationDeadline: scheme.applicationDeadline,
        isEligible,
        reasons: issues,
      };
    });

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
