const router = require('express').Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM categories ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error('Categories error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
