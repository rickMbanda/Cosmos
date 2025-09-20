

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const routes = require('./routes');
const app = express();
app.use(cors());
app.use(express.json());

// Replace with your MongoDB connection string
const mongoURI = 'mongodb+srv://mbandaquicksilver:Quicksilver20088@corenova.lu0uigo.mongodb.net/?retryWrites=true&w=majority&appName=CoreNova'; // For local


mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.error('MongoDB connection error:', err));


app.use('/api', routes);

app.get('/', (req, res) => {
  res.send('CoreNova backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


