# LUXE - Luxury Real Estate Platform

A sophisticated luxury real estate platform built with React, featuring editorial-style property listings, immersive animations, and a premium user experience.

## 🏠 Features

- **Immersive Landing Page** - Hero section with stunning visuals and smooth animations
- **Property Listings** - Editorial grid layout with search and filtering capabilities
- **Property Details** - Comprehensive property information with contact forms
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Framer Motion powered interactions and transitions
- **Modern UI** - Glassmorphism effects, custom color palette, and premium typography

## 🛠 Tech Stack

- **Frontend**: React 18
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Material Symbols
- **Typography**: Noto Serif & Manrope

## 📁 Project Structure

```
src/
├── components/
│   ├── Navigation.js      # Top navigation bar
│   ├── BottomNav.js       # Mobile bottom navigation
│   └── PropertyCard.js    # Property listing card component
├── pages/
│   ├── LandingPage.js     # Immersive landing page
│   ├── PropertyListing.js # Property grid with search
│   └── PropertyDetail.js  # Individual property page
├── data/
│   └── properties.js      # Sample property data
├── App.js                 # Main app with routing
├── index.css              # Global styles and Tailwind
└── index.js               # App entry point
```

## 🎨 Design System

### Color Palette
- **Primary**: #f2ca50 (Gold)
- **Background**: #131313 (Dark)
- **Surface**: #201f1f (Slightly lighter dark)
- **On Surface**: #e5e2e1 (Light text)

### Typography
- **Headlines**: Noto Serif
- **Body**: Manrope
- **Labels**: Manrope

### Key Components
- Glass morphism effects with backdrop blur
- Gradient buttons with hover states
- Smooth transitions and micro-interactions
- Editorial-style property cards

## 🚀 Getting Started

1. **Install dependencies**:
```bash
npm install
```

2. **Start the development server**:
```bash
npm start
```

3. **Open your browser**:
Navigate to `http://localhost:3000`

## 📱 Pages

### 1. Landing Page (`/`)
- Hero section with background video/image
- Call-to-action buttons
- Smooth scroll animations
- Glass morphism search bar

### 2. Property Listings (`/properties`)
- Grid layout with property cards
- Search functionality
- Filter by location, price, property type
- Sort options
- Responsive masonry layout

### 3. Property Detail (`/property/:id`)
- Full-screen hero image
- Property specifications
- Amenities list
- Curator's notes
- Contact form for viewings

## 🎯 Key Features

### Animations
- Staggered fade-in effects
- Hover states on property cards
- Smooth page transitions
- Scroll-triggered animations

### Search & Filter
- Real-time search
- Filter by property type
- Sort by price and date
- Location-based filtering

### Responsive Design
- Mobile-first approach
- Adaptive layouts
- Touch-friendly interactions
- Optimized images

## 🔧 Customization

### Adding New Properties
Edit `src/data/properties.js` to add new property listings:

```javascript
{
  id: 7,
  title: "Property Name",
  slug: "property-slug",
  price: 10000000,
  location: {
    city: "City",
    region: "State",
    coordinates: { lat: 0, lng: 0 }
  },
  specs: {
    beds: 4,
    baths: 3,
    sqft: 3000,
    lotSize: 1.0
  },
  category: "Modernist",
  images: [/* image objects */],
  description: "Property description",
  amenities: ["Amenity 1", "Amenity 2"],
  curatorNote: "Curator's note",
  featured: true
}
```

### Custom Colors
Modify `tailwind.config.js` to update the color palette:

```javascript
colors: {
  primary: "#your-color",
  // ... other colors
}
```

## 🌟 Future Enhancements

- [ ] Backend integration with MERN stack
- [ ] User authentication
- [ ] Saved properties/favorites
- [ ] Advanced filtering with map view
- [ ] Virtual tours
- [ ] Mortgage calculator
- [ ] Multi-language support

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

Built with ❤️ for the luxury real estate market
