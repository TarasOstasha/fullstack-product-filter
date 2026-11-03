import http from 'http';
import app from './app.js';
import sequelize from './config/config.js';

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

try {
  await sequelize.authenticate();
  console.log('Database connection has been established successfully.');
  server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
} catch (error) {
  console.error('Unable to connect to the database:', error);
  process.exit(1);
}
