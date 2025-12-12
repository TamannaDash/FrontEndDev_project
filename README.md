# Test Your Knowledge - Quiz Application

A modern, interactive quiz application built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, a pixel-perfect design from Figma, and an engaging user experience.

![Quiz Application](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **4 Interactive Questions** with multiple-choice answers
- **Smooth Animations** using Framer Motion
- **Score Counter Animation** - Odometer-style counting from 0% to final score
- **Animated Mascot** - Cute waving paw on the first question
- **Progress Indicators** - Visual progress tracking through questions
- **Responsive Design** - Works perfectly on all screen sizes
- **Pixel-Perfect UI** - Designed to match Figma specifications exactly
- **Start Again** - Retake the quiz anytime

## 🎨 Design Highlights

- **Gradient Background** - Beautiful cyan-to-blue gradient backdrop
- **Custom Typography** - Playfair Display italic serif for the title
- **Subtle Animations** - Smooth transitions between questions
- **Interactive Elements** - Hover states and visual feedback on selections

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/TamannaDash/FrontEndDev_project.git
   cd FrontEndDev_project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** | React framework with App Router & Turbopack |
| **TypeScript** | Type-safe development |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Smooth animations and transitions |
| **Playfair Display** | Custom Google Font for title |
| **Lucide React** | Icon library for UI elements |

## 📁 Project Structure

```
frontend-intern-assignment/
├── app/
│   ├── globals.css          # Global styles & color palette
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main quiz component
├── lib/
│   └── utils.ts              # Utility functions
├── public/
│   └── paw.gif               # Animated mascot asset
├── package.json
└── README.md
```

## 🎯 How It Works

1. **Answer Questions** - Select one answer per question
2. **Navigate** - Use Back/Next buttons to move between questions
3. **Submit** - Click Submit on the final question
4. **View Results** - Watch your score count up from 0% to your final percentage
5. **Retry** - Click "Start Again" to retake the quiz

## 🔑 Key Features Explained

### Score Animation
The score uses a custom counter component that:
- Waits 1 second at 0% (building anticipation)
- Animates up to the final percentage over 2 seconds
- Uses Framer Motion's `useMotionValue` for smooth transitions

### Question Flow
- Progress bars indicate which question you're on
- Smooth slide transitions between questions
- Selected answers are preserved when navigating back

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly button sizes

## 🎨 Color Palette

```css
Background Gradient: #D5E9F7 → #7DD3FC
Card: #FFFFFF with #A5D6F0 border
Title: #0E7490 (cyan-700)
Question Background: #E0F2FE
Options: #F3F4F6
Accent: #BAE6FD
```

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy with one click!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/TamannaDash/FrontEndDev_project)

### Deploy to Netlify

1. Run `npm run build`
2. Upload the `.next` folder to [Netlify](https://netlify.com)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Tamanna Dash**
- GitHub: [@TamannaDash](https://github.com/TamannaDash)

## 🙏 Acknowledgments

- Design inspiration from Figma community
- Built as part of a Frontend Developer Intern Assignment
- Special thanks to the Next.js and Tailwind CSS teams

---

**⭐ If you like this project, please give it a star on GitHub!**
