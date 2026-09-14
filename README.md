# 🎧 boAt Lifestyle // AURA SOUND E-Commerce Web App

A modern, high-performance e-commerce web platform inspired by **boAt Lifestyle**, featuring dynamic product browsing, 3D interactive product visualization, responsive shopping cart, wishlist, multi-step checkout, and seamless GitHub Pages deployment.

---

## ✨ Features

- **🎧 Rich Product Catalog:** Explore wireless earbuds (Airdopes), noise-cancelling headphones (Nirvana), smartwatches, party speakers, and neckbands with high-res galleries and spec sheets.
- **🧊 Interactive 3D Visualizer:** Real-time 3D product view built with Three.js with dynamic 360° rotation and live colorway switching.
- **🛒 Shopping Cart & Drawer:** Instant slide-out drawer cart + full cart page with quantity adjustments, free shipping progress, and price breakdown.
- **❤️ Wishlist Management:** Save favorite audio gear with one click, preserved across browser sessions via local storage.
- **💳 Multi-Step Checkout:** Integrated shipping address inputs, coupon code validation system, and instant payment method selection.
- **🎉 Order Tracking & Celebration:** Order confirmation screen with celebratory confetti effects and simulated order tracking.
- **🔍 Instant Search & Filtering:** Filter gear by category, price ranges, customer ratings, and active deals.
- **📱 Fully Responsive & Dark Aesthetic:** Cyber-inspired dark theme with neon accents, glassmorphic cards, smooth micro-interactions, and mobile navigation.
- **🚀 GitHub Pages Ready:** Pre-configured with relative asset paths, zero-break client routing (`HashRouter`), and automated GitHub Actions workflow.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, JavaScript (ES Modules)
- **Tooling & Bundler:** Vite 6
- **Routing:** React Router v7 (`HashRouter` for GitHub Pages static hosting)
- **3D Graphics:** Three.js
- **Icons:** Lucide React
- **Animations & FX:** Canvas Confetti & Modern CSS3 Animations
- **Styling:** Vanilla CSS with design tokens, CSS variables, and modern glassmorphism

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (version 18 or higher recommended) installed.

### Installation

1. Clone or download the repository:
   ```bash
   git clone https://github.com/<divyansharma-sys>/<e-commerce-web>.git
   cd <Divyansh Sharma>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5180](http://localhost:5180) (or the port shown in your terminal) to view the app in your browser.

4. Build for production:
   ```bash
   npm run build
   ```
   The bundled production files will be output to the `dist/` directory.

---

## 🌐 Deploying to GitHub Pages

This repository is pre-configured to deploy automatically via **GitHub Actions** directly from your repository settings.

### Step-by-Step Guide:

1. **Initialize Git & Push to GitHub (if not already done):**
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit with boAt lifestyle store"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

2. **Enable GitHub Pages in Repository Settings:**
   - Go to your repository on [GitHub](https://github.com).
   - Click on the **Settings** tab.
   - On the left sidebar, click on **Pages** (under "Code and automation").
   - Under **Build and deployment** > **Source**, select **GitHub Actions**.

3. **Automatic Deployment:**
   - As soon as you push to `main` (or trigger it manually in the **Actions** tab), the included `.github/workflows/deploy.yml` workflow will build and publish your site.
   - Your live site will be accessible at:
     ```
     https://<your-username>.github.io/<your-repo-name>/
     ```

---

## 📁 Project Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions workflow for automatic deployment
├── public/                   # Static assets (favicons, SVG icons)
├── src/
│   ├── assets/               # Local images & product assets
│   ├── components/           # UI components (Navbar, Footer, 3D Canvas, Cart, etc.)
│   ├── context/              # React Context (Auth, Cart, Toast, Wishlist)
│   ├── data/                 # Products, categories, reviews, and coupon data
│   ├── pages/                # Page components (Home, Products, Detail, Checkout, etc.)
│   ├── utils/                # Helper utilities (currency formatting, storage)
│   ├── App.jsx               # Main router and route definitions
│   ├── index.css             # Design tokens, global styles, and utilities
│   └── main.jsx              # React DOM entry point
├── .gitignore                # Git ignore configuration
├── index.html                # HTML entry template
├── package.json              # Project scripts and dependencies
└── vite.config.js            # Vite configuration with relative base path
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
