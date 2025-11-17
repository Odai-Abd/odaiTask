 const { users } = require('../data');

exports.getAllUsers = (req, res) => {
    const usersWithoutPassword = users.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role
    }));
    res.json(usersWithoutPassword);
};
