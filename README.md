# User Management CRUD Application 🚀

A modern, production-ready CRUD (Create, Read, Update, Delete) application built with React, Axios, and Tailwind CSS. This project demonstrates best practices for building a professional React application with functional components, custom hooks, and modern UI/UX design.

## ✨ Features

### Core Functionality
- ✅ **Create Users** - Add new users with a beautiful form modal
- ✅ **Read Users** - Display users in responsive table (desktop) or cards (mobile)
- ✅ **Update Users** - Edit existing user information
- ✅ **Delete Users** - Remove users with confirmation dialog
- ✅ **Search Functionality** - Real-time search across all user fields
- ✅ **Pagination** - Navigate through large datasets efficiently
- ✅ **Form Validation** - Comprehensive client-side validation
- ✅ **Toast Notifications** - Success and error notifications with animations

### UI/UX Features
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎨 **Modern Design** - Beautiful gradients, shadows, and smooth transitions
- ⚡ **Loading States** - Skeleton loaders and spinners
- 🎯 **Empty States** - Helpful messages when no data is found
- 🔍 **Advanced Search** - Filter users by multiple fields

### Code Quality
- 🎣 **Custom Hooks** - Reusable `useUsers` and `useDarkMode` hooks
- 🧩 **Reusable Components** - Button, Input, Card, Modal components
- 📦 **Clean Architecture** - Organized folder structure
- 📝 **Well Commented** - Comprehensive code documentation
- ⚡ **Performance Optimized** - Memoized calculations and efficient rendering

## 🛠️ Tech Stack

- **React 19** - Latest React with functional components and hooks
- **Vite** - Fast build tool and development server
- **Axios** - HTTP client for API requests
- **Tailwind CSS 3** - Utility-first CSS framework
- **JSONPlaceholder API** - Public REST API for demo data

## 📁 Project Structure

