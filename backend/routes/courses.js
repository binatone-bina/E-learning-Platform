const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Get all courses
router.get('/', async (req, res) => {
  const [rows] = await db.execute(`
    SELECT c.*, u.name AS instructor_name,
      COUNT(DISTINCT e.user_id) AS enrolled_count
    FROM Courses c
    JOIN Users u ON c.instructor_id = u.user_id
    LEFT JOIN Enrollments e ON c.course_id = e.course_id
    GROUP BY c.course_id
  `);
  res.json(rows);
});

// Get single course with lessons
router.get('/:id', async (req, res) => {
  const [course] = await db.execute(
    'SELECT c.*, u.name AS instructor_name FROM Courses c JOIN Users u ON c.instructor_id = u.user_id WHERE c.course_id = ?',
    [req.params.id]
  );
  const [lessons] = await db.execute('SELECT * FROM Lessons WHERE course_id = ?', [req.params.id]);
  if (!course.length) return res.status(404).json({ message: 'Not found' });
  res.json({ ...course[0], lessons });
});

// Create course (instructor only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'instructor') return res.status(403).json({ message: 'Forbidden' });
  const { title, description, category, price } = req.body;
  const [result] = await db.execute(
    'INSERT INTO Courses (title, description, category, instructor_id, price, created_at) VALUES (?, ?, ?, ?, ?, CURDATE())',
    [title, description, category, req.user.user_id, price || 0]
  );
  res.status(201).json({ message: 'Course created', course_id: result.insertId });
});

// Delete course
router.delete('/:id', auth, async (req, res) => {
  await db.execute('DELETE FROM Courses WHERE course_id = ? AND instructor_id = ?', [req.params.id, req.user.user_id]);
  res.json({ message: 'Deleted' });
});

module.exports = router;