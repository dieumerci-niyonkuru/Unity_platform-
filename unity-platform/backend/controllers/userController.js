const { pool } = require('../config/database');

// @desc    Get all users
// @route   GET /api/users
// @access  Private
exports.getUsers = async (req, res) => {
  try {
    const { user_type, search, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT id, name, email, user_type, location, bio, skills, avatar, created_at 
      FROM users 
      WHERE is_active = TRUE
    `;
    let countQuery = 'SELECT COUNT(*) as total FROM users WHERE is_active = TRUE';
    const params = [];
    const countParams = [];

    if (user_type && user_type !== 'All') {
      query += ' AND user_type = ?';
      countQuery += ' AND user_type = ?';
      params.push(user_type);
      countParams.push(user_type);
    }

    if (search) {
      query += ' AND (name LIKE ? OR bio LIKE ? OR skills LIKE ?)';
      countQuery += ' AND (name LIKE ? OR bio LIKE ? OR skills LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
      countParams.push(searchTerm, searchTerm, searchTerm);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [users] = await pool.execute(query, params);
    const [countResult] = await pool.execute(countQuery, countParams);
    const total = countResult[0].total;

    const parsedUsers = users.map(user => ({
      ...user,
      skills: user.skills ? JSON.parse(user.skills) : []
    }));

    res.status(200).json({
      success: true,
      count: parsedUsers.length,
      total,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        limit: parseInt(limit)
      },
      data: parsedUsers
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching users'
    });
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private
exports.getUser = async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, name, email, user_type, location, bio, skills, avatar, phone, website, experience, created_at FROM users WHERE id = ? AND is_active = TRUE',
      [req.params.id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];
    const parsedUser = {
      ...user,
      skills: user.skills ? JSON.parse(user.skills) : []
    };

    res.status(200).json({
      success: true,
      data: parsedUser
    });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching user'
    });
  }
};