const { pool } = require('../config/database');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
exports.getAllJobs = async (req, res) => {
  try {
    const { type, remote, search, skills, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT j.*, u.name as employer_name, u.email as employer_email 
      FROM jobs j 
      LEFT JOIN users u ON j.employer_id = u.id 
      WHERE j.is_active = TRUE AND j.expiry_date >= CURDATE()
    `;
    let countQuery = 'SELECT COUNT(*) as total FROM jobs WHERE is_active = TRUE AND expiry_date >= CURDATE()';
    const params = [];
    const countParams = [];

    // Add filters
    if (type && type !== 'All') {
      query += ' AND j.type = ?';
      countQuery += ' AND type = ?';
      params.push(type);
      countParams.push(type);
    }

    if (remote && remote !== 'All') {
      query += ' AND j.remote = ?';
      countQuery += ' AND remote = ?';
      params.push(remote);
      countParams.push(remote);
    }

    if (search) {
      query += ' AND (MATCH(j.title, j.description, j.company) AGAINST(? IN NATURAL LANGUAGE MODE))';
      countQuery += ' AND (MATCH(title, description, company) AGAINST(? IN NATURAL LANGUAGE MODE))';
      params.push(search);
      countParams.push(search);
    }

    if (skills) {
      const skillList = skills.split(',').map(skill => skill.trim());
      query += ` AND j.id IN (
        SELECT DISTINCT job_id FROM job_skills WHERE skill IN (?)
      )`;
      countQuery += ` AND id IN (
        SELECT DISTINCT job_id FROM job_skills WHERE skill IN (?)
      )`;
      params.push(skillList);
      countParams.push(skillList);
    }

    // Add sorting and pagination
    query += ' ORDER BY j.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    // Execute queries
    const [jobs] = await pool.execute(query, params);
    const [countResult] = await pool.execute(countQuery, countParams);
    const total = countResult[0].total;

    // Parse JSON fields and get skills
    const parsedJobs = await Promise.all(jobs.map(async (job) => {
      // Get skills from job_skills table
      const [jobSkills] = await pool.execute(
        'SELECT skill FROM job_skills WHERE job_id = ?',
        [job.id]
      );

      return {
        ...job,
        skills: jobSkills.map(js => js.skill),
        requirements: job.requirements ? JSON.parse(job.requirements) : [],
        responsibilities: job.responsibilities ? JSON.parse(job.responsibilities) : [],
        benefits: job.benefits ? JSON.parse(job.benefits) : []
      };
    }));

    res.status(200).json({
      success: true,
      count: parsedJobs.length,
      total,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        limit: parseInt(limit)
      },
      data: parsedJobs
    });

  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching jobs'
    });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
exports.getJob = async (req, res) => {
  try {
    const jobId = req.params.id;

    // Get job with employer info
    const [jobs] = await pool.execute(
      `SELECT j.*, u.name as employer_name, u.email as employer_email, u.phone as employer_phone 
       FROM jobs j 
       LEFT JOIN users u ON j.employer_id = u.id 
       WHERE j.id = ? AND j.is_active = TRUE`,
      [jobId]
    );

    if (jobs.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Get skills from job_skills table
    const [jobSkills] = await pool.execute(
      'SELECT skill FROM job_skills WHERE job_id = ?',
      [jobId]
    );

    const job = jobs[0];
    const parsedJob = {
      ...job,
      skills: jobSkills.map(js => js.skill),
      requirements: job.requirements ? JSON.parse(job.requirements) : [],
      responsibilities: job.responsibilities ? JSON.parse(job.responsibilities) : [],
      benefits: job.benefits ? JSON.parse(job.benefits) : []
    };

    res.status(200).json({
      success: true,
      data: parsedJob
    });

  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching job'
    });
  }
};

// @desc    Create job
// @route   POST /api/jobs
// @access  Private
exports.createJob = async (req, res) => {
  try {
    const { 
      title, description, company, location, type, remote, 
      salary_min, salary_max, skills, requirements, responsibilities, benefits, expiry_date 
    } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO jobs (title, description, company, location, type, remote, salary_min, salary_max, skills, requirements, responsibilities, benefits, employer_id, expiry_date) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title, description, company, location, type, remote, 
        salary_min, salary_max, 
        JSON.stringify(skills || []), 
        JSON.stringify(requirements || []), 
        JSON.stringify(responsibilities || []), 
        JSON.stringify(benefits || []), 
        req.user.id, 
        expiry_date
      ]
    );

    // Insert skills into job_skills table
    if (skills && skills.length > 0) {
      const skillInserts = skills.map(skill => 
        pool.execute('INSERT INTO job_skills (job_id, skill) VALUES (?, ?)', [result.insertId, skill])
      );
      await Promise.all(skillInserts);
    }

    // Get created job
    const [jobs] = await pool.execute(
      'SELECT * FROM jobs WHERE id = ?',
      [result.insertId]
    );

    // Get skills for response
    const [jobSkills] = await pool.execute(
      'SELECT skill FROM job_skills WHERE job_id = ?',
      [result.insertId]
    );

    const job = jobs[0];
    const parsedJob = {
      ...job,
      skills: jobSkills.map(js => js.skill),
      requirements: job.requirements ? JSON.parse(job.requirements) : [],
      responsibilities: job.responsibilities ? JSON.parse(job.responsibilities) : [],
      benefits: job.benefits ? JSON.parse(job.benefits) : []
    };

    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      data: parsedJob
    });

  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating job'
    });
  }
};