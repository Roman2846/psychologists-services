# Psychologists Services

A responsive web application that helps users explore psychologists,
compare their services, save favorites, and fill out appointment forms.

## Features

- Responsive design for desktop, tablet, and mobile devices
- User registration, login, and logout
- Firebase Authentication
- Psychologists catalog with sorting and filtering
- Server-side pagination using Firebase Realtime Database
- Personal favorites list with persistent storage
- Protected routes for authenticated users
- Expandable psychologist cards with customer reviews
- Appointment modal with form validation
- Toast notifications and loading indicators
- Lazy loading and optimized image assets

## Technologies

- React
- TypeScript
- Vite
- React Router
- Firebase Authentication
- Firebase Realtime Database
- Zustand
- React Hook Form
- Yup
- React Hot Toast
- CSS Modules
- ESLint

## Pages

- **Home** — introduction to the platform.
- **Psychologists** — catalog with filters, reviews, and appointment forms.
- **Favorites** — private page with saved psychologists.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Roman2846/psychologists-services.git
```

Install dependencies:

```bash
cd psychologists-services
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Fill in the Firebase configuration values in `.env.local`.

Start the development server:

```bash
npm run dev
```

## Available Scripts

- `npm run dev` — start the development server.
- `npm run build` — create a production build.
- `npm run lint` — check code quality.
- `npm run preview` — preview the production build.

## Design and Technical Requirements

- Figma Design: [Design link](https://www.figma.com/design/I5vjNb0NsJOpQRnRpMloSY/Psychologists.Services?node-id=0-1&p=f&t=i57RIGPqcezMISFh-0)
- Technical Requirements: [Task description](https://docs.google.com/document/d/1PrTxBn6HQbb0Oz17g5_zvyLGIOZg0TIP3HPaEEp6ZLs/edit?tab=t.0)

## Live Demo

[Psychologists Services](https://psychologists-services-psi.vercel.app/)

## Author

Roman Krasivskiy

GitHub: [Roman2846](https://github.com/Roman2846)
