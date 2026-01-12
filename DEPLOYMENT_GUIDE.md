# Deployment Guide for Login Application

## ⚠️ Current Issue
You're opening the HTML file locally (`file:///`), but the servlet needs to run on a web server.

## Quick Fix: Deploy to Tomcat

### Option 1: Using Apache Tomcat (Recommended)

#### Step 1: Download & Install Tomcat
1. Download Apache Tomcat 9.0+ from: https://tomcat.apache.org/
2. Extract to a location (e.g., `C:\apache-tomcat-9.0.x`)

#### Step 2: Compile the Servlet
```powershell
# Navigate to project
cd C:\Users\Shikhar\login

# Create classes directory
mkdir WebContent\WEB-INF\classes -Force

# Compile servlet
javac -d WebContent\WEB-INF\classes src\com\login\servlet\*.java

# Verify compilation
dir WebContent\WEB-INF\classes\com\login\servlet\
```

Expected: You should see `LoginServlet.class`

#### Step 3: Deploy the Application
```powershell
# Copy the entire login folder to Tomcat
Copy-Item "C:\Users\Shikhar\login\WebContent\*" -Destination "C:\apache-tomcat-9.0.x\webapps\login" -Recurse -Force
```

Or manually:
1. Copy the `WebContent` contents to: `C:\apache-tomcat-9.0.x\webapps\login\`

#### Step 4: Start Tomcat
```powershell
# Navigate to Tomcat bin
cd C:\apache-tomcat-9.0.x\bin

# Start server
.\catalina.bat start
```

#### Step 5: Access Application
```
http://localhost:8080/login/
```

### Option 2: Using Python Simple Server (Quick Testing)
```powershell
# Note: This won't work because servlet won't execute
# Use only for testing static content

cd C:\Users\Shikhar\login\WebContent
python -m http.server 8000

# Then visit: http://localhost:8000
```

### Option 3: Using VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html` → "Open with Live Server"
3. ⚠️ Note: Servlet still won't work, you need Tomcat

## Troubleshooting

### Problem: "Failed to fetch" error
**Causes:**
- [ ] Tomcat is not running
- [ ] Application not deployed to `webapps\login`
- [ ] Servlet not compiled
- [ ] Wrong port (should be 8080)

**Solutions:**
1. Check Tomcat is running: Open `http://localhost:8080/` in browser
2. Verify deployment folder exists: `C:\apache-tomcat-x.x.x\webapps\login\`
3. Check servlet compiled: `WebContent\WEB-INF\classes\com\login\servlet\LoginServlet.class` exists
4. Check Tomcat console logs for errors

### Problem: Servlet compiling fails
```
# Make sure Java is installed and in PATH
java -version
javac -version
```

If not found, add Java to PATH:
```powershell
$env:PATH += ";C:\Program Files\Java\jdk-xx\bin"
```

### Problem: Port 8080 already in use
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace XXXX with PID)
taskkill /PID XXXX /F

# Or change Tomcat port in: conf\server.xml (change 8080 to 8888)
```

## Verification Checklist

- [ ] Java installed: `java -version` works
- [ ] Tomcat downloaded and extracted
- [ ] Servlet compiled to `WebContent\WEB-INF\classes\`
- [ ] Application deployed to `webapps\login\`
- [ ] Tomcat running (accessible at `http://localhost:8080`)
- [ ] Open `http://localhost:8080/login/` in browser
- [ ] Browser console shows demo credentials message
- [ ] Try login with `admin / admin123`

## Demo Credentials
```
Username: admin
Password: admin123

Username: user
Password: user123
```

## What to See in Browser Console (F12)

### Successful Load:
```
Demo Credentials:
Username: admin, Password: admin123
Username: user, Password: user123
```

### When Submitting Login:
```
Submitting login to: http://localhost:8080/login/LoginServlet
Response status: 200
Response data: {success: true, message: "Login successful", username: "admin"}
```

### If Error:
```
Fetch Error: TypeError: Failed to fetch
TROUBLESHOOTING:
1. Make sure Apache Tomcat is running
2. Verify the application is deployed at: http://localhost:8080/login/
3. Check the servlet is compiled in: WebContent/WEB-INF/classes/
```

## Project Structure After Deployment

```
C:\apache-tomcat-9.0.x\webapps\login\
├── index.html
├── dashboard.html
├── error.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── WEB-INF/
    ├── classes/
    │   └── com/login/servlet/LoginServlet.class
    └── web.xml
```

## Next Steps

1. Deploy as shown above
2. Test with demo credentials
3. Open browser console (F12) and check for messages
4. Once working, you can customize with real database

---

Need help? Check the troubleshooting section or review the console logs!
