# Blog Frontend (Nuxt 3)

## Tech Stack
- Nuxt 3 + TypeScript
- Pinia
- Tailwind CSS

## API Prefix
- Frontend requests `/CJR/V1/*`
- Nginx rewrites to backend internal `/ST/V1/*`

## Run
1. Install dependencies:
   - `npm install`
2. Start dev server:
   - `npm run dev`

## Core Pages
- `/` home with post list
- `/posts/[slug]` post detail with SSR SEO meta
- `/admin/login` admin login
- `/admin/posts` post management
- `/admin/comments` comment moderation
