const express = require('express');
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');
const taskController = require('../controllers/taskController');

router.get('/', verifyToken, taskController.getTasks);
router.post('/', verifyToken, verifyAdmin, taskController.createTask);
router.put('/:id', verifyToken, taskController.updateTask);
router.delete('/:id', verifyToken, verifyAdmin, taskController.deleteTask);

module.exports = router;
