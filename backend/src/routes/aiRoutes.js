const express = require('express');
const controller = require('../controllers/aiController');

const router = express.Router();

router.post('/continue', controller.continueStory);
router.post('/improve', controller.improveWriting);
router.post('/tone', controller.changeTone);
router.post('/ideas', controller.generateIdea);

module.exports = router;
