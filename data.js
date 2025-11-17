 const bcrypt = require('bcryptjs');

 const users = [
    {
        id: 1,
        name: 'Admin',
        email: 'odai@gmail.com',
        role: 'admin',
        password: bcrypt.hashSync('admin123', 10)
    },
 
];

const tasks = [
    {
        id: 1,
        title: ' Task 1',
        description: ' first task',
        assignedTo: 2 
    },
  
];

module.exports = { users, tasks };
