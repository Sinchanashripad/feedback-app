const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/feedbackDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schema
const Feedback = mongoose.model('Feedback', {
  name: String,
  message: String
});

// POST route
app.post('/feedback', async (req, res) => {
  const { name, message } = req.body;
  try {
    const feedback = new Feedback({ name, message });
    await feedback.save();
    res.status(200).send('Saved');
  } catch (err) {
    res.status(500).send('Error saving feedback');
  }
  const Feedback = mongoose.model('Feedback', {
  name: String,
  message: String
});
app.get('/feedbacks', async (req, res) => {
  const allFeedback = await Feedback.find();
  res.json(allFeedback);
});
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});