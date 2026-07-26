import mongoose from 'mongoose';

export const BUDGET_OPTIONS = ['<$1k', '$1k-$5k', '$5k-$10k', '$10k-$25k', '$25k+'];
export const STATUS_OPTIONS = ['New', 'Contacted', 'Closed'];

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    budget: {
      type: String,
      required: [true, 'Budget range is required'],
      enum: { values: BUDGET_OPTIONS, message: 'Please select a valid budget range' },
    },
    message: {
      type: String,
      required: [true, 'Project message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },
    status: {
      type: String,
      enum: { values: STATUS_OPTIONS, message: 'Status must be New, Contacted, or Closed' },
      default: 'New',
    },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

// Backs the admin search bar (name / email lookups).
leadSchema.index({ name: 'text', email: 'text' });

export default mongoose.model('Lead', leadSchema);
