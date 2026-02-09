// Authentication JavaScript for HF Real Estate Solutions

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    if (!validateForm('loginForm')) {
        return;
    }
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Store session
        const session = {
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            },
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(session));
        
        if (rememberMe) {
            localStorage.setItem('rememberedUser', email);
        }
        
        showNotification('Login successful! Redirecting...', 'success');
        
        // Redirect based on role
        setTimeout(() => {
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        }, 1500);
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

// Handle registration
function handleRegister(event) {
    event.preventDefault();
    
    if (!validateForm('registerForm')) {
        return;
    }
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('phoneNumber').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const accountType = document.getElementById('accountType').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    const newsletter = document.getElementById('newsletter').checked;
    
    // Validate passwords match
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Validate password strength
    if (password.length < 8) {
        showNotification('Password must be at least 8 characters long', 'error');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showNotification('An account with this email already exists', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        phone,
        password,
        role: accountType === 'agent' ? 'agent' : 'user',
        accountType,
        newsletter,
        registeredAt: new Date().toISOString(),
        isActive: true
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto-login after registration
    const session = {
        user: {
            id: newUser.id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
            role: newUser.role
        },
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('currentUser', JSON.stringify(session));
    
    showNotification('Registration successful! Redirecting...', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    showNotification('Logged out successfully', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Check if user is logged in
function isLoggedIn() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser !== null;
}

// Get current user
function getCurrentUser() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser).user : null;
}

// Check if user has specific role
function hasRole(role) {
    const user = getCurrentUser();
    return user && user.role === role;
}

// Protect admin routes
function protectAdminRoute() {
    if (!isLoggedIn() || !hasRole('admin')) {
        showNotification('Access denied. Admin privileges required.', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return false;
    }
    return true;
}

// Update UI based on authentication status
function updateAuthUI() {
    const user = getCurrentUser();
    const loginLinks = document.querySelectorAll('.login-link');
    const registerLinks = document.querySelectorAll('.register-link');
    const adminLinks = document.querySelectorAll('.admin-link');
    const userMenu = document.querySelectorAll('.user-menu');
    
    if (user) {
        // Hide login/register links
        loginLinks.forEach(link => link.style.display = 'none');
        registerLinks.forEach(link => link.style.display = 'none');
        
        // Show/hide admin link based on role
        adminLinks.forEach(link => {
            link.style.display = user.role === 'admin' ? 'block' : 'none';
        });
        
        // Update user menu
        userMenu.forEach(menu => {
            menu.innerHTML = `
                <span class="text-gray-600">Welcome, ${user.firstName}</span>
                <button onclick="logout()" class="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700">
                    Logout
                </button>
            `;
        });
    } else {
        // Show login/register links
        loginLinks.forEach(link => link.style.display = 'block');
        registerLinks.forEach(link => link.style.display = 'block');
        
        // Hide admin link
        adminLinks.forEach(link => link.style.display = 'none');
    }
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(inputId + 'Toggle');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Social login (placeholder functions)
function handleGoogleLogin() {
    showNotification('Google login coming soon!', 'info');
}

function handleFacebookLogin() {
    showNotification('Facebook login coming soon!', 'info');
}

// Forgot password
function handleForgotPassword() {
    const email = prompt('Enter your email address:');
    if (email) {
        showNotification('Password reset instructions sent to ' + email, 'success');
    }
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', function() {
    // Update UI based on auth status
    updateAuthUI();
    
    // Load remembered user if exists
    const rememberedEmail = localStorage.getItem('rememberedUser');
    if (rememberedEmail) {
        const emailInput = document.getElementById('loginEmail');
        if (emailInput) {
            emailInput.value = rememberedEmail;
            document.getElementById('rememberMe').checked = true;
        }
    }
    
    // Add form event listeners
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});

// Export functions for use in other files
window.Auth = {
    login: handleLogin,
    register: handleRegister,
    logout: logout,
    isLoggedIn: isLoggedIn,
    getCurrentUser: getCurrentUser,
    hasRole: hasRole,
    protectAdminRoute: protectAdminRoute,
    updateAuthUI: updateAuthUI,
    togglePassword: togglePassword
};
