const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Deal title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Deal description is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['cloud', 'marketing', 'analytics', 'productivity', 'development', 'other'],
      lowercase: true,
    },
    partnerName: {
      type: String,
      required: [true, 'Partner name is required'],
      trim: true,
    },
    partnerLogo: {
      type: String,
      trim: true,
    },
    benefitSummary: {
      type: String,
      trim: true,
    },
    eligibilityConditions: {
      type: String,
      default: '',
    },
    requiresVerification: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    validUntil: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

dealSchema.index({ category: 1 });
dealSchema.index({ requiresVerification: 1 });
dealSchema.index({ isActive: 1 });
dealSchema.index({ title: 'text', description: 'text' }, { sparse: true });

module.exports = mongoose.model('Deal', dealSchema);
