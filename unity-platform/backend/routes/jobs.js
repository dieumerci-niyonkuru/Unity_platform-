const express = require('express');
const { sequelize } = require('../config/database');

const router = express.Router();

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const [jobs] = await sequelize.query(`
      SELECT * FROM jobs 
      WHERE is_active = true AND (expiry_date IS NULL OR expiry_date > CURDATE())
      ORDER BY created_at DESC
    `);

    res.json({
      success: true,
      data: jobs,
      count: jobs.length
    });
  } catch (error) {
    console.error('Jobs fetch error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching jobs' 
    });
  }
});

// Get job by ID
router.get('/:id', async (req, res) => {
  try {
    const [jobs] = await sequelize.query(`
      SELECT j.*, 
             u.name as employer_name,
             u.email as employer_email
      FROM jobs j
      LEFT JOIN users u ON j.employer_id = u.id
      WHERE j.id = ? AND j.is_active = true
    `, {
      replacements: [req.params.id]
    });

    if (jobs.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Job not found' 
      });
    }

    res.json({
      success: true,
      data: jobs[0]
    });
  } catch (error) {
    console.error('Job fetch error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching job' 
    });
  }
});

module.exports = router;