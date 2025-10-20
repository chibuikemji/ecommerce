const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Middleware to parse form data and serve static files
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
app.use(express.static(path.join(__dirname))); // Serve static files like HTML, CSS

// Handle contact form submission
app.post('/submit-form', (req, res) => {
    console.log('Contact form submission received:');
    console.log(req.body); // The form data (name, email, subject, message)
    // In a real application, you would save this to a database.
    res.send('<h1>Thank you for your message! We will get back to you shortly.</h1><a href="/contact.html">Go Back</a>');
});

// Handle newsletter subscription
app.post('/subscribe-newsletter', (req, res) => {
    console.log('Newsletter subscription received:');
    console.log(req.body); // The form data (email)
    // In a real application, you would save this email to a mailing list.
    res.send('<h1>Thank you for subscribing to our newsletter!</h1><a href="/">Go Back</a>');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});