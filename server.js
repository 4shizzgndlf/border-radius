const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Load environment variables
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
    require('dotenv').config({ path: envPath });
    console.log('✅ .env file found and loaded');
} else {
    console.warn('⚠️  .env file not found. Creating from .env.example...');
    // Try to load anyway (might work if using system env vars)
    require('dotenv').config();
}

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

// Email: contact form messages are sent here
const CONTACT_EMAIL = 'loegcas@gmail.com';

// Debug: Check environment variables (masked for security)
console.log('\n📧 Email Configuration Check:');
console.log('EMAIL_USER:', process.env.EMAIL_USER ? `${process.env.EMAIL_USER.substring(0, 3)}***` : 'NOT SET');
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '***SET***' : 'NOT SET');
console.log('');

// Nodemailer transporter (Gmail). Set EMAIL_USER and EMAIL_PASS in .env
let mailTransporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    // Remove any whitespace from email password (common issue)
    const emailUser = process.env.EMAIL_USER.trim();
    const emailPass = process.env.EMAIL_PASS.trim();
    
    mailTransporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: emailUser,
            pass: emailPass
        }
    });
    
    // Test the transporter
    mailTransporter.verify((error, success) => {
        if (error) {
            console.error('❌ Email transporter verification failed:', error.message);
            console.error('   Make sure EMAIL_USER and EMAIL_PASS are correct in .env');
            console.error('   For Gmail, use an App Password (not your regular password)');
            mailTransporter = null;
        } else {
            console.log('✅ Email transporter configured successfully');
            console.log(`   Emails will be sent to: ${CONTACT_EMAIL}`);
        }
    });
} else {
    console.warn('⚠️  EMAIL_USER and EMAIL_PASS not set in .env — contact form will not send real emails.');
    console.warn('   To enable email:');
    console.warn('   1. Copy .env.example to .env');
    console.warn('   2. Set EMAIL_USER=loegcas@gmail.com');
    console.warn('   3. Set EMAIL_PASS=your-gmail-app-password');
    console.warn('   4. Restart the server');
}

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware for debugging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// Initialize users file if it doesn't exist
if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
}

// Helper function to read users
function readUsers() {
    try {
        const data = fs.readFileSync(USERS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// Helper function to write users
function writeUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Helper function to generate JWT token
function generateToken(user) {
    return jwt.sign(
        { 
            userId: user.id, 
            email: user.email,
            name: user.name 
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}

// Middleware to verify JWT token
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// Signup endpoint
app.post('/api/signup', async (req, res) => {
    try {
        console.log('Signup request received:', { 
            body: { ...req.body, password: '***', confirmPassword: '***' } 
        });
        
        const { name, email, password, confirmPassword } = req.body;

        // Validation
        if (!name || !email || !password || !confirmPassword) {
            console.log('Validation failed: Missing fields');
            return res.status(400).json({ 
                error: 'All fields are required' 
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ 
                error: 'Passwords do not match' 
            });
        }

        if (password.length < 6) {
            return res.status(400).json({ 
                error: 'Password must be at least 6 characters long' 
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                error: 'Invalid email format' 
            });
        }

        // Check if user already exists
        const users = readUsers();
        const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        
        if (existingUser) {
            return res.status(409).json({ 
                error: 'User with this email already exists' 
            });
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        writeUsers(users);

        // Generate token
        const token = generateToken(newUser);

        // Return user data (without password)
        const userResponse = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            createdAt: newUser.createdAt
        };

        console.log('User created successfully:', userResponse.email);
        
        res.status(201).json({
            message: 'User created successfully',
            user: userResponse,
            token: token
        });

    } catch (error) {
        console.error('Signup error:', error);
        console.error('Error stack:', error.stack);
        res.status(500).json({ 
            error: 'Internal server error. Please try again later.',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ 
                error: 'Email and password are required' 
            });
        }

        // Find user
        const users = readUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!user) {
            return res.status(401).json({ 
                error: 'Invalid email or password' 
            });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(401).json({ 
                error: 'Invalid email or password' 
            });
        }

        // Generate token
        const token = generateToken(user);

        // Return user data (without password)
        const userResponse = {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        };

        res.json({
            message: 'Login successful',
            user: userResponse,
            token: token
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            error: 'Internal server error. Please try again later.' 
        });
    }
});

// Get current user (protected route)
app.get('/api/me', authenticateToken, (req, res) => {
    const users = readUsers();
    const user = users.find(u => u.id === req.user.userId);

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    const userResponse = {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
    };

    res.json({ user: userResponse });
});

// Contact form endpoint — sends email to loegcas@gmail.com
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ 
                error: 'All fields are required' 
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                error: 'Invalid email format' 
            });
        }

        const contactData = {
            name,
            email,
            subject,
            message,
            submittedAt: new Date().toISOString()
        };

        // Save contact submission locally
        const contactsFile = path.join(__dirname, 'data', 'contacts.json');
        let contacts = [];
        if (fs.existsSync(contactsFile)) {
            contacts = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
        }
        contacts.push(contactData);
        fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

        console.log('Contact form submission:', contactData);

        // Send email to loegcas@gmail.com
        if (mailTransporter) {
            const mailOptions = {
                from: process.env.EMAIL_USER || 'Border-Radius Contact <noreply@border-radius.com>',
                to: CONTACT_EMAIL,
                replyTo: email,
                subject: `[Border-Radius Contact] ${subject}`,
                text: [
                    `From: ${name} <${email}>`,
                    `Subject: ${subject}`,
                    '',
                    message,
                    '',
                    '---',
                    `Submitted: ${contactData.submittedAt}`
                ].join('\n'),
                html: [
                    `<p><strong>From:</strong> ${name} &lt;<a href="mailto:${email}">${email}</a>&gt;</p>`,
                    `<p><strong>Subject:</strong> ${subject}</p>`,
                    '<hr>',
                    `<p>${message.replace(/\n/g, '<br>')}</p>`,
                    '<hr>',
                    `<p style="color:#888;font-size:12px;">Submitted: ${contactData.submittedAt}</p>`
                ].join('')
            };

            await mailTransporter.sendMail(mailOptions);
            console.log('Contact email sent to', CONTACT_EMAIL);
        } else {
            console.warn('Email not sent: transporter not configured. Set EMAIL_USER and EMAIL_PASS in .env');
        }

        res.json({
            message: 'Thank you for your message! We\'ll get back to you soon.',
            success: true
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ 
            error: 'Failed to send message. Please try again later.' 
        });
    }
});

// Serve static files (HTML, CSS, JS) - but only for non-API routes
app.use(express.static(__dirname, {
    index: false // Don't serve index.html automatically
}));

// Serve index.html for all other routes (SPA routing)
app.get('*', (req, res) => {
    // Don't serve HTML for API routes
    if (req.path.startsWith('/api')) {
        return res.status(404).json({ error: 'API endpoint not found' });
    }
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
});
