# VersaShirt - Premium E-Commerce Landing Page

A stunning, high-conversion e-commerce landing page for a versatile men's fashion product built with React, Next.js, Tailwind CSS, and Framer Motion.

## 🎯 Features

### Design & Animation
- **Futuristic Dark Theme**: Premium purple, blue, and black gradient color scheme
- **Glassmorphism UI**: Frosted glass effects with soft shadows
- **Smooth Animations**: Scroll-triggered animations, hover effects, and micro-interactions
- **3D Elements**: Floating components and parallax effects
- **Auto-rotating Hero**: Dynamic product showcase with auto-changing scenarios

### Sections (7 Total)

1. **Hero Section** - Full-screen impact with rotating product showcase
2. **Modes Section** - 6 use-case cards (Office, Party, Gym, Festival, Casual, Sports)
3. **Features Section** - Product capabilities with icons and descriptions
4. **Comparison Section** - VersaShirt vs. normal shirts comparison table
5. **Testimonials Section** - Customer reviews with ratings
6. **Pricing Section** - 3 pricing tiers with bundle offers
7. **FAQ Section** - Expandable frequently asked questions

### Technical Highlights
- **Responsive Design**: Mobile-first approach, optimized for all screen sizes
- **Performance**: Image optimization with Next.js Image component
- **Accessibility**: Semantic HTML, ARIA attributes
- **SEO Optimized**: Metadata, Open Graph tags
- **Smooth Scrolling**: Native scroll behavior with anchor links

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS with custom design tokens
- **Animation**: Framer Motion for smooth, performant animations
- **Images**: Next.js Image component with optimization
- **Typography**: Geist font family (Google Fonts)

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone <your-repo>

# Install dependencies
npm install
# or
pnpm install
# or
yarn install

# Run the development server
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 📂 Project Structure

```
components/
├── navbar.tsx          # Sticky navigation with scroll detection
├── hero.tsx            # Full-screen hero with rotating scenarios
├── modes.tsx           # 6-card use-case showcase
├── features.tsx        # Product features grid
├── comparison.tsx      # Feature comparison table
├── testimonials.tsx    # Customer testimonials
├── pricing.tsx         # Pricing tiers with offers
├── faq.tsx             # Expandable FAQ section
└── footer.tsx          # Footer with links

public/
├── hero-shirt.jpg      # Product hero image
├── office-mode.jpg     # Office scenario
├── party-mode.jpg      # Party scenario
├── gym-mode.jpg        # Gym scenario
├── festival-mode.jpg   # Festival scenario
├── casual-mode.jpg     # Casual scenario
└── sports-mode.jpg     # Sports scenario
```

## 🎨 Design System

### Color Palette
- **Primary**: Purple (#a78bfa) - Main accent
- **Secondary**: Blue (#60a5fa) - Complementary accent
- **Accent**: Orange (#f97316) - Highlights
- **Background**: Deep Navy (#0a0e27)
- **Text**: Light Gray (#f5f7fa)
- **Borders**: Dark Gray (#1f2937)

### Typography
- **Headings**: Geist Bold (up to 7xl)
- **Body**: Geist Regular (16px base)

## 🎬 Animation Highlights

- **Navbar**: Fade-in + blur on scroll
- **Hero**: Staggered text animations, rotating background gradients
- **Cards**: Hover lift effects, glow borders on interaction
- **Testimonials**: Scale and fade transitions
- **Pricing**: Pulsing glow on popular tier
- **FAQ**: Expandable with smooth height animations

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (full-width, single column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3+ columns)

## ✨ Key Interactions

1. **Sticky Navigation**: Updates styling on scroll
2. **Auto-rotating Hero**: Cycles through scenarios every 4 seconds
3. **Smooth Scrolling**: Click nav links to smoothly scroll to sections
4. **Hover States**: Cards lift and glow on hover
5. **Expandable FAQ**: Smooth open/close animations
6. **CTA Buttons**: Glow effect with shadow on hover

## 🔧 Customization

### Update Content
Edit component files to change:
- Product name: Change "VersaShirt" throughout
- Pricing tiers: Modify `pricing.tsx`
- Features: Update `features.tsx` arrays
- Testimonials: Edit testimonial data in `testimonials.tsx`

### Update Colors
Edit `/app/globals.css` CSS variables:
```css
--primary: #a78bfa;      /* Purple */
--secondary: #60a5fa;    /* Blue */
--accent: #f97316;       /* Orange */
--background: #0a0e27;   /* Dark navy */
```

### Update Images
Replace images in `/public/` folder:
- Hero product image
- Scenario images (office, party, gym, festival, casual, sports)

## 📊 Performance Optimizations

- Image lazy loading with Next.js Image component
- Code splitting and dynamic imports
- CSS-in-JS with Tailwind (optimized bundle)
- Hardware-accelerated animations with Framer Motion
- Smooth scroll behavior

## 🌐 SEO

- Metadata with proper title and description
- Open Graph tags for social sharing
- Semantic HTML elements
- Alt text for all images
- Mobile-friendly viewport settings

## 📝 License

This project is open source and available under the MIT License.

---

Built with ❤️ using v0 and Vercel's modern web stack.
