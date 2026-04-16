const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/course/:courseId', async (req, res) => {
  const [rows] = await db.execute('SELECT * FROM Assignments WHERE course_id = ?', [req.params.courseId]);
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'instructor') return res.status(403).json({ message: 'Forbidden' });
  const { course_id, title, max_marks, due_date } = req.body;
  const [r] = await db.execute(
    'INSERT INTO Assignments (course_id, title, max_marks, due_date) VALUES (?, ?, ?, ?)',
    [course_id, title, max_marks, due_date]
  );
  res.status(201).json({ assignment_id: r.insertId });
});

module.exports = router;