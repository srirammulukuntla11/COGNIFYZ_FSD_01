
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// In-memory storage for submitted data (replace with database in production)
let submissions = [];

// Routes

// Home page - display form
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'Contact Form',
        message: null 
    });
});

// Handle form submission
app.post('/submit', (req, res) => {
    const { name, email, message } = req.body;
    
    // Simple validation
    if (!name || !email || !message) {
        return res.render('index', {
            title: 'Contact Form',
            message: 'All fields are required!'
        });
    }
    
    // Store submission
    const submission = {
        id: submissions.length + 1,
        name,
        email,
        message,
        date: new Date().toISOString()
    };
    
    submissions.push(submission);
    
    // Render success page with submitted data
    res.render('success', {
        title: 'Submission Successful',
        submission: submission
    });
});

// View all submissions (admin-like endpoint)
app.get('/submissions', (req, res) => {
    res.render('submissions', {
        title: 'All Submissions',
        submissions: submissions
    });
});

// API endpoint to get submissions as JSON
app.get('/api/submissions', (req, res) => {
    res.json(submissions);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`View submissions at http://localhost:${PORT}/submissions`);
});