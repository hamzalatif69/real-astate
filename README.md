# HF Real Estate Solutions

A modern, professional Real Estate Portfolio Website built with HTML, Tailwind CSS, and Vanilla JavaScript. This frontend-only solution provides a complete real estate platform with property listings, search functionality, admin dashboard, and user authentication.

## 🌟 Features

### 🏠 Property Management
- **Property Listings**: Display properties with images, pricing, and details
- **Advanced Search**: Filter by location, price, type, and status
- **Property Details**: Detailed view with image gallery and inquiry form
- **Property Categories**: Houses, Apartments, Villas, Commercial properties

### 👤 User Features
- **User Authentication**: Login and registration system
- **Property Inquiries**: Contact forms for property information
- **Favorites**: Save favorite properties
- **Dark Mode**: Toggle between light and dark themes

### 🛠️ Admin Dashboard
- **Property CRUD**: Add, edit, and delete properties
- **Inquiry Management**: View and manage customer inquiries
- **User Management**: Manage registered users
- **Analytics**: Dashboard with statistics and metrics
- **Data Export**: Export inquiries to CSV

### 📱 Responsive Design
- **Mobile First**: Fully responsive on all devices
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Smooth Animations**: Interactive elements and transitions
- **Accessibility**: Semantic HTML and ARIA labels

## 🎨 Design System

### Color Scheme
- **Primary**: #0F172A (Navy Blue)
- **Secondary**: #FFFFFF (White)
- **Background**: #F1F5F9 (Light Gray)
- **Accent**: #2563EB (Blue)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold weights (600-700)
- **Body Text**: Regular weight (400)

## 📁 Project Structure

```
real-estate-website/
├── assets/
│   └── images/              # Property images
├── css/
│   └── style.css             # Main stylesheet with Tailwind CSS
├── js/
│   ├── main.js               # Main functionality and property management
│   ├── auth.js               # Authentication system
│   ├── admin.js              # Admin dashboard functionality
│   └── contact.js            # Contact forms and inquiries
├── index.html                # Home page
├── properties.html           # Properties listing page
├── property.html             # Property details page
├── about.html                # About us page
├── contact.html              # Contact page
├── login.html                # Login page
├── register.html             # Registration page
├── admin.html                # Admin dashboard
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional but recommended)

### Installation

1. **Clone or Download** the project files to your local machine

2. **Open the Project** in your preferred way:
   - **Option 1**: Double-click `index.html` to open in browser
   - **Option 2**: Use a local web server for better development experience

### Using a Local Web Server

#### Option 1: Python (if installed)
```bash
# Navigate to project directory
cd "real-estate-website"

# Start Python server
python -m http.server 8000
# or for Python 2.x
python -m SimpleHTTPServer 8000
```

#### Option 2: Node.js (if installed)
```bash
# Install http-server globally
npm install -g http-server

# Navigate to project directory
cd "real-estate-website"

# Start server
http-server -p 8000
```

#### Option 3: Live Server Extension (VS Code)
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

3. **Access the Application**
   - Open your browser and navigate to `http://localhost:8000`
   - Or simply open `index.html` directly

## 🔐 Default Credentials

### Admin Account
- **Email**: admin@hfrealestate.com
- **Password**: admin123
- **Role**: Admin (full access to dashboard)

### Test User Account
- **Email**: user@test.com
- **Password**: user123
- **Role**: User (limited access)

## 📖 Usage Guide

### For Users
1. **Browse Properties**: Visit the home page or properties page
2. **Search & Filter**: Use the search bar and filters to find properties
3. **View Details**: Click on any property to see detailed information
4. **Make Inquiries**: Fill out the inquiry form on property details page
5. **Register**: Create an account to save favorites and get updates

### For Admins
1. **Login**: Use admin credentials to access the dashboard
2. **Manage Properties**: Add, edit, or delete properties
3. **View Inquiries**: Check and respond to customer inquiries
4. **Manage Users**: View and manage registered users
5. **Export Data**: Download inquiries as CSV files

## 🔧 Customization

### Adding Sample Properties
The application comes with 6 sample properties. To add more:

1. **Via Admin Panel**:
   - Login as admin
   - Go to "Add Property" tab
   - Fill in property details
   - Click "Save Property"

2. **Via JavaScript**:
   - Edit `js/main.js`
   - Add new property objects to the `sampleProperties` array
   - Clear browser localStorage to reload data

### Customizing Colors
Edit the CSS variables in `css/style.css`:

```css
:root {
  --primary: #0F172A;        /* Change primary color */
  --secondary: #FFFFFF;      /* Change secondary color */
  --background: #F1F5F9;     /* Change background color */
  --accent: #2563EB;         /* Change accent color */
}
```

### Adding New Pages
1. Create new HTML file in root directory
2. Include the navigation and footer components
3. Add page-specific content
4. Link to the page in navigation menus

## 🌐 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 📱 Mobile Responsiveness

The website is fully responsive and works on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

## 🔒 Security Features

- **Input Validation**: All forms include client-side validation
- **XSS Prevention**: User inputs are sanitized
- **Secure Storage**: Sensitive data stored in localStorage
- **Role-Based Access**: Admin routes protected with authentication

## 📊 Data Storage

This application uses **localStorage** for data persistence:

- **Properties**: Property listings and details
- **Users**: Registered user accounts
- **Inquiries**: Customer contact requests
- **Sessions**: User authentication state

*Note: Data is stored locally in the browser and will be cleared if browser data is cleared.*

## 🚀 Deployment

### Static Hosting Services
The application can be deployed to any static hosting service:

#### Netlify
1. Push code to GitHub repository
2. Connect Netlify to GitHub
3. Deploy automatically

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in project directory
3. Deploy with: `vercel --prod`

#### GitHub Pages
1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select main branch as source

### Custom Server
Upload all files to your web server's public directory.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit changes: `git commit -m 'Add feature'`
5. Push to branch: `git push origin feature-name`
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. **Check Browser Console**: Press F12 to view error messages
2. **Clear Browser Data**: Clear localStorage and refresh
3. **Check File Paths**: Ensure all files are in correct directories
4. **Validate HTML**: Use online HTML validator

## 🔄 Updates

### Version 1.0.0 (Current)
- ✅ Basic property listing functionality
- ✅ User authentication system
- ✅ Admin dashboard
- ✅ Responsive design
- ✅ Dark mode support

### Planned Features
- 🔄 Google Maps integration
- 🔄 Email notifications
- 🔄 Property comparison tool
- 🔄 Advanced analytics
- 🔄 Multi-language support

## 📞 Contact

For questions or support:
- **Email**: info@hfrealestate.com
- **Phone**: +1 234 567 8900
- **Website**: https://hfrealestate.com

---

**Built with ❤️ using HTML, Tailwind CSS, and Vanilla JavaScript**
