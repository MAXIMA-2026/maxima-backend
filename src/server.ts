import app from './app.js';
import { testConnection } from './models/index.js';
import { connectRedis } from './config/redis.config.js';

const PORT = process.env.PORT || 3000;

void testConnection();
void connectRedis();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
