# Bella Vista Restaurant - Luxury Web Experience

A premium, highly responsive multi-page restaurant website built from scratch using clean, semantic **HTML5**, modern **CSS3** styling, and modular **ES6+ Vanilla JavaScript**. Designed with a sophisticated dark luxury aesthetic and warm gold highlights, this website offers a portfolio-worthy experience for both desktop and mobile clients.

---

## 🍽️ Project Overview

**Bella Vista** is a fictional fine dining establishment. This website acts as a premium digital storefront featuring a full-screen interactive landing experience, a detailed restaurant story, a filterable menu, a masonry image gallery with interactive lightbox pagination, a validated table reservation manager, and detailed contact portals with dark map integrations.

---

## ✨ Features

- **Luxury Design System**: A cohesive dark color theme (`#0A0B0D`) paired with metallic gold accents (`#D4AF37`), elegant Cinzel headings typography, and glassmorphic panels.
- **Fluid Responsiveness**: Completely optimized layout using custom CSS Media Queries adapting seamlessly to wide screens, tablets, and small phone screens.
- **Scroll Entrance Reveals**: Fade-ins and slide animations powered by `IntersectionObserver` triggering entrance transitions as elements enter viewport.
- **Interactive Full Menu**: Category-based food item filter controls powered by transition timers, preventing page reloads.
- **Dynamic Testimonial Carousel**: Multi-review quotes slider with autoplay timers, navigation arrows, and dynamic dot trackers.
- **Collapsible FAQ Accordion**: Expandable Q&A accordion headers with smooth height transition calculations.
- **Persisted Favorites System**: Interactive card heart buttons saving and retrieving user favorite dishes locally via `window.localStorage`.
- **Form Validator Engine**: Form validation in the reservation desk ensuring future dates, correct email patterns, phone lengths, and displaying tooltips before showing booking code sheets.
- **Masonry Lightbox Gallery**: Column-based images grid that launches a full-screen overlay slider with keyboard navigation support (Esc/Left/Right arrows).
- **Dark Theme Map**: An embedded Google Map styled with custom CSS hue and inversion filters.
- **Preloader Loading Screen**: A custom spinning preloader hiding once assets have loaded.

---

## 📂 Folder Structure

```text
Restaurant-Website/
│
├── index.html          # Homepage (Hero, About, Featured, Testimonials, FAQ)
├── menu.html           # Full Menu (Category filters, item cards grid)
├── about.html          # Heritage Page (Detailed story, stats, chef team, milestones)
├── reservation.html    # Reservation Desk (Interactive table booking form)
├── gallery.html        # Gallery Room (Masonry image grid with Lightbox modal)
├── contact.html        # Contact Portals (Info tiles, message form, map iframe)
│
├── css/
│   ├── style.css       # Core tokens, custom variables, layout grids, static structures
│   ├── responsive.css  # Mobile and tablet layout adaptations (Hamburger menu drawer)
│   └── animations.css  # Entrance transitions, keyframes, button pulses, image zoom effects
│
├── js/
│   ├── script.js       # Main controller (Sticky nav, mobile drawer, reveal observer, FAQ, testimonials)
│   ├── reservation.js  # Form verification, inputs validation, confirmation generation
│   └── gallery.js      # Lightbox modal triggers, keyboard listener, slides navigation
│
└── README.md           # Project documentation and guide
```

---

## 🛠️ Technologies Used

1. **HTML5**: Semantic tags layout representing high accessibility and SEO visibility.
2. **CSS3**: Custom HSL/HEX variables, Flexbox layouts, Grid cards, responsive media queries, and keyframe animations.
3. **Vanilla JavaScript (ES6)**: Dom querying, local storage bindings, click event listeners, translation slide loops, and date checks.
4. **Google Fonts**:
   - *Cinzel* (Serif display heading font for premium titles).
   - *Montserrat* (Sans-serif typography representing body content readability).
5. **FontAwesome CDN (v6.4.0)**: Icons for ratings, contact tiles, arrow navigations, and social links.
6. **Unsplash API/Images**: High resolution food, drinks, chef, and restaurant interior photography placeholders.

---

## 🚀 Installation & Running

Since this website is built with pure, native web standards (HTML5/CSS3/JS), **no builds, frameworks, or dependencies are required**.

### Option A: Local File System
1. Download or clone this directory.
2. Double-click [index.html](file:///c:/Users/Nidhi%20G/OneDrive/Desktop/Html%20project/index.html) to open the homepage directly in any standard browser.

### Option B: Local Development Server (Recommended)
Running through a local web server ensures correct asset resolution and keeps performance stats consistent:
1. If using VS Code, install the **Live Server** extension. Open the project folder and click **Go Live** in the status bar.
2. Alternatively, if Node.js is installed on your system, install and run `http-server`:
   ```bash
   npm install -g http-server
   http-server
   ```
3. Open `http://localhost:8080` in your web browser.

---

## 📈 Future Enhancements

- **Online Ordering Cart**: Build an active shopping cart for taking pick-up orders, connecting to Stripe checkout mockups.
- **Backend Booking Integration**: Sync the reservation desk to a database (e.g. Firebase or Node/Express server) to save table reservations.
- **SMS Notifications**: Integrate Twilio API on the booking backend to text guests reservation codes.
- **Admin Dashboard Panel**: Establish a private logins panel showing reservations by date, order tracking stats, and menu editors.
