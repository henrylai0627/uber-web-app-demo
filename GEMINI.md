# Uber Web App Demo

## Project Overview

This project is a web application that reproduces core parts of the Uber web experience. It's a learning and portfolio project that demonstrates modern web development techniques.

The tech stack includes:

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS (or Chakra/Material UI)
- **Maps:** Mapbox GL JS or Google Maps JavaScript API
- **Real-time:** Socket.IO or WebSocket API
- **Backend:** Node.js + Express (or Next.js API routes)
- **Dev tooling:** Docker, ESLint, Prettier, Husky

## Building and Running

1. **Clone the repo and install dependencies:**

   ```bash
   git clone https://github.com/henrylai0627/uber-web-app-demo.git
   cd uber-web-app-demo
   npm install
   # or: pnpm install / yarn
   ```

2. **Create environment variables:**

   Create a `.env.local` file with the necessary API keys (e.g., for your chosen map provider).

   ```
   NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   # or: pnpm dev / yarn dev
   ```

   The application will be available at `http://localhost:3000`.

## Development Conventions

The project uses the following development tools and conventions:

- **ESLint:** For code linting.
- **Prettier:** For code formatting.
- **Husky:** For pre-commit hooks.

## Project Roadmap

1. Scaffold Next.js app with TypeScript and Tailwind
2. Integrate map component, center on user location
3. Implement pickup/dropoff selection and route preview
4. Simulate drivers and show on the map
5. Build ride request flow + basic backend endpoints
6. Add real-time trip progress with sockets
7. Polish UI, add animations and accessibility improvements
8. Prepare demo script, screenshots, and short video
