# TalentTrack Frontend

The frontend is a premium, highly responsive React single-page application scaffolded with Vite. It features a complete job tracking panel, status cards, and a pipeline dashboard with real-time statistics.

## Tech Stack & Features
- **Core Library**: React (Hooks, functional state management)
- **Tooling**: Vite (providing ultra-fast Hot Module Replacement)
- **Styling**: Modern Vanilla CSS utilizing HSL color variables, CSS Grid, Flexbox, custom keyframe micro-animations, and glassmorphic blurs.
- **Port Setup**: Configured to run on **port 3000** for development.
- **API Proxy**: Integrates a dev server proxy mapped to `http://localhost:5000` to prevent CORS issues.
- **Vite Loader Config**: Customized `vite.config.js` to process JSX inside standard `.js` files natively.

## Directory Structure
- `src/components/`:
  - `Dashboard.js`: Compiles metric summaries, Conversion Rates, and represents the Status Distribution bar.
  - `JobForm.js`: Reusable input form that handles both tracking creations and modifications.
  - `JobList.js`: Houses the search filters, inline status selector, card grid, and action buttons.
- `src/api.js`: Centralized fetch client communicating with the Express API.
- `src/App.js`: Coordinates global state, loading hooks, and features the **Demo Mode (In-Memory)** database fallback.
- `src/App.css`: Stylesheet containing all components and design variables.
- `src/index.js`: App initialization entry point.

## Running Standalone
To install dependencies and start only the frontend dev server:
```bash
npm install
npm run dev
```
Once loaded, the frontend is served at `http://localhost:3000`.
