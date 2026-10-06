# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for George Taschina - a Senior Software Engineer with 6+ years of experience. Built with Nuxt 4, TypeScript, and Tailwind CSS featuring a distinctive **terminal/code-editor inspired design** that reflects his backend engineering expertise.

**Design Philosophy**: Not a generic portfolio — uses terminal windows, code syntax highlighting, git-log style timelines, and monospace typography to create a memorable, developer-authentic experience.

## Development Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run preview  # Preview production build
npm run generate # Generate static site
```

## Architecture

### Tech Stack
- **Framework**: Nuxt 4 (compatibility version 4)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom terminal-inspired theme
- **Icons**: lucide-vue-next

### Project Structure
```
app/
├── app.vue                    # Root component
├── assets/css/main.css        # Terminal-inspired theme & utilities
├── components/
│   ├── layout/
│   │   ├── TheNavbar.vue      # Minimal nav with monospace font
│   │   └── TheFooter.vue      # Simple footer
│   └── sections/
│       ├── HeroSection.vue    # Terminal window + typing animation
│       ├── ServicesSection.vue # The offer: fixed-scope 4-week AI sprint + demo
│       ├── AboutSection.vue   # Skills as config file display
│       ├── ExperienceSection.vue # Git-log style career timeline
│       ├── ProjectsSection.vue   # Metric-focused project cards
│       └── ContactSection.vue    # Terminal-style contact info
├── layouts/
│   └── default.vue            # Navbar + slot + Footer
├── lib/
│   └── utils.ts               # cn() helper
└── pages/
    └── index.vue              # Single page with all sections

public/                        # Static assets
nuxt.config.ts                 # Nuxt + SEO configuration
tailwind.config.ts             # Theme configuration
```

### Design System

**Color Palette** (Terminal-inspired):
- Background: Near-black (`220 20% 4%`)
- Primary: Terminal green (`142 70% 45%`) - for highlights, success
- Accent: Amber (`38 90% 55%`) - for special emphasis
- Code syntax colors for visual interest

**Key CSS Classes**:
- `.terminal-window` - macOS-style window with traffic light dots
- `.terminal-body` - Monospace font container
- `.code-*` - Syntax highlighting (keyword, string, function, etc.)
- `.cursor` - Blinking terminal cursor
- `.glow-text` - Glowing primary color effect
- `.metric-card` - Card with left accent border
- `.timeline-item` - Git-commit style timeline
- `.tech-tag` - Monospace technology badges
- `.section-divider` - Numbered section headers

**Typography**:
- Headers: Inter (sans-serif)
- Code/UI: JetBrains Mono (monospace)

### Key Features

1. **Typing Animation**: Hero section types "george.execute()" on load
2. **Code Display**: Skills shown as TypeScript config object
3. **Git Log Timeline**: Work history styled as commit log with hashes
4. **Metric Highlights**: Key achievements (30% conversions, 0 downtime) prominently displayed
5. **Terminal Contact**: Contact info shown as shell commands

### Component Naming Convention
- Layout: `LayoutTheNavbar`, `LayoutTheFooter`
- Sections: `SectionsHeroSection`, `SectionsAboutSection`, etc.

### Deployment
- **Build output**: `.output/` directory
- **Preview**: `node .output/server/index.mjs`
