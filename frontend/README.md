# AzureBay Hotel - Angular Frontend

This is the Angular frontend for the Hotel Booking Portal recruitment assessment.
It uses Bootstrap 5 for full responsiveness across mobile, tablet, laptop, and large screens, with a clean blue-and-white theme.

## Pages Included

1. **Home (`/`)** - Hero banner, hotel introduction, featured highlights, and call-to-action banner.
2. **Rooms & Suites (`/rooms`)** - CMS page header, category filter buttons, responsive room grid, and expandable room detail panels.
   - Visiting `/services` automatically redirects to `/rooms`.
3. **About & Contact (`/about`)** - Hotel story, milestones, team members, contact details, and a validated booking inquiry form that sends an HTTP POST request to Strapi.

## Folder Structure

- `src/environments/` - Stores the Strapi API base URL and the `useSampleData` preview switch.
- `src/app/core/models/` - TypeScript interfaces matching Strapi REST API responses.
- `src/app/core/services/` - `HotelApiService` for all `HttpClient` GET and POST calls.
- `src/app/core/data/` - Temporary preview data used only while `useSampleData` is `true`.
- `src/app/shared/` - Reusable `HeaderComponent`, `FooterComponent`, and `StateBoxComponent`.
- `src/app/pages/` - Lazy-loaded `HomeComponent`, `RoomsComponent`, and `AboutComponent`.

## Running Locally

```bash
npm install
npm start
```

Open `http://localhost:4200` in your browser.

## Connecting to Strapi Later

1. Start your Strapi backend (default: `http://localhost:1337`).
2. Create the following Strapi content types:
   - Single Type: `home-page`
   - Single Type: `rooms-page`
   - Collection Type: `room`
   - Single Type: `about-page`
   - Collection Type: `inquiry`
3. In Strapi Settings -> Roles -> Public:
   - Allow `find` / `findOne` on `home-page`, `rooms-page`, `room`, and `about-page`.
   - Allow only `create` on `inquiry`.
4. Open `src/environments/environment.ts` and change `useSampleData` to `false`.
5. Update `src/environments/environment.prod.ts` with your deployed Strapi URL before building for production.
