import express from 'express';
import bodyParser from 'body-parser';
import router from './routes/index';

const app = express();
app.use(express.json());

app.use(bodyParser.json());

app.use('/api/v1', router);

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

export default app;