

// 1. IMPORT REQUIRED PACKAGES

require('dotenv').config();

const express = require('express');
const path = require('path');

// 2. CREATE EXPRESS APPLICATION
const app = express();

const PORT = process.env.PORT || 3000;

// 3. MIDDLEWARE

// Read submitted HTML form data
app.use(express.urlencoded({ extended: true }));

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));



// 4. LAB 2: FIRST ROUTES


// GET / - Welcome page
app.get('/', (req, res) => {
    res.send('<h1>Welcome to My First Express Server!</h1>');
});


// GET /about - About page
app.get('/about', (req, res) => {
    res.send(`
        <h1>About Me</h1>
        <p>My name is Your Name. I am a student learning Node.js and Express.js.</p>
    `);
});


// GET /students/:id - Student route
app.get('/students/:id', (req, res) => {

    const studentId = req.params.id;

    res.send(`<h1>Student ID: ${studentId}</h1>`);

});


// GET /search - Search route
app.get('/search', (req, res) => {

    const searchValue = req.query.q;

    res.send(`<h1>Search value: ${searchValue || 'Nothing searched'}</h1>`);

});


// GET /api/info - Return JSON information
app.get('/api/info', (req, res) => {

    res.json({
        name: 'Your Name',
        registrationNumber: 'Your Registration Number',
        moduleCode: 'Your Module Code'
    });

});

// 5. LAB 3: CONTACT FORM

// GET /contact - Display contact form
app.get('/contact', (req, res) => {

    res.sendFile(path.join(__dirname, 'public', 'contact.html'));

});

// POST /contact - Receive contact form data
app.post('/contact', (req, res) => {

    const { name, email, message } = req.body;

    // Validate all three fields
    if (
        !name || !email || !message ||
        !name.trim() || !email.trim() || !message.trim()
    ) {

        return res.status(400).send(`
            <h1>400 - Bad Request</h1>
            <p>All fields are required!</p>
            <a href="/contact">Go back to contact form</a>
        `);

    }
    // Print submitted information in terminal
    console.log('CONTACT FORM SUBMITTED');

    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);

      // Redirect to thank-you page
    res.redirect('/thanks');

});


// GET /thanks - Thank-you page
app.get('/thanks', (req, res) => {

    res.send(`
        <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <title>Thank You</title>

            <link
                href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
                rel="stylesheet"
            >
        </head>

        <body class="bg-light">

            <div class="container mt-5 text-center">

                <div class="alert alert-success">

                    <h1>Thank You!</h1>

                    <p>Your message has been submitted successfully.</p>

                    <a href="/contact" class="btn btn-primary">
                        Back to Contact Form
                    </a>

                </div>

            </div>

        </body>
        </html>
    `);

});


// ========================================
// 6. CUSTOM 404 HANDLER
// ========================================

// This must always be at the end
app.use((req, res) => {

    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <a href="/">Go to Home Page</a>
    `);

});

// 7. START THE SERVER
app.listen(PORT, () => {
    
    console.log(`${process.env.APP_NAME || 'My Express Server'} is running`);
    console.log(`Server URL: http://localhost:${PORT}`);
    

});
