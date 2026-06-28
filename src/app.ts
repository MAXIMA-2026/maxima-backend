import express, { type Request } from 'express';
import morgan from 'morgan';
import router from './routers/index.js';

const app = express();
const isTest = process.env.NODE_ENV === 'test';

if (process.env.TRUST_PROXY === '1') {
  app.set('trust proxy', 1);
}

morgan.token('path', (req: Request) => req.path);

if (!isTest) {
  app.use(morgan(':remote-addr :method :path :status :res[content-length] - :response-time ms ":user-agent"'));
}

app.use(express.json());
app.use('/api', router);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

export default app;
