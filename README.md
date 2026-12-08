# Road-Map Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion. Skill icons load from simpleicons.org (needs internet). Desktop: drive a car around a road map (W A S D / arrows) or use the bottom menu. Mobile: a normal vertical journey with a MENU button.

## Run it
```bash
npm install
cp .env.example .env.local   # then fill in the 3 values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Contact form (Resend)
1. Make a free account at resend.com and create an API key.
2. In `.env.local` set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (where you receive messages) and `CONTACT_FROM_EMAIL`.
   For testing you can use `Portfolio <onboarding@resend.dev>`, but Resend then only delivers to the email you signed up with. To send to others, verify your own domain in Resend.
3. On Vercel, add the same 3 variables in Project Settings > Environment Variables.
Until these are set, the form shows "Email is not configured yet".

## Update your content (everything is in `src/data/`)
| To change | Edit |
|---|---|
| Name, photo, intro, school, goals, resume, social links | `portfolio.ts` |
| Skills | `skills.ts` |
| Certificates (images go in `public/images/certificates/`) | `certificates.ts` |
| Company visits | `journey.ts` |
| Journals (images go in `public/images/journals/<company>/`) | `journals.ts` |
| Gallery photos (put in `public/images/gallery/<folder>/`) | `gallery.ts` |
| Map positions and colors | `zones.ts` |

Image paths always start from `public`, for example `/images/journals/pldt/photo.jpg`.
Resume: put `resume.pdf` in `public/documents/` and set `resume: "/documents/resume.pdf"`.

## Deploy
Push to GitHub, import the repo in Vercel, add the 3 environment variables, deploy.
