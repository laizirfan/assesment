# AzureBay Hotel – Angular & Strapi

A responsive hotel website developed as part of a Web Developer recruitment assessment
using Angular & Strapi CMS.


Live Demo

Frontend: https://assesment-sigma-self.vercel.app/

Backend: https://assesment-production-5640020d.up.railway.app/

## Pages

### 1. Home (`/`)
- Dynamic hero section with headline, description and cover image.
- Hotel introduction.
- Highlights with images and descriptions.
- Call-to-action section.

### 2. Services (`/rooms`)
- Displays hotel services managed through Strapi CMS.
- Category-based filtering.
- Service cards with images and descriptions.
- Expandable service details.

### 3. About & Contact (`/about`)
- Hotel profile and organization overview.
- Mission and vision.
- Key milestones.
- Contact form with client-side validation.
- Submits inquiries to Strapi using HTTP POST.

## Technologies Used

- Angular 21
- TypeScript
- Bootstrap 5
- HTML and CSS
- Strapi 5 CMS
- SQLite

## Strapi Content Types

**Single Types**
- `home-page`
- `about-page`

**Collection Types**
- `service-item`
- `inquiry`

**Project Structure**
assesment/
├── frontend/
│   └── Angular application
├── backend/
│   └── Strapi application
└── README.md

## Project Setup

### Angular Frontend

```bash
npm install
npm start
```

Open `http://localhost:4200`.

### Strapi Backend

Navigate to the Strapi project folder and run:

```bash
npm install
npm run develop
```

Strapi runs at `http://localhost:1337`.

## API Endpoints

| Method | Endpoint | Purpose |
| GET | `/api/home-page?populate=*` | Home page content |
| GET | `/api/service-items?populate=*` | Hotel services |
| GET | `/api/about-page?populate=*` | About page content |
| POST | `/api/inquiries` | Submit inquiries |

## Configuration
Update `src/environments/environment.ts` with your Strapi API URL:

```typescript
export const environment = {
  apiUrl: 'http://localhost:1337',
  useSampleData: false
};
```

## Features

- Dynamic CMS content management.
- Responsive design.
- Reusable Angular components.
- Typed TypeScript interfaces.
- Loading, error and empty states.
- Client-side form validation.
- Strapi API integration.