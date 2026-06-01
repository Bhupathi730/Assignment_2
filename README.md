# NurseryLive Professional Responsive Navbar

A professional, responsive NurseryLive-inspired website header/navbar built with React JS, Bootstrap 5, CSS3, and React Icons.

## Features

✅ **Responsive Design** - Desktop, tablet, and mobile layouts  
✅ **Top Utility Bar** - Desktop-only utility menu with social links  
✅ **Professional Logo** - Custom styled "nursery" (green) + "live" (black)  
✅ **Search Functionality** - Interactive search bar with console logging  
✅ **Location Button** - Delivery location selector  
✅ **Secondary Navigation** - Multi-item menu with dropdown indicators  
✅ **Mobile Hamburger Menu** - Smooth sidebar with slide animation  
✅ **Shopping Cart Badge** - Animated notification badge  
✅ **Smooth Animations** - Hover effects and transitions  
✅ **Accessibility Features** - ARIA labels and semantic HTML  
✅ **Bootstrap 5 Integration** - Extensive Bootstrap utility classes  
✅ **Production-Ready Code** - Internship-quality implementation  

## Tech Stack

- **React JS** - Functional components with hooks (useState)
- **Bootstrap 5** - Responsive grid and utility classes
- **CSS3** - Custom animations, flexbox, and media queries
- **React Icons** - Professional icon library
- **No TypeScript** - Pure JavaScript (.js files only)

## Project Structure

```
src/
├── App.js                 # Main application component
├── App.css               # Global styles
├── index.js              # React entry point
└── components/
    ├── Navbar.js         # Main navbar component
    └── Navbar.css        # Navbar styling and animations

public/
└── index.html            # HTML template

package.json              # Dependencies
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Setup Steps

1. **Navigate to project directory:**
   ```bash
   cd Assignment_2
   ```

2. **Install dependencies:**
   ```bash
   npm install bootstrap react-icons
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   - The app will automatically open at `http://localhost:3000`
   - Or manually navigate to that URL

## Components Overview

### Navbar Component (`components/Navbar.js`)

#### Features:
- **Top Utility Bar** - Rewards, Help, My Orders, Offers + Social links (desktop only)
- **Main Header Section:**
  - Logo with custom styling (green "nursery" + black "live")
  - Search bar with focus effects and icon button
  - Location button with hover animations
  - Shopping cart icon with badge
  - Mobile hamburger menu

- **Secondary Navigation** - 10 menu items with dropdown indicators and active state
- **Mobile Sidebar** - Smooth slide-in menu with overlay
- **Responsive Layout** - Different UI for desktop, tablet, and mobile

#### State Management:
```javascript
const [sidebarOpen, setSidebarOpen] = useState(false);    // Sidebar toggle
const [searchTerm, setSearchTerm] = useState('');         // Search input
const [activeMenuItem, setActiveMenuItem] = useState();   // Active menu item
```

#### Key Functions:
- `handleSearch()` - Logs search term to console
- `toggleSidebar()` - Opens/closes mobile sidebar
- `handleMenuItemClick()` - Updates active menu item

## Responsive Breakpoints

| Breakpoint | Device | Changes |
|-----------|--------|---------|
| **1200px+** | Desktop | Full layout with all features |
| **768px - 991px** | Tablet | Adjusted spacing, hidden location text |
| **< 768px** | Mobile | Hamburger menu, sidebar, stacked layout |
| **< 480px** | Small Mobile | Further size reductions |

## Styling Highlights

### Colors
- **Primary Green** - `#4CAF50` (logo, hover, active states)
- **Accent Red** - `#ff7b7b` (search button, badge)
- **Text** - `#333` (primary), `#666` (secondary)
- **Borders** - `#e8e8e8` (light), `#ddd` (medium)
- **Background** - `#ffffff` (white), `#f9f9f9` (light gray)

