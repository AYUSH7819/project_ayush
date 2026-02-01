require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Deal = require('./models/Deal');
const connectDB = require('./config/db');

const deals = [
  {
    title: 'Free tier cloud credits',
    description: 'Get $500 in cloud credits for your first year. Perfect for hosting, databases, and serverless. No credit card required for trial.',
    category: 'cloud',
    partnerName: 'CloudStart',
    benefitSummary: '$500 credits, 12 months',
    eligibilityConditions: 'First-time users only. Startup or side project.',
    requiresVerification: false,
    isActive: true,
  },
  {
    title: 'Pro marketing suite',
    description: 'Full access to email campaigns, landing pages, and analytics. Unlimited contacts for teams under 5.',
    category: 'marketing',
    partnerName: 'GrowthLab',
    benefitSummary: 'Pro plan at 50% off for 6 months',
    eligibilityConditions: 'Early-stage startup. Company email preferred.',
    requiresVerification: true,
    isActive: true,
  },
  {
    title: 'Analytics dashboard',
    description: 'Track product usage, funnels, and retention. Export to BigQuery or warehouse. Up to 1M events/month free.',
    category: 'analytics',
    partnerName: 'DataForge',
    benefitSummary: '1M events/month free, 12 months',
    eligibilityConditions: 'B2B or B2C product. No agency use.',
    requiresVerification: false,
    isActive: true,
  },
  {
    title: 'Team productivity bundle',
    description: 'Tasks, docs, and chat in one place. Up to 10 seats free. Integrations with GitHub and Figma.',
    category: 'productivity',
    partnerName: 'FlowSpace',
    benefitSummary: '10 seats free, 6 months',
    eligibilityConditions: 'Teams of 2–10. No enterprise.',
    requiresVerification: false,
    isActive: true,
  },
  {
    title: 'CI/CD and deployment',
    description: 'Unlimited private repos, 3000 build minutes/month, and deploy previews. Great for indie hackers.',
    category: 'development',
    partnerName: 'DevHub',
    benefitSummary: 'Pro features for 12 months',
    eligibilityConditions: 'Solo or small team. Open source welcome.',
    requiresVerification: false,
    isActive: true,
  },
  {
    title: 'Premium support package',
    description: 'Dedicated support and onboarding for our platform. Usually reserved for enterprise. Limited spots.',
    category: 'other',
    partnerName: 'SupportPro',
    benefitSummary: 'Dedicated support, 3 months',
    eligibilityConditions: 'Verified startup. Application required.',
    requiresVerification: true,
    isActive: true,
  },
];

async function seed() {
  await connectDB();
  const existing = await Deal.countDocuments();
  if (existing > 0) {
    console.log('Deals already exist. Skipping seed.');
    process.exit(0);
    return;
  }
  await Deal.insertMany(deals);
  console.log(`Inserted ${deals.length} deals.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
