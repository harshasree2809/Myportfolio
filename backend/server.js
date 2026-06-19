const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const Contact = require('./Contact.js');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors()); // Allows cross-origin requests
app.use(express.json()); // Allows us to accept JSON data in the request body

// --- API Routes ---
// @route   POST /api/contact
// @desc    Save a contact form message
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Simple validation
    if (!name || !email || !message) {
      return res.status(400).json({ msg: 'Please enter all fields.' });
    }

    const newContact = new Contact({
      name,
      email,
      message,
    });

    await newContact.save();
    res.status(201).json({ msg: 'Message sent successfully!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Start the server
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));