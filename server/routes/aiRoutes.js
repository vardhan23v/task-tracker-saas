const express = require('express');
const router = express.Router();
const { chatWithAI, generateSubtasks, autoCategorize } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/chat', protect, chatWithAI);
router.post('/breakdown', protect, generateSubtasks);
router.post('/categorize', protect, autoCategorize);

module.exports = router;
