import express from 'express';
import routes from './routes/index.js';
import { errorHandler } from './middleware/index.js';

const app = express();

app.use(express.json());

app.use(routes);
app.use(errorHandler);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

export default app;
