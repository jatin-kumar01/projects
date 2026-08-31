# SkillBid Frontend

A modern React + Vite frontend for the SkillBid freelancing platform. Built with TypeScript, Tailwind CSS, and React Router for optimal performance and developer experience.

## Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation & Development

```bash
# Install dependencies
pnpm install

# Start development server (runs on http://localhost:5173)
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Tech Stack

- **React 19** - UI library
- **Vite 5.4** - Build tool for fast development
- **TypeScript 5.7** - Type safety
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **React Router 7.0** - Client-side routing
- **Axios 1.7** - HTTP client
- **Lucide React** - Icon library

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── layouts/     # Header, Footer, Layout
│   └── ui/          # Button, Card, Input
├── pages/           # Page components
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   └── NotFound.tsx
├── context/         # React Context (Authentication)
├── services/        # API layer (Axios)
├── data/            # Mock data
├── styles/          # Global styles
├── routes/          # Router configuration
├── lib/             # Utilities
├── App.tsx          # Root component
└── main.tsx         # Entry point
```

## Features

### Authentication
- Login/Register pages with form validation
- Role-based registration (Client/Freelancer)
- Context API for state management
- Mock authentication (ready for backend integration)

### UI Components
- **Button** - Multiple variants and states
- **Card** - Flexible card layout with subcomponents
- **Input** - Form inputs with icons
- **Header** - Navigation with responsive menu
- **Footer** - Multi-column layout

### Pages
- **Home** - Landing page with hero and features
- **Login** - User sign-in
- **Register** - User registration
- **404** - Not found page

## Configuration Files

- `vite.config.ts` - Vite configuration
- `tailwind.config.js` - Tailwind CSS theme
- `postcss.config.js` - PostCSS plugins
- `tsconfig.json` - TypeScript settings
- `.env.example` - Environment variables template

## Environment Setup

Copy `.env.example` to `.env` and configure:

```
VITE_API_BASE_URL=http://localhost:8000/api
```

## Development Tips

### Adding Components
Place new components in `src/components/` organized by type (ui, layouts, etc.)

### Adding Pages
1. Create new page in `src/pages/`
2. Add route in `src/routes/index.tsx`
3. Import and configure in router

### API Integration
- All API calls go through `src/services/api.ts`
- Currently using mock data, ready for backend
- Easy switch from mock to real API

### Styling
- Use Tailwind CSS utility classes
- Custom colors defined in `tailwind.config.js`
- Global styles in `src/styles/globals.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting with React Router
- CSS minification with Tailwind
- Fast Refresh for instant HMR
- Optimized bundle size

## Next Steps

See `PHASE_1_COMPLETE.md` for Phase 1 details and Phase 2 roadmap.

## License

MIT