```
crud-app/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx        # Reusable button component
│   │   │   ├── Input.jsx         # Reusable input component
│   │   │   └── Card.jsx          # Reusable card component
│   │   ├── Modal.jsx             # Modal wrapper component
│   │   ├── Toast.jsx             # Toast notification component
│   │   ├── UserForm.jsx          # Create/Edit form component
│   │   ├── UserList.jsx          # User list with table/cards
│   │   ├── LoadingSkeleton.jsx   # Loading placeholder
│   │   ├── EmptyState.jsx        # Empty state component
│   │   └── Pagination.jsx        # Pagination component
│   ├── hooks/
│   │   ├── useUsers.js           # Custom hook for user operations
│   │   └── useDarkMode.js        # Custom hook for dark mode
│   ├── services/
│   │   └── api.js                # Axios instance and API service
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles with Tailwind
├── index.html
├── package.json
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
└── vite.config.js
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd crud-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - The app should now be running!

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🔧 Configuration

### API Configuration

The application uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) as the backend API. The base URL is configured in `src/services/api.js`.

To use a different API:
1. Update the `baseURL` in `src/services/api.js`
2. Ensure your API endpoints match the following structure:
   - `GET /users` - Get all users
   - `GET /users/:id` - Get user by ID
   - `POST /users` - Create new user
   - `PUT /users/:id` - Update user
   - `DELETE /users/:id` - Delete user

### Using JSON Server (Local Alternative)

If you want to use a local JSON Server:

1. **Install JSON Server globally**
   ```bash
   npm install -g json-server
   ```

2. **Create a `db.json` file** in the project root:
   ```json
   {
     "users": []
   }
   ```

3. **Start JSON Server**
   ```bash
   json-server --watch db.json --port 3001
   ```

4. **Update API base URL** in `src/services/api.js`:
   ```javascript
   baseURL: 'http://localhost:3001'
   ```

## 📱 Responsive Design

### Desktop View (>1024px)
- Table layout with all columns visible
- Horizontal scroll for smaller screens
- Pagination at the bottom

### Tablet View (768px - 1024px)
- Card grid layout (2 columns)
- Full user information in cards
- Touch-friendly buttons

### Mobile View (<768px)
- Single column card layout
- Stacked form elements
- Mobile-optimized spacing

## 🎨 Features Explained

### 1. Custom Hooks

#### `useUsers` Hook
Handles all CRUD operations with built-in loading and error states:
```javascript
const { users, isLoading, createUser, updateUser, deleteUser } = useUsers();
```

#### `useDarkMode` Hook
Manages dark mode state with localStorage persistence:
```javascript
const { isDark, toggleDarkMode } = useDarkMode();
```

### 2. Reusable Components

- **Button** - Variants: primary, secondary, danger, ghost
- **Input** - Built-in validation and error display
- **Card** - Consistent card styling with dark mode support
- **Modal** - Reusable modal with animations
- **Toast** - Non-intrusive notifications

### 3. Responsive User List

- **Desktop**: Table view with all columns
- **Mobile/Tablet**: Card view with essential information
- Automatically switches based on screen size

### 4. Dark Mode

- Toggle button in header
- Persists preference in localStorage
- Smooth theme transitions
- System preference detection

### 5. Pagination

- Shows 10 users per page
- Page number indicators
- Previous/Next navigation
- Total count display

## 🎯 Usage Guide

### Adding a User
1. Click the "Add New User" button in the header
2. Fill in the required fields (Name, Username, Email, Phone)
3. Optionally add a website
4. Click "Create User" to save

### Editing a User
1. Click the edit icon (pencil) next to any user
2. Modify the information in the form
3. Click "Update User" to save changes

### Deleting a User
1. Click the delete icon (trash) next to any user
2. Confirm the deletion in the dialog
3. User will be removed from the list

### Searching Users
1. Type in the search bar at the top
2. Results filter in real-time across:
   - Name
   - Username
   - Email
   - Phone
   - Website

### Dark Mode
1. Click the theme toggle button in the header
2. Theme preference is saved automatically
3. Works across page refreshes

## 💡 Code Highlights

### React Hooks Used
- **useState** - Component state management
- **useEffect** - Side effects and lifecycle
- **useMemo** - Memoized calculations
- **useCallback** - Memoized functions
- **Custom Hooks** - Reusable logic extraction

### Best Practices Implemented
- ✅ Functional components with hooks
- ✅ Separation of concerns (services, components, hooks)
- ✅ Reusable components
- ✅ Custom hooks for shared logic
- ✅ Proper error handling
- ✅ Loading states
- ✅ Form validation
- ✅ Accessibility (ARIA labels, keyboard navigation)
- ✅ Responsive design
- ✅ Performance optimization (memoization)
- ✅ Clean code with comments
- ✅ Dark mode support

## 🎨 Customization

### Styling
The app uses Tailwind CSS with dark mode support. To customize:
- Edit `tailwind.config.js` for theme customization
- Modify `src/index.css` for global styles
- Update component classes for specific styling

### Components
All components are modular and reusable:
- Customize Button variants in `src/components/ui/Button.jsx`
- Modify Input styling in `src/components/ui/Input.jsx`
- Update colors and spacing in component files

### API Integration
Modify `src/services/api.js` to:
- Change base URL
- Add authentication headers
- Customize interceptors
- Add new endpoints

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is busy, Vite will automatically use the next available port.

### Tailwind Not Working
- Ensure `postcss.config.js` exists
- Verify Tailwind directives in `src/index.css`
- Restart the dev server after config changes

### API Errors
- Check your internet connection
- Verify JSONPlaceholder API is accessible
- Check browser console for detailed error messages

### Dark Mode Not Persisting
- Clear browser localStorage
- Check if localStorage is enabled in browser settings

## 📦 Production Build

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder. To preview:

```bash
npm run preview
```

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Deploy to GitHub Pages
1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/crud-app",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy: `npm run deploy`

## 📚 Learning Resources

### React
- [React Documentation](https://react.dev)
- [React Hooks Guide](https://react.dev/reference/react)

### Tailwind CSS
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Tailwind UI Components](https://tailwindui.com)

### Axios
- [Axios Documentation](https://axios-http.com)

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React, Vite, Axios, and Tailwind CSS**

*Perfect for portfolio projects, interviews, and learning modern React development!*
