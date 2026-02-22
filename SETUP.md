# Quick Setup Guide

## Common Issues and Solutions

### Signup Not Working?

1. **Make sure the server is running:**
   ```bash
   npm start
   ```
   You should see: `🚀 Server is running on http://localhost:3000`

2. **Access the site through the server:**
   - ✅ Correct: `http://localhost:3000`
   - ❌ Wrong: Opening `index.html` directly (file://)

3. **Check the browser console:**
   - Press F12 to open developer tools
   - Look for any error messages in the Console tab
   - Check the Network tab to see if API requests are being made

4. **Verify dependencies are installed:**
   ```bash
   npm install
   ```

5. **Check if the data directory exists:**
   The server will create `data/users.json` automatically, but make sure the `data` folder can be created.

## Testing the API

You can test the signup endpoint directly using curl:

```bash
curl -X POST http://localhost:3000/api/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","confirmPassword":"test123"}'
```

Or use a tool like Postman to test the endpoints.

## Troubleshooting Steps

1. **Server won't start:**
   - Make sure Node.js is installed: `node --version`
   - Make sure all dependencies are installed: `npm install`
   - Check if port 3000 is already in use

2. **CORS errors:**
   - The server has CORS enabled, but make sure you're accessing through `http://localhost:3000`

3. **Form submits but nothing happens:**
   - Check browser console for errors
   - Check server console for request logs
   - Verify the API endpoint URL is correct

4. **"Cannot connect to server" error:**
   - Make sure the server is running
   - Check if you're accessing the site through the correct URL
   - Check firewall settings
