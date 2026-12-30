# Chowa Physio & Dental Care website

Next.js (App Router), TypeScript, Tailwind CSS and Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production, run `npm run build` and then `npm start`.

## Folder structure

```
src/
  app/            Pages only. Each page just puts components together.
  components/
    layout/       Header, footer, mobile menu, mobile action bar
    ui/           Small shared parts: button, container, headings
  config/         Clinic facts and menu links
  lib/            Small helper functions
  features/       One folder per feature, each separate from the others
    pain-finder/  Hero figure and "Where does it hurt?"
    departments/  Physiotherapy and dental panels
    treatments/   All 22 treatments and their pages
    doctors/      Doctor line-up
    clinic-tour/  Equipment photos
    visit-steps/  What happens when you visit
    booking/      Booking form that writes a WhatsApp message
    faq/          Questions
    location/     Map, directions, open or closed status
    about/        Team photo section
```

## Where to change things

| Change | File |
| --- | --- |
| Phone, address, hours, social links | `src/config/clinic.ts` |
| Doctors | `src/features/doctors/data.ts` |
| Treatments | `src/features/treatments/data/` |
| Questions | `src/features/faq/data.ts` |
| Colours and fonts | `src/app/globals.css` |
| Redirects from the old website | `next.config.ts` |
| Photos | `public/images/` |

## Before going live

- The clinic must approve the treatment descriptions.
- Move the blog posts, privacy policy and terms from the old website.
- Replace the photos in `public/images/` with the full-size originals.
