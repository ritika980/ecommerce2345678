const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');

const logger = require('./middleware/loggerMiddleware');
const errorHandler = require('./middleware/errorMiddleware');

dotenv.config();

const startServer = async () => {
  const connected = await connectDB();

  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(logger);

  app.use('/api/auth', require('./routes/authRoutes'));
  app.use('/api/products', require('./routes/productRoutes'));

  app.get('/', (req, res) => {
    res.send('API Running');
  });

  app.use(errorHandler);

  const PORT = parseInt(process.env.PORT, 10) || 5000;

  const listenOnPort = (port) => {
    const server = app.listen(port, () => {
      console.log(`Server Running On Port ${port}`);
      if (!connected) {
        console.warn('Warning: Server started without a database connection. Some features may not work.');
      }
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${port} in use, trying ${port + 1}...`);
        listenOnPort(port + 1);
        return;
      }

      console.error(err);
      process.exit(1);
    });
  };

  listenOnPort(PORT);
};

startServer();