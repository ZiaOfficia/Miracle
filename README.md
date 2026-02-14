# LuxeEstate - Luxury Real Estate Website

A modern, elegant, and fully responsive luxury real estate website built with HTML, CSS, and JavaScript.

## Features

### 🎨 Design & UI
- **Elegant Typography**: Playfair Display for headings and Montserrat for body text
- **Sophisticated Color Palette**: Gold accents (#d4af37) with dark charcoal (#2c2c2c)
- **Smooth Animations**: Fade-ins, slide-ups, and parallax effects
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices

### 🏠 Sections
1. **Hero Section**: Eye-catching landing with call-to-action buttons
2. **Property Search**: Advanced search form with filters
3. **Featured Properties**: Grid showcase with 6 luxury properties
4. **Services**: 6 comprehensive real estate services
5. **Statistics**: Animated counter showing company achievements
6. **About**: Company overview with key features
7. **Testimonials**: Client reviews with ratings
8. **Call-to-Action**: Conversion-focused section
9. **Footer**: Complete site navigation and contact info

### 🔧 Functionality
- **Contact Modal**: Professional inquiry form
- **Firebase Integration**: Data storage for inquiries
- **Smooth Scrolling**: Navigation with smooth transitions
- **Mobile Menu**: Responsive hamburger navigation
- **Lazy Loading**: Optimized image loading
- **Form Validation**: Real-time input validation
- **Scroll-to-Top**: Quick navigation button
- **Counter Animation**: Stats that count up on scroll

### ⚡ Performance
- Throttled scroll events
- Debounced resize handlers
- Intersection Observer for animations
- Optimized CSS transitions
- Minimal JavaScript bundle

## File Structure

```
realestate-luxury/
├── index.html          # Main HTML file
├── styles.css          # All styles and responsive design
├── app.js              # JavaScript functionality
└── README.md           # This file
```

## Installation & Usage

### Quick Start
1. Extract the ZIP file
2. Open `index.html` in a modern web browser
3. No build process required!

### Firebase Setup (Optional)
To enable the contact form submission to Firebase:

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Enable Anonymous Authentication
4. Add your Firebase config to `app.js`:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID"
};
```

### Customization Guide

#### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary: #2c2c2c;      /* Main dark color */
    --secondary: #d4af37;    /* Gold accent */
    --accent: #8b6f47;       /* Brown accent */
    --light: #f8f6f3;        /* Light background */
}
```

#### Content
- **Company Name**: Search for "LuxeEstate" and replace
- **Contact Info**: Update footer section in `index.html`
- **Property Listings**: Edit the `.property-card` sections
- **Images**: Replace Unsplash URLs with your own images

#### Typography
Replace Google Fonts in `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap" rel="stylesheet">
```

Then update CSS:
```css
--font-display: 'Your Display Font', serif;
--font-body: 'Your Body Font', sans-serif;
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Breakdown

### Navigation
- Fixed header with scroll effect
- Transparent when at top, solid when scrolled
- Mobile-responsive hamburger menu
- Smooth scroll to sections

### Property Cards
- Hover effects with image zoom
- Overlay with "View Details" button
- Property badges (Featured, New, Hot Deal)
- Key stats: bedrooms, bathrooms, square footage

### Forms
- Contact inquiry modal
- Property search with filters
- Real-time validation
- Success/error messages

### Animations
- Fade-in on scroll
- Counter animations for statistics
- Parallax hero section
- Smooth transitions throughout

## SEO & Accessibility
- Semantic HTML5 elements
- Alt text for images
- ARIA labels for interactive elements
- Mobile-friendly meta viewport
- Fast loading times

## Performance Optimization
- CSS-only animations where possible
- Throttled scroll listeners
- Debounced resize handlers
- Intersection Observer for lazy loading
- Minimal external dependencies

## Credits
- **Fonts**: Google Fonts (Playfair Display, Montserrat)
- **Images**: Unsplash (placeholder images)
- **Icons**: Emoji (native support)
- **Firebase**: Backend infrastructure

## License
This project is provided as-is for personal or commercial use.

## Support
For questions or customization requests, please contact your development team.

## Version
1.0.0 - February 2026

---

**Built with ❤️ for luxury real estate professionals**
