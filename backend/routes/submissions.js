const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const { assignment_id, marks_obtained } = req.body;
  const [r] = await db.execute(
    'INSERT INTO Submissions (assignment_id, user_id, marks_obtained, submit_date) VALUES (?, ?, ?, CURDATE())',
    [assignment_id, req.user.user_id, marks_obtained]
  );
  res.status(201).json({ submission_id: r.insertId });
});

router.get('/assignment/:assignmentId', auth, async (req, res) => {
  const [rows] = await db.execute(
    'SELECT s.*, u.name FROM Submissions s JOIN Users u ON s.user_id = u.user_id WHERE s.assignment_id = ?',
    [req.params.assignmentId]
  );
  res.json(rows);
});

module.exports = router;