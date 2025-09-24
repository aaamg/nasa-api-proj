import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import neoRoutes from './routes/neoRoutes';
import docsRoutes from './routes/docsRoutes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8888;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.get('/', (_req, res) => {
  res.send('Yes, I am working! 🚀 ');
});

app.use('/api', neoRoutes);
app.use('/api', docsRoutes);

// server start
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});