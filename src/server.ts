import app from './app.js';
import { testConnection } from './models/index.js';

const PORT = process.env.PORT || 3000;

void testConnection();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
