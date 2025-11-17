const express = require('express');
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');

router.get('/', verifyToken, verifyAdmin, userController.getAllUsers);

module.exports = router;
