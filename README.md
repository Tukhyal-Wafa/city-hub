# 🏙️ CityHub Lahore - City Life Super Platform

A comprehensive city platform for Lahore providing hotels, services, food, jobs, and emergency help - all in one place.

## 🚀 Features

### Core Modules
- **🏠 Home Dashboard** - Quick access to all services with smart recommendations
- **🔍 Explore** - Discover hotels, services, restaurants, jobs with map view
- **🔧 Services** - Hire trusted professionals (Electrician, Plumber, AC Repair, Cleaning, Movers)
- **🏨 Stay & Travel** - Book hotels and car rentals
- **🍔 Food** - Discover restaurants and order food
- **💼 Jobs** - Find local jobs and freelance opportunities
- **📦 Bookings** - Track all your bookings in one place
- **🚨 Emergency** - 24/7 access to ambulance, police, hospitals, blood donors
- **👤 Profile** - Manage your account and preferences

### Authentication System
- **Multi-role Login/Register** with beautiful animations
- **3 User Roles:**
  - 👤 **Regular User** - Book services, hotels, food & more
  - 🔧 **Service Provider** - List services & manage bookings
  - ⚙️ **Administrator** - Manage the entire platform

### Special Features
- ✨ **Animated Splash Screen** on app launch
- 🎨 **Smooth Page Transitions** throughout the app
- 📱 **Responsive Design** (mobile-first approach)
- 🔐 **Secure Authentication** with localStorage persistence
- 🎯 **Role-based Dashboards** for different user types
- 💾 **Data Persistence** across sessions
- 🗺️ **Location-based** services for Lahore

## 🎭 Demo Accounts

### Quick Login Credentials

#### Regular User
- **Email:** `user@cityhub.pk`
- **Password:** `user123`
- Access: Browse and book all services

#### Service Provider
- **Email:** `provider@cityhub.pk`
- **Password:** `provider123`
- Access: Provider dashboard with job requests and earnings

#### Administrator
- **Email:** `admin@cityhub.pk`
- **Password:** `admin123`
- Access: Full admin panel with platform management

## 🛠️ Tech Stack

- **Frontend:** React 19.2.5
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **Styling:** Pure CSS with animations
- **State Management:** React Context API
- **Storage:** LocalStorage for persistence

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at `http://localhost:3000`

## 🎨 UI/UX Highlights

### Animations
- **Splash Screen** - Animated logo with rings, text reveal, and loading bar
- **Login/Register** - Slide-in panels with staggered feature animations
- **Sidebar Navigation** - Slide-in menu items with active indicators
- **Page Transitions** - Smooth fade and slide effects
- **Role Selection** - Interactive cards with hover effects
- **Password Strength** - Real-time visual feedback

### Design System
- **Colors:**
  - Primary: `#1a73e8` (Blue)
  - Success: `#34a853` (Green)
  - Warning: `#f9ab00` (Yellow)
  - Danger: `#ea4335` (Red)
  - Purple: `#9c27b0` (Admin/Premium)

- **Typography:** Segoe UI, system fonts
- **Spacing:** 4px base unit
- **Border Radius:** 8-16px for modern look
- **Shadows:** Subtle elevation system

## 📱 Pages & Routes

### Public Routes
- `/login` - Login page with demo accounts
- `/register` - Multi-step registration with role selection

### Protected Routes (User)
- `/` - Home dashboard
- `/explore` - Explore all services
- `/services` - Services listing
- `/services/:id` - Service detail & booking
- `/stay` - Hotels & car rentals
- `/stay/hotel/:id` - Hotel detail & booking
- `/food` - Restaurants
- `/food/:id` - Restaurant detail & menu
- `/jobs` - Jobs listing
- `/jobs/:id` - Job detail & apply
- `/bookings` - My bookings
- `/bookings/:id` - Booking detail
- `/emergency` - Emergency contacts
- `/profile` - User profile

### Provider Dashboard
- `/provider` - Provider dashboard with requests, earnings, profile

### Admin Dashboard
- `/admin` - Admin panel with users, services, hotels, restaurants, jobs management

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Layout.js/css
│   │   ├── Sidebar.js/css
│   │   └── Topbar.js/css
│   ├── PageTransition.js/css
├── context/
│   ├── AuthContext.js
│   └── AppContext.js
├── data/
│   └── lahoreData.js
├── pages/
│   ├── Auth/
│   │   ├── SplashScreen.js/css
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Auth.css
│   ├── Home/
│   ├── Explore/
│   ├── Services/
│   ├── Stay/
│   ├── Food/
│   ├── Jobs/
│   ├── Bookings/
│   ├── Emergency/
│   ├── Profile/
│   ├── Admin/
│   │   └── AdminDashboard.js/css
│   └── Provider/
│       └── ProviderDashboard.js/css
├── App.js
├── App.css
└── index.js
```

## 🎯 Key Features by Role

### Regular User
- Browse and search all services
- Book hotels, services, restaurants
- Apply for jobs
- Track bookings
- Access emergency services
- Save favorite items
- View booking history

### Service Provider
- Manage service requests
- Accept/decline bookings
- Track earnings
- View payment history
- Update availability
- Manage profile

### Administrator
- View platform statistics
- Manage all users
- Monitor services, hotels, restaurants, jobs
- View recent activity
- Platform analytics

## 🔒 Security Features

- Password strength indicator
- Secure password storage (demo - use proper hashing in production)
- Session persistence
- Role-based access control
- Protected routes
- Auto-logout on session expiry

## 🌟 Future Enhancements

- Real-time chat between users and providers
- Payment gateway integration
- Push notifications
- Advanced search filters
- Reviews and ratings system
- Map integration (Google Maps/OpenStreetMap)
- Email verification
- SMS OTP authentication
- Multi-language support (Urdu/English)
- Dark mode

## 📄 License

This is a final year project for educational purposes.

## 👨‍💻 Developer

Built with ❤️ for Lahore

---

**Note:** This is a demo application. For production use, implement proper backend API, database, authentication, and security measures.

## 🚀 Getting Started

1. Clone the repository
2. Run `npm install`
3. Run `npm start`
4. Open `http://localhost:3000`
5. Use demo credentials to login
6. Explore the platform!

**Enjoy exploring CityHub Lahore! 🎉**
