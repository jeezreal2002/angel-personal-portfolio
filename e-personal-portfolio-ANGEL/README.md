# Golden Rhythm - Personal Portfolio

A beautiful, modern personal portfolio website for Angel Ave Labastida Cuarteros, featuring warm elegance with neo-minimal motion and culinary-inspired design elements.

## 🌟 Features

### Design System
- **Color Palette**: Champagne Gold, Ivory Mist, Muted Raspberry, Midnight Slate, Soft Amber, Warm Charcoal
- **Typography**: Clash Display for headings, Work Sans for body text, Cormorant Garamond for quotes
- **Glassmorphic UI**: Modern glass cards with blur effects and golden accents
- **Responsive Design**: Mobile-first approach with optimized breakpoints

### Sections
1. **Hero Section**: Animated introduction with floating particles and gradient background
2. **About**: Two-column layout with highlights and inspirational quote
3. **Education**: Animated vertical timeline with golden nodes
4. **Achievements**: Interactive grid with filtering and hover effects
5. **Skills**: Dynamic bubble layout with physics-based animations
6. **Certificates**: Masonry grid with lightbox gallery
7. **Contact**: Validated form with glassmorphic styling

### Interactive Features
- Smooth scroll navigation with progress indicator
- Mobile-responsive hamburger menu with full-screen overlay
- Intersection Observer animations for scroll-triggered effects
- Achievement filtering by category
- Certificate lightbox gallery
- Form validation with real-time feedback
- Keyboard accessibility support

### Animations
- Staggered fade-up animations on page load
- Timeline drawing animation
- Skill bubble hover physics
- Achievement card hover effects
- Floating ambient particles
- Golden shimmer effect on name
- Smooth hover transitions throughout

## 🚀 Getting Started

1. **Local Development**:
   ```bash
   # Simply open index.html in your browser
   open index.html
   
   # Or use a local server (recommended)
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

2. **Live Server** (VS Code):
   - Install "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎨 Customization

### Colors
Edit the CSS custom properties in `style.css`:
```css
:root {
  --champagne-gold: #F3E5AB;
  --ivory-mist: #FFF5E1;
  --muted-raspberry: #E85D75;
  /* ... other colors */
}
```

### Content
Update the content in `index.html` sections:
- Hero text and tagline
- About description and highlights
- Education timeline entries
- Achievement cards
- Skills list
- Contact information

### Images
Replace placeholder images with actual photos:
- Hero portrait: Update src in `.portrait` img tag
- About section image: Update src in `.about-portrait` img tag
- Certificate thumbnails: Update src in `.cert-thumbnail` img tags

## 📊 Performance Features

- Lazy loading for images
- Throttled scroll events (~60fps)
- Reduced motion support for accessibility
- Optimized animations with CSS transforms
- Minimal JavaScript bundle size

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for all interactive elements
- High contrast mode support
- Reduced motion preference respect
- Screen reader friendly

## 🔧 Advanced Features

### Email Integration (Optional)
To enable contact form email sending, uncomment and configure EmailJS in `script.js`:

```javascript
// Initialize EmailJS
emailjs.init("YOUR_USER_ID");

// Configure service and template IDs
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
```

### Analytics (Optional)
To add Google Analytics tracking, uncomment the tracking functions in `script.js` and add your GA tracking code.

### Service Worker (Optional)
For offline functionality, uncomment the service worker registration in `script.js` and create a `sw.js` file.

## 📦 File Structure

```
/
├── index.html          # Main HTML structure
├── style.css           # Complete styling with design system
├── script.js           # Interactive functionality
└── README.md           # This file
```

## 🎯 Key Design Principles

1. **Warm Elegance**: Golden color palette with soft, welcoming tones
2. **Neo-Minimal Motion**: Subtle, purposeful animations that enhance UX
3. **Culinary Inspiration**: Colors and textures reflecting hospitality industry
4. **Professional Polish**: Clean layout showing attention to detail
5. **Accessible Design**: Inclusive experience for all users

## 🌐 Deployment

Deploy easily to any static hosting service:

- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Push to a repository and enable Pages
- **Firebase Hosting**: Use `firebase deploy`

## 💫 Browser Testing Checklist

- [ ] Navigation smooth scroll works
- [ ] Mobile menu opens/closes properly
- [ ] Timeline animation triggers on scroll
- [ ] Achievement filtering functions correctly
- [ ] Skills hover effects work on desktop
- [ ] Certificate lightbox opens and closes
- [ ] Contact form validation works
- [ ] Responsive breakpoints look good
- [ ] Animations respect `prefers-reduced-motion`

---

**Designed with warmth and precision** ✨

Built with modern web technologies and attention to accessibility, performance, and user experience.
