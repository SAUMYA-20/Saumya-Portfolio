# Saumya Kharwar - Portfolio Website

A modern, interactive, and visually stunning one-page portfolio website built with React, Vite, and Three.js. Features a beautiful light pink and green glossy theme with 3D interactive elements.

## 🚀 Features

- **One-Page Design**: Smooth scrolling navigation between sections
- **3D Interactive Elements**: Three.js powered 3D sphere in the hero section
- **Modern UI/UX**: Glossy glassmorphism effects with light pink and green theme
- **Responsive Design**: Fully responsive across all devices
- **Sections**: Home, About, Projects, Achievements & Certificates, Contact

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for R3F
- **Framer Motion** - Animation library
- **React Icons** - Icon library

## 📦 Installation & Setup

### Prerequisites

Make sure you have Node.js (v16 or higher) and npm installed on your system.

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all the required dependencies including:
- React and React DOM
- Three.js and React Three Fiber
- Framer Motion
- React Icons
- Vite and related plugins

### Step 2: Start Development Server

Run the development server:

```bash
npm run dev
```

The website will be available at `http://localhost:5173` (or the port shown in your terminal).

### Step 3: Build for Production

When you're ready to deploy, create a production build:

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

### Step 4: Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
portfolio-saumya/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Achievements.jsx
│   │   └── Contact.jsx
│   ├── App.jsx          # Main app component
│   ├── App.css          # App styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## 🎨 Customization

### Colors

The color scheme is defined in `src/index.css`:

```css
:root {
  --pink-light: #ffd6e8;
  --pink-medium: #ffb3d9;
  --pink-dark: #ff99cc;
  --green-light: #d4f4dd;
  --green-medium: #a8e9c1;
  --green-dark: #7dd3a5;
}
```

### Content

Update the content in each component file:
- **About**: `src/components/About.jsx` - Education, work experience, skills
- **Projects**: `src/components/Projects.jsx` - Project details
- **Achievements**: `src/components/Achievements.jsx` - Achievements and certificates
- **Contact**: `src/components/Contact.jsx` - Contact information

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and configure the build settings
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

### Deploy to GitHub Pages

1. Install `gh-pages`: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎯 Features Breakdown

### Navigation
- Fixed navbar with smooth scroll to sections
- Active section highlighting
- Responsive mobile menu

### Home Section
- Animated 3D sphere using Three.js
- Gradient text effects
- Call-to-action buttons

### About Section
- Education timeline
- Work experience cards
- Skills grid with tags

### Projects Section
- Project cards with hover effects
- Featured project badges
- Links to GitHub and live demos

### Achievements Section
- Achievement cards with icons
- Competitive programming links
- Certificate highlights

### Contact Section
- Contact information cards
- Social media links
- Footer

## 🔧 Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically use the next available port. You can also specify a port:

```bash
npm run dev -- --port 3000
```

### Three.js Not Loading

Make sure all dependencies are installed:
```bash
npm install three @react-three/fiber @react-three/drei
```

### Build Errors

Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Saumya Kharwar**
- Email: saumya20personal@gmail.com
- LinkedIn: [saumya-kharwar](https://www.linkedin.com/in/saumya-kharwar)
- GitHub: [SAUMYA-20](https://github.com/SAUMYA-20)

---

Made with ❤️ using React, Three.js, and Vite

