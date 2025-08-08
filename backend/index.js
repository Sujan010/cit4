import express from 'express';
import authRoutes from './routes/auth.js';
import issueRoutes from './routes/issues.js';
import db from './db.js';


import cors from 'cors';

const app = express();
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());



const PORT = process.env.PORT || 5000;



// ✅ Add this line:
app.get('/', (req, res) => {
  res.send('Community Issue Tracker backend is running 🚀');
});

app.use('/api/auth', authRoutes);
app.use('/api/issues', issueRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
