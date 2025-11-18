import express from 'express';
import mongoose from 'mongoose';
import { config } from 'dotenv';
import { countryRouter } from './routes/country.routes.js';

config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/countries', countryRouter);

app.get('/', (req, res) => {
  res.send('<h1>Countries CRUD API (Express + Mongoose)</h1>');
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB ulandi');
    app.listen(PORT, () => {
      console.log(`Server ${PORT}-portda ishlamoqda`);
    });
  })
  .catch(err => {
    console.error('MongoDB ulanish xatosi:', err);
    process.exit(1);
  });

