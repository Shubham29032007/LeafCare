import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

// Load environment variables from root .env if present
dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic health check endpoint to verify the server is running
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'leafcare-server' });
});

app.listen(PORT, () => {
  console.log(`LeafCare server listening on http://localhost:${PORT}`);
});
