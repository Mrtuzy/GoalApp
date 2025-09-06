import express from 'express';
import dotenv from 'dotenv';
import colors from "colors";
dotenv.config({path: '../.env'});
import goalsRouter from './routes/goalRoutes.js';
import usersRouter from './routes/userRoutes.js';
import errorHandler from './middlewares/errorHandler.js';
import connectDB from './config/db.js';

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

connectDB();
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

//Routes
app.use('/api/goals', goalsRouter);
app.use('/api/users', usersRouter);

app.use(errorHandler);
app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});
