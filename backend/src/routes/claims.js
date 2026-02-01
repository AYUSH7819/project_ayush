const express = require('express');
const Claim = require('../models/Claim');
const Deal = require('../models/Deal');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/', async (req, res) => {
  try {
    const { dealId } = req.body;
    if (!dealId) {
      return res.status(400).json({ success: false, message: 'dealId is required' });
    }

    const deal = await Deal.findById(dealId);
    if (!deal || !deal.isActive) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    if (deal.requiresVerification && !req.user.verified) {
      return res.status(403).json({
        success: false,
        message: 'This deal requires verification. Please complete verification to claim.',
      });
    }

    const userId = req.user._id || req.user.id;
    const existing = await Claim.findOne({ user: userId, deal: dealId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already claimed this deal' });
    }

    const claim = await Claim.create({ user: userId, deal: dealId });
    const populated = await Claim.findById(claim._id).populate('deal', 'title category partnerName').lean();
    res.status(201).json({
      success: true,
      claim: {
        ...populated,
        id: populated._id,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message || 'Failed to claim deal' });
  }
});

router.get('/me', async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const claims = await Claim.find({ user: userId })
      .populate('deal', 'title description category partnerName benefitSummary')
      .sort({ createdAt: -1 })
      .lean();

    const list = claims.map((c) => ({
      ...c,
      id: c._id,
      deal: c.deal ? { ...c.deal, id: c.deal._id } : null,
    }));

    res.json({ success: true, claims: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message || 'Failed to fetch claims' });
  }
});

module.exports = router;
