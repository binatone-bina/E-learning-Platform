const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/course/:courseId', async (req, res) => {
  const [rows] = await db.execute('SELECT * FROM Lessons WHERE course_id = ?', [req.params.courseId]);
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'instructor') return res.status(403).json({ message: 'Forbidden' });
  const { course_id, title, video_url, duration } = req.body;
  const [r] = await db.execute(
    'INSERT INTO Lessons (course_id, title, video_url, duration) VALUES (?, ?, ?, ?)',
    [course_id, title, video_url, duration]
  );
  res.status(201).json({ lesson_id: r.insertId });
});

module.exports = router;