const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const { quiz_id, score } = req.body;
  const [r] = await db.execute(
    'INSERT INTO Quiz_Results (quiz_id, user_id, score) VALUES (?, ?, ?)',
    [quiz_id, req.user.user_id, score]
  );
  res.status(201).json({ result_id: r.insertId });
});

router.get('/mine', auth, async (req, res) => {
  const [rows] = await db.execute(
    'SELECT qr.*, q.total_marks, c.title AS course_title FROM Quiz_Results qr JOIN Quizzes q ON qr.quiz_id = q.quiz_id JOIN Courses c ON q.course_id = c.course_id WHERE qr.user_id = ?',
    [req.user.user_id]
  );
  res.json(rows);
});

module.exports = router;