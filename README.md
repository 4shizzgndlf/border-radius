# Border-Radius Agency Website

A modern, responsive website for Border-Radius software development agency featuring smooth scroll animations, interactive modals, authentication backend, and a beautiful UI.

## Features

- ✨ **Smooth Scroll Animations** - Elements fade in as you scroll
- 🎨 **Modern Design** - Clean, professional interface with gradient effects
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🔐 **Authentication System** - Complete login/signup with JWT tokens
- 💼 **Pricing Section** - Clear pricing plans with hover effects
- 📧 **Contact Form** - Backend API for contact submissions
- ⚡ **Performance Optimized** - Fast loading and smooth animations
- 🎯 **SEO Friendly** - Semantic HTML structure
- 🔒 **Secure** - Password hashing with bcrypt, JWT authentication

## Backend Features

- **User Authentication** - Signup and login endpoints
- **JWT Tokens** - Secure token-based authentication
- **Password Hashing** - bcrypt for secure password storage
- **Contact Form API** - Backend endpoint for contact submissions
- **User Management** - JSON-based user storage (easily upgradeable to database)

## Sections

1. **Home** - Hero section with animated code window and call-to-action buttons
2. **About** - Showcase of services and capabilities with animated cards
3. **Pricing** - Three pricing tiers (Starter, Professional, Enterprise)
4. **Contact** - Contact form with backend API integration
5. **Login/Signup** - Full authentication system with backend API

## Technologies Used

### Frontend
- HTML5
- CSS3 (with animations and transitions)
- Vanilla JavaScript (no dependencies)

### Backend
- Node.js
- Express.js
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- CORS (cross-origin requests)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and change the `JWT_SECRET` to a secure random string:
   ```
   JWT_SECRET=your-super-secret-random-string-here
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

5. **Contact form emails (optional):**  
   To receive contact form submissions at **loegcas@gmail.com**, add to your `.env`:
   ```env
   EMAIL_USER=loegcas@gmail.com
   EMAIL_PASS=your-16-char-app-password
   ```
   **Important:** 
   - Use a [Gmail App Password](https://myaccount.google.com/apppasswords) (not your normal password)
   - NO quotes around values
   - NO spaces around the `=` sign
   - Restart the server after changing `.env`
   
   **Check your .env configuration:**
   ```bash
   npm run check-env
   ```

## API Endpoints

### Authentication

- `POST /api/signup` - Create a new user account
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }
  ```

- `POST /api/login` - Login with email and password
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `GET /api/me` - Get current user (requires authentication)
  ```
  Headers: Authorization: Bearer <token>
  ```

### Contact

- `POST /api/contact` - Submit contact form
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry",
    "message": "Hello, I'm interested in your services."
  }
  ```

### Health Check

- `GET /api/health` - Check if server is running

## Project Structure

```
Border-Radius-Webapp/
├── index.html          # Main HTML file
├── styles.css          # All styles and animations
├── script.js           # Frontend JavaScript
├── server.js           # Backend Express server
├── package.json        # Node.js dependencies
├── .env.example        # Environment variables template
├── .gitignore         # Git ignore file
├── README.md          # This file
└── data/              # Created automatically
    ├── users.json     # User data storage
    └── contacts.json  # Contact submissions
```

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* ... */
}
```

### Content
- Edit `index.html` to change text content
- Modify `styles.css` for styling changes
- Update `script.js` for frontend functionality
- Update `server.js` for backend logic

### Database
Currently using JSON files for storage. To upgrade to a real database:

1. **MongoDB**: Use `mongoose` package
2. **PostgreSQL**: Use `pg` or `sequelize` package
3. **MySQL**: Use `mysql2` or `sequelize` package

Update the `readUsers()` and `writeUsers()` functions in `server.js` accordingly.

## Security Notes

- **Change JWT_SECRET**: Use a strong, random secret in production
- **HTTPS**: Always use HTTPS in production
- **Rate Limiting**: Consider adding rate limiting for login/signup endpoints
- **Input Validation**: Additional validation can be added as needed
- **Database**: Consider upgrading from JSON files to a proper database for production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for use.

## Contact

For questions or support, please contact Border-Radius agency.
