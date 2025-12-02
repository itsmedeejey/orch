import express from 'express';
import bodyParser from 'body-parser';
const app = express();
app.use(bodyParser.json());
app.get('/health', (req, res) => res.json({ ok: true }));
export default app;
