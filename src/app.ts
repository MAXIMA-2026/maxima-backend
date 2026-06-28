import express from 'express';
import router from './routers/index.js';

const app = express();

app.use(express.json());
app.use('/api', router);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

export default app;
