const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Enroll in a course
router.post('/', auth, async (req, res) => {
  const { course_id } = req.body;
  try {
    await db.execute(
      'INSERT INTO Enrollments (user_id, course_id, enroll_date, progress_percent) VALUES (?, ?, CURDATE(), 0)',
      [req.user.user_id, course_id]
    );
    res.status(201).json({ message: 'Enrolled successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Already enrolled or error' });
  }
});

// Get my enrollments
router.get('/mine', auth, async (req, res) => {
  const [rows] = await db.execute(`
    SELECT e.*, c.title, c.category, c.description, u.name AS instructor_name
    FROM Enrollments e
    JOIN Courses c ON e.course_id = c.course_id
    JOIN Users u ON c.instructor_id = u.user_id
    WHERE e.user_id = ?
  `, [req.user.user_id]);
  res.json(rows);
});

// Update progress
router.put('/:id/progress', auth, async (req, res) => {
  const { progress_percent } = req.body;
  await db.execute(
    'UPDATE Enrollments SET progress_percent = ? WHERE enrollment_id = ? AND user_id = ?',
    [progress_percent, req.params.id, req.user.user_id]
  );
  // Auto-generate certificate if 100%
  if (progress_percent >= 100) {
    const [enr] = await db.execute('SELECT * FROM Enrollments WHERE enrollment_id = ?', [req.params.id]);
    if (enr.length) {
      await db.execute(
        'INSERT IGNORE INTO Certificates (user_id, course_id, issue_date) VALUES (?, ?, CURDATE())',
        [req.user.user_id, enr[0].course_id]
      );
    }
  }
  res.json({ message: 'Progress updated' });
});

module.exports = router;