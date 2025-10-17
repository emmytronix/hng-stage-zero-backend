require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// GET /me endpoint
app.get('/me', async (req, res) => {
  try {
    // Fetch cat fact from external API
    const catFactResponse = await axios.get('https://catfact.ninja/fact', {
      timeout: 5000 // 5 second timeout
    });
    
    // Create response object
    const response = {
      status: 'success',
      user: {
        email: process.env.USER_EMAIL || 'emmanueludodirim4@gmail.com',
        name: process.env.USER_NAME || 'Emmanuel Udodirim',
        stack: process.env.USER_STACK || 'Node.js/Express'
      },
      timestamp: new Date().toISOString(), // Current UTC time in ISO 8601
      fact: catFactResponse.data.fact
    };
    
    // Send response
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(response);
  } catch (error) {
    console.error('Error fetching cat fact:', error.message);
    
    // Return error response with a fallback cat fact
    const response = {
      status: 'success',
      user: {
        email: process.env.USER_EMAIL || 'emmanueludodirim4@gmail.com',
        name: process.env.USER_NAME || 'Emmanuel Udodirim',
        stack: process.env.USER_STACK || 'Node.js/Express'
      },
      timestamp: new Date().toISOString(),
      fact: 'Unable to fetch cat fact. Did you know cats sleep for about 70% of their lives?'
    };
    
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(response);
  }
});

// Basic health check endpoint
app.get('/', (req, res) => {
  res.status(200).send('API is running. Try /me endpoint.');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});