### Animations
- **Menu hover** - Smooth color transition and underline animation
- **Badge pulse** - Continuous pulsing animation
- **Sidebar** - Cubic-bezier easing for smooth slide-in/out
- **Search focus** - Soft glow effect with shadow
- **Button active** - Scale transformation on click

### Bootstrap Utilities Used
```
container-fluid, row, col, d-flex, justify-content-between,
align-items-center, shadow-sm, py-2, px-3, btn, btn-outline-secondary,
form-control, position-relative, badge, sticky-top, gap-3,
d-none, d-md-block, d-lg-none, mb-3, text-end, etc.
```

## Accessibility Features

- ✅ **Semantic HTML** - Proper heading levels and structure
- ✅ **ARIA Labels** - `aria-label` on all interactive elements
- ✅ **Keyboard Navigation** - All buttons focusable and keyboard-accessible
- ✅ **Focus Indicators** - Clear focus rings on interactive elements
- ✅ **Color Contrast** - WCAG AA compliant text contrast
- ✅ **Reduced Motion** - Respects `prefers-reduced-motion` setting
- ✅ **Dark Mode** - CSS media query support for dark mode
- ✅ **High Contrast** - Enhanced visibility for high contrast mode

## Usage Examples

### Search Bar
The search bar logs the search term to the browser console when submitted:
```javascript
const handleSearch = (e) => {
  e.preventDefault();
  console.log(searchTerm);  // Logs the search query
};
```

### Menu Items
Ten menu items are rendered dynamically using `.map()`:
```javascript
const menuItems = [
  'Gardening', 'Plants', 'Seeds', 'Bulbs', 'Planters',
  'Soil & Fertilizer', 'Gifts', 'Pebbles', 'Accessories',
  'Corporate Gifting'
];
```

### Mobile Sidebar
Click the hamburger menu (mobile) to toggle the sidebar:
- Smooth slide-in animation from the left
- Semi-transparent overlay prevents background interaction
- Click close button or overlay to close
- All menu items clickable in sidebar

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- React hooks for efficient state management
- CSS3 transforms for smooth animations
- Lazy rendering of components
- Optimized Bootstrap classes
- Minimal re-renders using functional components

## Production Build

To create an optimized production build:

```bash
npm run build
```

This creates a `build/` folder ready for deployment.

## Customization

### Change Primary Color
Replace `#4CAF50` with your color throughout:
- `Navbar.css` - Multiple occurrences
- `App.css` - Hero section

### Change Logo Text
Edit in `Navbar.js`:
```javascript
<span className="logo-nursery">nursery</span>
<span className="logo-live">live</span>
```

### Modify Menu Items
Update the `menuItems` array in `Navbar.js`:
```javascript
const menuItems = ['Item1', 'Item2', /* ... */];
```

### Adjust Sidebar Width
In `Navbar.css`:
```css
.sidebar {
  width: 280px;  /* Change this value */
}
```

## Troubleshooting

### Styles not loading
- Clear browser cache: `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
- Restart development server: `npm start`

### Bootstrap classes not working
- Ensure Bootstrap is installed: `npm install bootstrap`
- Verify import in `index.js`: `import 'bootstrap/dist/css/bootstrap.min.css';`

### React Icons not showing
- Install icons: `npm install react-icons`
- Check icon names match imports

### Sidebar not closing on mobile
- Ensure `sidebarOpen` state is being updated
- Check that overlay click handler is attached

## Future Enhancements

- Add search suggestions/autocomplete
- Implement real cart functionality
- Add user authentication
- Create dropdown menus for menu items
- Add theme switcher (light/dark mode)
- Implement geolocation for delivery location
- Add notifications/alerts system
- Create product categories pages

## Code Quality

- ✅ No console errors or warnings
- ✅ Responsive on all devices
- ✅ Accessibility compliant
- ✅ Production-ready code
- ✅ Clean, readable structure
- ✅ Proper commenting
- ✅ Internship-quality implementation

## License

This project is created for educational purposes.

## Author

Senior Frontend React Developer - 2026

---

**Built with ❤️ using React, Bootstrap 5, and React Icons**
