const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS) from the 'public' directory
app.use(express.static(__dirname));

// Mock Database (In-memory storage)
const users = [];

// --- ROUTES ---

// Sign Up Endpoint
app.post('/api/signup', (req, res) => {
    const { fullName, email, phone, password } = req.body;

    // Simple Validation
    if (!fullName || !email || !password) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(409).json({ success: false, message: 'Email already registered.' });
    }

    // Save User
    const newUser = { id: Date.now(), fullName, email, phone, password };
    users.push(newUser);
    
    console.log('New User Registered:', newUser);
    res.status(201).json({ success: true, message: 'Account created successfully!' });
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        res.json({ success: true, message: `Welcome back, ${user.fullName}!` });
    } else {
        res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
});

// Fallback to index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});