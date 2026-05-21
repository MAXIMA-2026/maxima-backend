import express from 'express';
import { testConnection } from './models/index.js';
import router from './routers/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', router);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

void testConnection();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
