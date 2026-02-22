// Quick script to check if .env file is configured correctly
const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

console.log('🔍 Checking .env configuration...\n');

if (!fs.existsSync(envPath)) {
    console.log('❌ .env file NOT FOUND');
    console.log('   Creating .env from .env.example...\n');
    
    if (fs.existsSync(envExamplePath)) {
        fs.copyFileSync(envExamplePath, envPath);
        console.log('✅ Created .env file');
        console.log('   Please edit .env and add your EMAIL_USER and EMAIL_PASS\n');
    } else {
        console.log('❌ .env.example also not found');
        process.exit(1);
    }
} else {
    console.log('✅ .env file exists\n');
}

// Load and check .env
require('dotenv').config({ path: envPath });

console.log('📋 Current .env values:');
console.log('   PORT:', process.env.PORT || 'NOT SET (will use default: 3000)');
console.log('   JWT_SECRET:', process.env.JWT_SECRET ? 'SET' : 'NOT SET');
console.log('   EMAIL_USER:', process.env.EMAIL_USER || 'NOT SET');
console.log('   EMAIL_PASS:', process.env.EMAIL_PASS ? 'SET (hidden)' : 'NOT SET');
console.log('');

// Check for common issues
const emailUser = process.env.EMAIL_USER;
const emailPass = process.env.EMAIL_PASS;

if (emailUser && emailPass) {
    console.log('✅ Both EMAIL_USER and EMAIL_PASS are set');
    
    // Check for common formatting issues
    if (emailUser.includes('"') || emailUser.includes("'")) {
        console.warn('⚠️  EMAIL_USER contains quotes - remove them');
    }
    if (emailPass.includes('"') || emailPass.includes("'")) {
        console.warn('⚠️  EMAIL_PASS contains quotes - remove them');
    }
    
    // Check if email looks valid
    if (!emailUser.includes('@')) {
        console.warn('⚠️  EMAIL_USER does not look like a valid email');
    }
    
    console.log('\n✅ Configuration looks good!');
    console.log('   Make sure to restart the server after changing .env');
} else {
    console.log('❌ Email configuration incomplete');
    console.log('\nTo fix:');
    console.log('1. Open .env file');
    console.log('2. Make sure you have these lines (NO quotes, NO spaces around =):');
    console.log('   EMAIL_USER=loegcas@gmail.com');
    console.log('   EMAIL_PASS=your-16-char-app-password');
    console.log('3. Save the file');
    console.log('4. Restart the server');
}
