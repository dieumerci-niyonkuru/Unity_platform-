const express = require('express');
const { sequelize } = require('../config/database');

const router = express.Router();

// Get all businesses
router.get('/', async (req, res) => {
  try {
    const [businesses] = await sequelize.query(`
      SELECT * FROM businesses WHERE is_active = true
      ORDER BY rating DESC, created_at DESC
    `);

    res.json({
      success: true,
      data: businesses,
      count: businesses.length
    });
  } catch (error) {
    console.error('Businesses fetch error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching businesses' 
    });
  }
});

// Get business by ID
router.get('/:id', async (req, res) => {
  try {
    const [businesses] = await sequelize.query(`
      SELECT b.*, 
             u.name as owner_name,
             u.email as owner_email
      FROM businesses b
      LEFT JOIN users u ON b.owner_id = u.id
      WHERE b.id = ? AND b.is_active = true
    `, {
      replacements: [req.params.id]
    });

    if (businesses.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Business not found' 
      });
    }

    res.json({
      success: true,
      data: businesses[0]
    });
  } catch (error) {
    console.error('Business fetch error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching business' 
    });
  }
});

module.exports = router;