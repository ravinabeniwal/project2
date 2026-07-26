import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import leadRoutes from './routes/leadRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'LeadDesk Mini API is running' });
});

app.use('/api/leads', leadRoutes);

app.use(notFound);
app.use(errorHandler);

// Last line of defense: log unexpected promise rejections instead of
// letting the process die silently in production.
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled rejection: ${err.message}`);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`LeadDesk Mini API listening on port ${PORT}`));
