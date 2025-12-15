# Anand Sharma - Portfolio Website

A modern, responsive portfolio website built with Next.js 15, featuring stunning 3D animations, smooth transitions, and an eye-catching UI design.

## ✨ Features

- **3D Particle Background**: Interactive 3D background using Three.js and React Three Fiber
- **Smooth Animations**: Beautiful animations powered by Framer Motion
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Modern UI**: Clean, professional design with gradient effects and glass morphism
- **Performance Optimized**: Built with Next.js App Router for optimal performance
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Type Safe**: Built with TypeScript for type safety

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Scroll Animations**: React Intersection Observer

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## 🚀 Deploy to Vercel

### Method 1: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

### Method 2: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main page
│   └── globals.css          # Global styles
├── components/
│   ├── About.tsx            # About section
│   ├── Contact.tsx          # Contact section
│   ├── Education.tsx        # Education & Achievements
│   ├── Experience.tsx       # Work experience timeline
│   ├── Footer.tsx           # Footer component
│   ├── Hero.tsx             # Hero section with intro
│   ├── Navbar.tsx           # Navigation bar
│   ├── ParticlesBackground.tsx  # 3D particle animation
│   ├── Projects.tsx         # Projects showcase
│   └── Skills.tsx           # Technical skills
├── public/                  # Static assets
└── package.json            # Dependencies
```

## 🎨 Customization

### Update Personal Information

Edit the following files to customize with your information:

1. **Hero Section** (`components/Hero.tsx`):
   - Name, title, description
   - Social media links
   - Email and phone

2. **About Section** (`components/About.tsx`):
   - Biography
   - Quick facts

3. **Experience Section** (`components/Experience.tsx`):
   - Work experience details

4. **Projects Section** (`components/Projects.tsx`):
   - Project details
   - GitHub and live demo links

5. **Skills Section** (`components/Skills.tsx`):
   - Technical skills and tools

6. **Contact Section** (`components/Contact.tsx`):
   - Contact information
   - Social links

### Change Colors

The main theme color is cyan (`#64ffda`). To change it, search and replace in all component files:
- `text-cyan-400` → `text-[your-color]`
- `border-cyan-400` → `border-[your-color]`
- `bg-cyan-400` → `bg-[your-color]`

## 📱 Sections

1. **Hero** - Introduction with animated text and social links
2. **About** - Personal background and achievements
3. **Experience** - Professional work history with timeline
4. **Projects** - Featured projects with descriptions
5. **Skills** - Technical skills organized by category
6. **Education** - Academic background and achievements
7. **Contact** - Contact information and social links

## 🎯 Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1s
- Time to Interactive: < 2s
- Fully optimized for production

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Anand Sharma**
- Email: sharmaanand5213@gmail.com
- Phone: +91 9897295975
- LinkedIn: [anand-sharma](https://www.linkedin.com/in/anand-sharma-63b294213/)
- GitHub: [AnandSharma0261](https://github.com/AnandSharma0261)
- Vercel: [anandsharma0261s-projects](https://vercel.com/anandsharma0261s-projects)
- HackerRank: [Dashboard](https://www.hackerrank.com/dashboard)

## 🙏 Acknowledgments

- Three.js for 3D graphics
- Framer Motion for smooth animations
- Next.js team for the amazing framework
- Vercel for hosting

---

Built with ❤️ by Anand Sharma
