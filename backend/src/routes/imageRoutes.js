const express = require('express');
const { searchImages } = require('../controllers/imageController');

const router = express.Router();

router.get('/search', searchImages);

module.exports = router;
