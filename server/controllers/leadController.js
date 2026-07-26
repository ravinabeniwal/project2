import Lead from '../models/Lead.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc   Create a new lead from the public landing page form
// @route  POST /api/leads
// @access Public
export const createLead = asyncHandler(async (req, res) => {
  const { name, email, budget, message } = req.body;
  const lead = await Lead.create({ name, email, budget, message });
  res.status(201).json({ success: true, message: 'Lead submitted successfully', data: lead });
});

// @desc   List leads for the admin desk, with optional name/email search
// @route  GET /api/leads
// @access Public (Task A has no auth — see Task B for locking this down)
export const getLeads = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const filter = {};

  if (search) {
    const regex = new RegExp(search, 'i');
    filter.$or = [{ name: regex }, { email: regex }];
  }

  const leads = await Lead.find(filter).sort({ createdAt: -1 });

  // Stats are computed against the full collection, not the filtered
  // result, so the dashboard cards stay stable while someone searches.
  const [total, newCount, contacted, closed] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: 'New' }),
    Lead.countDocuments({ status: 'Contacted' }),
    Lead.countDocuments({ status: 'Closed' }),
  ]);

  res.status(200).json({
    success: true,
    count: leads.length,
    stats: { total, new: newCount, contacted, closed },
    data: leads,
  });
});

// @desc   Update a lead's status (New / Contacted / Closed)
// @route  PUT /api/leads/:id
// @access Public (Task A has no auth — see Task B for locking this down)
export const updateLeadStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  lead.status = status;
  await lead.save();

  res.status(200).json({ success: true, message: 'Status updated', data: lead });
});
