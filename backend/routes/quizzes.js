const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/course/:courseId', async (req, res) => {
  const [rows] = await db.execute('SELECT * FROM Quizzes WHERE course_id = ?', [req.params.courseId]);
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'instructor') return res.status(403).json({ message: 'Forbidden' });
  const { course_id, total_marks } = req.body;
  const [r] = await db.execute('INSERT INTO Quizzes (course_id, total_marks) VALUES (?, ?)', [course_id, total_marks]);
  res.status(201).json({ quiz_id: r.insertId });
});

module.exports = router;