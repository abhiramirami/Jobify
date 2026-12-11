# Jobify

Jobify is a responsive job-search frontend for discovering opportunities and keeping a personal job search organized. It is built with React and Vite.

## Features

- Search job listings by keyword, category, employment type, and location.
- Sort results by date or job title and view detailed job descriptions.
- Save jobs, track applications and their statuses, and maintain a profile.
- View saved jobs and application counts from a personal dashboard.
- Load listings from the [Remotive API](https://remotive.com/); cache results in the browser for six hours and fall back to bundled sample jobs if the service is unavailable.

## Getting started

You’ll need [Node.js](https://nodejs.org/) and npm installed.

1. Clone the repository and open its directory:

   ```bash
   git clone https://github.com/abhiramirami/Jobify.git
   cd Jobify
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Application pages

| Route | Page |
| --- | --- |
| `/` | Home and featured jobs |
| `/jobs` | Searchable and filterable job listings |
| `/jobs/:id` | Job details and application tracking |
| `/saved-jobs` | Bookmarked opportunities |
| `/dashboard` | Job-search overview |
| `/profile` | Personal and professional profile |
| `/applications` | Application tracker |
| `/login` | Login form |
| `/register` | Registration form |

## Data and current limitations

Saved jobs, profile details, application records, and cached listings are stored in the browser’s `localStorage`; they are not synced to an account or backend. The login and registration pages are UI demonstrations only—authentication is not connected. Sample listings are provided for use when live job data cannot be loaded.

## Project structure

```text
src/
  components/  Shared interface components
  context/     Application context modules
  data/        Bundled sample job listings
  pages/       Route-level pages
  services/    API and job-data handling
  App.jsx      Routes and shared page layout
```
