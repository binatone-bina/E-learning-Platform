const router = require('express').Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/mine', auth, async (req, res) => {
  const [rows] = await db.execute(
    'SELECT cert.*, c.title AS course_title FROM Certificates cert JOIN Courses c ON cert.course_id = c.course_id WHERE cert.user_id = ?',
    [req.user.user_id]
  );
  //hardcoded pass
  const data = rows.map((c) => ({
    ...c,
    grade: 'Pass',
  }));

  res.json(rows);
});

module.exports = router;