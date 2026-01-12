// Elements
let loginForm;
let usernameInput;
let passwordInput;
let usernameError;
let passwordError;
let notification;

/**
 * Initialize when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    setupParticles();
    console.log('%cCyberpunk Login Page', 'color: #00d4ff; font-weight: bold; font-size: 16px; text-shadow: 0 0 10px #00d4ff;');
    console.log('%cDemo Credentials:', 'color: #00d4ff; font-size: 12px;');
    console.log('%cEmail: admin@example.com | Password: admin123', 'color: #00d4ff; font-size: 11px;');
    console.log('%cEmail: user@example.com | Password: user123', 'color: #00d4ff; font-size: 11px;');
});

/**
 * Initialize DOM elements
 */
function initializeElements() {
    loginForm = document.getElementById('loginForm');
    usernameInput = document.getElementById('username');
    passwordInput = document.getElementById('password');
    usernameError = document.getElementById('usernameError');
    passwordError = document.getElementById('passwordError');
    notification = document.getElementById('notification');
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (usernameInput) {
        usernameInput.addEventListener('input', () => clearError(usernameError));
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', () => clearError(passwordError));
    }

    // Toggle password visibility
    const togglePasswordBtn = document.getElementById('togglePassword');
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            togglePasswordBtn.classList.toggle('visible');
        });
    }
}

/**
 * Handle login submission
 */
async function handleLogin(e) {
    e.preventDefault();

    // Clear errors
    clearError(usernameError);
    clearError(passwordError);

    // Validate
    if (!validateForm()) return;

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    try {
        // Show loading
        const btn = loginForm.querySelector('.btn-signin');
        btn.disabled = true;
        btn.innerHTML = '<span class="btn-text">Signing in...</span>';

        const response = await fetch('/login/LoginServlet', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            showNotification(`Access granted: ${username}`, 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showNotification(data.message || 'Access denied', 'error');
            btn.disabled = false;
            btn.innerHTML = '<span class="btn-text">Sign In</span>';
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Connection error. Check console.', 'error');
        const btn = loginForm.querySelector('.btn-signin');
        btn.disabled = false;
        btn.innerHTML = '<span class="btn-text">Sign In</span>';
    }
}

/**
 * Validate form
 */
function validateForm() {
    let valid = true;

    if (!usernameInput.value.trim()) {
        showError(usernameError, 'Username is required');
        valid = false;
    }

    if (!passwordInput.value) {
        showError(passwordError, 'Password is required');
        valid = false;
    } else if (passwordInput.value.length < 6) {
        showError(passwordError, 'Password must be at least 6 characters');
        valid = false;
    }

    return valid;
}

/**
 * Show error message
 */
function showError(element, message) {
    element.textContent = message;
    element.classList.add('show');
}

/**
 * Clear error message
 */
function clearError(element) {
    element.textContent = '';
    element.classList.remove('show');
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    if (!notification) return;
    
    notification.textContent = message;
    notification.className = `notification show ${type}`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

/**
 * Setup particle animation
 */
function setupParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.2
        });
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.5)';

        particles.forEach(p => {
            // Update position
            p.x += p.vx;
            p.y += p.vy;

            // Wrap around
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            // Draw
            ctx.globalAlpha = p.opacity;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw connections
            particles.forEach(p2 => {
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    ctx.globalAlpha = (1 - dist / 100) * 0.2;
                    ctx.strokeStyle = 'rgba(0, 212, 255, 1)';
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}
