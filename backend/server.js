const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',         require('./routes/auth'));
app.use('/api/courses',      require('./routes/courses'));
app.use('/api/lessons',      require('./routes/lessons'));
app.use('/api/enrollments',  require('./routes/enrollments'));
app.use('/api/assignments',  require('./routes/assignments'));
app.use('/api/submissions',  require('./routes/submissions'));
app.use('/api/quizzes',      require('./routes/quizzes'));
app.use('/api/quiz-results', require('./routes/quizResults'));
app.use('/api/certificates', require('./routes/certificates'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));