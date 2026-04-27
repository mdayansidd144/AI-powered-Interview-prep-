require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const questionRoutes = require('./routes/questionRoutes');
const {protect} = require('./middlewares/authMiddleware');
const {generateInterviewQuestions,generateConceptExplanation} = require('./controllers/aiController');
const app = express();

// yaha pe middleware to cors handle krega
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Connect to MongoDB with error handling
connectDB().catch(err => {
  console.error('Failed to connect to MongoDB:', err);
  process.exit(1);
});

// middleware to parse json data
app.use(express.json());

// yaha pe hum apne routes ko define krenge
app.use('/api/auth', authRoutes);
app.use('/api/sessions',sessionRoutes);
app.use('/api/questions', questionRoutes);
// app.use('/api/ai/generate-questions',protect,generateInterviewQuestions);
// app.use('/api/ai/generate-explanation',protect,generateConceptExplanation);
app.post('/api/ai/generate-questions', protect, generateInterviewQuestions);
app.post('/api/ai/generate-explanation', protect, generateConceptExplanation);
// yaha pr serve uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads'),{}));

// start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});