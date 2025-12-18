// Import necessary libraries: Express for the server and CORS for allowing React (frontend) to access the API.
const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 5000; // Define the port number where the backend will run.

// --- Middleware Setup ---
// 1. Enable CORS (Cross-Origin Resource Sharing)
// This is crucial! It allows your React app running on a different port (usually 3000) to fetch data from this Node.js server (5000).
app.use(cors()); 

// 2. Enable Express to parse JSON data in request bodies (not strictly needed for a GET request, but good practice).
app.use(express.json());

// --- API Endpoint Definition ---
// Define a GET route (endpoint) at the path '/api/users'
app.get('/api/users', (req, res) => {
  // Dummy data (Example: a list of users) that the API will return.
  const users = [
    { id: 1, name: 'Alice Smith', role: 'Full Stack Developer' },
    { id: 2, name: 'Bob Johnson', role: 'UI/UX Designer' },
    { id: 3, name: 'Charlie Brown', role: 'Project Manager' }
  ];

  // Send the data back as a JSON response
  res.json({
    message: 'Backend API successfully running and sending data from Node.js!',
    data: users
  });
});

// --- Start the Server ---
// Make the app listen on the specified port.
app.listen(port, () => {
  console.log(`✅ Backend server running successfully!`);
  console.log(`Open in browser to verify: http://localhost:${port}/api/users`);
});