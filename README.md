# Animated Login Page with Servlet

A modern, animated login page built with HTML5, CSS3, and vanilla JavaScript, powered by Java Servlet backend.

## Features

✨ **Modern UI/UX**
- Glassmorphism design with frosted glass effect
- Smooth animations and transitions
- Gradient backgrounds with floating orbs
- Responsive design for all devices

🔐 **Security & Functionality**
- Java Servlet backend for handling authentication
- Session management
- Input validation (client-side and server-side ready)
- Password visibility toggle
- Remember me functionality with localStorage

🎨 **Interactive Elements**
- Loading states on buttons
- Real-time error messages
- Toast notifications
- Smooth form transitions
- Social login buttons (UI only)

📱 **Responsive Design**
- Mobile-friendly layout
- Optimized for tablets and desktops
- Touch-friendly buttons

## Project Structure

```
login/
├── src/
│   └── com/login/servlet/
│       └── LoginServlet.java          # Servlet for handling login requests
├── WebContent/
│   ├── index.html                     # Login page
│   ├── dashboard.html                 # Dashboard after login
│   ├── error.html                     # Error page
│   ├── css/
│   │   └── style.css                  # Main stylesheet with animations
│   ├── js/
│   │   └── script.js                  # Form handling and interactions
│   └── WEB-INF/
│       └── web.xml                    # Deployment descriptor
└── README.md                          # This file
```

## Demo Credentials

Use these credentials to test the login:

```
Username: admin
Password: admin123

Username: user
Password: user123
```

## Setup Instructions

### Prerequisites
- JDK 8 or higher
- Apache Tomcat 9.0 or higher
- A web browser with JavaScript enabled

### Installation Steps

1. **Copy the project to Tomcat**
   ```bash
   # Copy the entire 'login' folder to Tomcat's webapps directory
   # Windows: C:\Apache\Tomcat\webapps\
   # Linux: /opt/tomcat/webapps/
   ```

2. **Compile the Servlet**
   ```bash
   # Navigate to project directory
   cd login
   
   # Create classes directory
   mkdir -p WebContent/WEB-INF/classes
   
   # Compile servlet
   javac -d WebContent/WEB-INF/classes src/com/login/servlet/*.java
   ```

3. **Start Tomcat**
   ```bash
   # Windows
   catalina.bat start
   
   # Linux/Mac
   ./catalina.sh start
   ```

4. **Access the Application**
   ```
   http://localhost:8080/login/
   ```

## Key Features Explained

### Frontend (HTML/CSS/JavaScript)

#### Animations
- **Floating Orbs**: Background gradient orbs that float continuously
- **Slide-in Effect**: Login box slides in from bottom on page load
- **Focus Effects**: Input fields have smooth transitions
- **Button Hover**: Buttons lift up with shadow on hover
- **Loading State**: Spinner appears during login submission

#### Form Validation
- Required field validation
- Password strength check (minimum 6 characters)
- Real-time error message display
- Focus management

#### User Experience
- Password visibility toggle
- Remember me functionality (localStorage)
- Keyboard shortcut (Ctrl/Cmd + Enter to submit)
- Toast notifications for feedback
- Smooth transitions throughout

### Backend (Java Servlet)

#### LoginServlet
- Handles POST requests for login
- Validates input data
- Creates HTTP sessions
- Returns JSON responses
- RESTful error handling

#### Session Management
- Creates secure sessions on successful login
- 30-minute session timeout
- Session cleanup on logout

## API Endpoints

### POST /LoginServlet
**Request:**
```
Content-Type: application/x-www-form-urlencoded

username=admin&password=admin123
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "username": "admin"
}
```

**Error Response (401/400):**
```json
{
  "success": false,
  "message": "Invalid username or password"
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Customization

### Change Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-color: #6366f1;    /* Main color */
    --secondary-color: #a78bfa;  /* Secondary color */
    --accent-color: #ec4899;     /* Accent color */
    /* ... more variables ... */
}
```

### Change Animations
Modify the `@keyframes` in `style.css`:
- `float`: Background orb animation
- `slideInUp`: Login box entrance
- `spin`: Button loader animation
- `fadeIn`: Text fade-in effect

### Update Demo Credentials
Edit the `isValidUser()` method in `LoginServlet.java`:
```java
private boolean isValidUser(String username, String password) {
    // Add your validation logic
    return (username.equals("your_user") && password.equals("your_pass"));
}
```

## Security Notes

⚠️ **For Production Use:**
1. Replace demo validation with database queries
2. Implement password hashing (bcrypt/PBKDF2)
3. Use HTTPS only
4. Implement CSRF protection
5. Add rate limiting
6. Implement proper input sanitization
7. Use prepared statements for database queries
8. Add authentication tokens (JWT/OAuth)

## Troubleshooting

**Problem**: Login button doesn't work
- Solution: Check if servlet is properly compiled and deployed
- Verify Tomcat is running
- Check browser console for errors (F12)

**Problem**: Styling doesn't load
- Solution: Clear browser cache (Ctrl+Shift+Delete)
- Verify CSS file path is correct
- Check browser console for 404 errors

**Problem**: Session not persisting
- Solution: Ensure cookies are enabled
- Check browser console for errors
- Verify servlet session configuration

## Future Enhancements

- [ ] Database integration for real user storage
- [ ] Password encryption and hashing
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Social login integration
- [ ] Remember me with token-based auth
- [ ] User registration form
- [ ] Password recovery flow
- [ ] Admin dashboard
- [ ] User activity logging

## License

This project is open source and available under the MIT License.

## Author

Created with ❤️ for modern web applications

---

**Happy Coding! 🚀**
