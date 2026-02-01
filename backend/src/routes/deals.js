const express = require('express');
const Deal = require('../models/Deal');
const Claim = require('../models/Claim');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', optionalAuth, async (req, res) => {
  try {
    const { category, access, search, page = 1, limit = 12 } = req.query;
    const query = { isActive: true };

    if (category && category !== 'all') query.category = category;
    if (access === 'locked') query.requiresVerification = true;
    if (access === 'unlocked') query.requiresVerification = false;

    if (search && search.trim()) {
      const term = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.$or = [
        { title: new RegExp(term, 'i') },
        { description: new RegExp(term, 'i') },
        { partnerName: new RegExp(term, 'i') },
      ];
    }

    const skip = (Math.max(1, parseInt(page, 10)) - 1) * Math.min(50, Math.max(1, parseInt(limit, 10)));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10)));

    const [deals, total] = await Promise.all([
      Deal.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
      Deal.countDocuments(query),
    ]);

    const userId = req.user ? (req.user._id || req.user.id) : null;
    let claimedIds = [];
    if (userId) {
      const claims = await Claim.find({ user: userId }).select('deal').lean();
      claimedIds = claims.map((c) => c.deal.toString());
    }

    const dealsWithMeta = deals.map((d) => ({
      ...d,
      id: d._id,
      isLocked: d.requiresVerification,
      claimed: claimedIds.includes(d._id.toString()),
    }));

    res.json({
      success: true,
      deals: dealsWithMeta,
      pagination: { page: parseInt(page, 10), limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message || 'Failed to fetch deals' });
  }
});

router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id).lean();
    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }
    if (!deal.isActive) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    let claimed = false;
    if (req.user) {
      const userId = req.user._id || req.user.id;
      const claim = await Claim.findOne({ user: userId, deal: deal._id }).lean();
      claimed = !!claim;
    }

    res.json({
      success: true,
      deal: {
        ...deal,
        id: deal._id,
        isLocked: deal.requiresVerification,
        claimed,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message || 'Failed to fetch deal' });
  }
});

module.exports = router;
