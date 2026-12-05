
# ResumeCraft - Free Online Resume Builder

ResumeCraft is a modern, ATS-friendly resume builder built with React, Vite, and Tailwind CSS. Create professional resumes with 60+ templates - completely free, no watermark, no credit card required.


## 📸 ResumeFlow Screenshots

<table>
  <tr>
    <td align="center">
      <strong>🏠 Home Page</strong>
    </td>
    <td align="center">
      <strong>🔐 Login Page</strong>
    </td>
  </tr>
  <tr>
    <td>
      <img src="public/screenshots/resumeflow-home.png" width="450" alt="ResumeFlow Home Page"/>
    </td>
    <td>
      <img src="public/screenshots/resumeflow-login.png" width="450" alt="ResumeFlow Login Page"/>
    </td>
  </tr>
</table>

## Features

- 🎨 **60+ Professional Templates** - Covering all industries and experience levels
- 📱 **Fully Responsive** - Fluid typography that scales beautifully from mobile to ultra-wide displays
- ♿ **Accessibility First** - WCAG 2.1 AA compliant
- 🤖 **ATS-Friendly** - Optimized to pass Applicant Tracking Systems
- 🎯 **Free Forever** - No watermarks, no paywalls, no hidden fees
- ⚡ **Lightning Fast** - Built with Vite for optimal performance
- 🎭 **Smooth Animations** - Powered by Framer Motion

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework with custom fluid typography system
- **Framer Motion** - Production-ready animation library
- **Lucide React** - Beautiful, consistent icon set

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Fluid Typography System

ResumeCraft uses CSS `clamp()` for fully responsive, fluid typography that scales smoothly across all viewport sizes:

- **Hero H1**: `clamp(2rem, 4vw + 1.2rem, 6.5rem)` - scales from ~32px on mobile to 104px on ultra-wide
- **H2 Headings**: `clamp(1.75rem, 2.5vw + 1rem, 3rem)` - scales from ~28px to 48px
- **Body Text**: `clamp(0.875rem, 0.4vw + 0.8rem, 1.125rem)` - scales from ~14px to 18px

Typography is configured in `tailwind.config.js` and tested at standard breakpoints: 375px, 390px, 768px, 1024px, 1440px, 1920px, and 2560px.

## Project Structure

```
src/
├── components/
│   ├── home/          # Landing page components
│   ├── resume/        # Resume builder components
│   └── ...
├── data/              # Resume data and templates
├── pages/             # Page components
└── main.jsx           # App entry point
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

