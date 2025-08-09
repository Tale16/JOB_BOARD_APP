require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const jobsRouter = require('./routes/jobs');
const applyRouter = require('./routes/apply');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/jobs', jobsRouter);
app.use('/apply', applyRouter);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/jobboard';

mongoose.connect(MONGO_URI)
  .then(()=> {
    console.log('Connected to MongoDB');
    app.listen(PORT, ()=> console.log('Server listening on port', PORT));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });
