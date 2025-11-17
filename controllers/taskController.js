 const { tasks } = require('../data');

exports.getTasks = (req, res) => {
    if (req.user.role === 'admin') {
        return res.json(tasks);
    } 
    const userTasks = tasks.filter(task => task.assignedTo === req.user.id);
    res.json(userTasks);
};

exports.createTask = (req, res) => {
    const { title, description, assignedTo } = req.body;
    const newTask = { id: tasks.length + 1, title, description, assignedTo };
    tasks.push(newTask);
    res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'admin' && task.assignedTo !== req.user.id)
        return res.status(403).json({ message: 'Forbidden' });

    const { title, description, assignedTo } = req.body;
    if (title) task.title = title;
    if (description) task.description = description;
    if (assignedTo && req.user.role === 'admin') task.assignedTo = assignedTo;

    res.json(task);
};

exports.deleteTask = (req, res) => {
    const taskId = parseInt(req.params.id);
    const index = tasks.findIndex(t => t.id === taskId);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    tasks.splice(index, 1);
    res.json({ message: 'Task deleted' });
};
