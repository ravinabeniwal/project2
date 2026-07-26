import { body, query, param, validationResult } from 'express-validator';
import { BUDGET_OPTIONS, STATUS_OPTIONS } from '../models/Lead.js';

// Collects express-validator results and returns a single, consistent
// JSON error shape the frontend can map back onto individual fields.
export const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

export const validateCreateLead = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('budget')
    .trim()
    .notEmpty().withMessage('Budget range is required')
    .isIn(BUDGET_OPTIONS).withMessage('Please select a valid budget range'),
  body('message')
    .trim()
    .notEmpty().withMessage('Project message is required')
    .isLength({ min: 10, max: 1000 }).withMessage('Message must be 10-1000 characters'),
  handleValidation,
];

export const validateStatusUpdate = [
  param('id').isMongoId().withMessage('Invalid lead ID'),
  body('status')
    .trim()
    .notEmpty().withMessage('Status is required')
    .isIn(STATUS_OPTIONS).withMessage(`Status must be one of: ${STATUS_OPTIONS.join(', ')}`),
  handleValidation,
];

export const validateGetLeads = [
  query('search').optional().trim().isLength({ max: 100 }).withMessage('Search term too long'),
  handleValidation,
];
