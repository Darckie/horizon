const express = require('express');
const controller = require('../controllers/storyController');

const router = express.Router();

router.post('/', controller.createStory);
router.get('/', controller.getStories);
router.get('/:id', controller.getStoryById);
router.put('/:id', controller.updateStory);
router.delete('/:id', controller.deleteStory);

module.exports = router;
