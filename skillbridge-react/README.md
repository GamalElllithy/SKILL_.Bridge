# SkillBridge React

SkillBridge has been rebuilt as a modern React application with a premium SaaS-style interface, reusable architecture, and a backend-ready service layer.

## Stack

- React with Vite
- Tailwind CSS
- React Router
- Axios
- Framer Motion
- Lucide React

## Folder structure

```text
src/
  components/   reusable UI blocks
  data/         mock product data
  hooks/        shared async loading logic
  layouts/      marketing and dashboard shells
  pages/        route-level screens
  services/     API client and service layer
  utils/        tiny helpers
```

## Main routes

- `/` landing page
- `/app/student` student dashboard
- `/app/company` company dashboard
- `/matching` smart matching experience
- `/profiles/student` student profile
- `/profiles/company` company profile

## Backend integration

The service layer is ready to swap from mock data to real endpoints:

- Configure `VITE_API_BASE_URL` in `.env`
- Replace `mockResponse(...)` calls inside `src/services/api/skillBridgeService.js`
- Keep page components unchanged while connecting Node.js, Supabase, or Firebase

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
cp .env.example .env
```

3. Start the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```
