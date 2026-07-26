import express from 'express';
import { createLead, getLeads, updateLeadStatus } from '../controllers/leadController.js';
import { validateCreateLead, validateStatusUpdate, validateGetLeads } from '../middleware/validateLead.js';

const router = express.Router();

router.post('/', validateCreateLead, createLead);
router.get('/', validateGetLeads, getLeads);
router.put('/:id', validateStatusUpdate, updateLeadStatus);

export default router;
