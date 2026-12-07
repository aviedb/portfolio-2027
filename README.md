# portfolio-2027

My personal portfolio, live at **[avied-tias.love](https://avied-tias.love)**. The site looks like a code editor: each section is a "file" with tabs, an explorer sidebar, and a status bar.

![Screenshot of the portfolio: a personal site styled like a code editor](public/projects/portfolio.webp)

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- Hosted on [Vercel](https://vercel.com)

Every page is prerendered to static HTML. The only server code is the contact form's route handler, which forwards messages to Telegram so the bot token never reaches the browser. The site has no trackers or analytics.

## Getting started

```bash
npm install
cp .env.example .env.local   # only needed for the contact form
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Script          | What it does                    |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the dev server            |
| `npm run build` | Build for production            |
| `npm run start` | Serve the production build      |
| `npm run lint`  | Run ESLint                      |

## Editing content

Most of the copy is in **`src/content/site.ts`**: profile, the "files" shown in the editor, projects, and section text. The CV data is in `src/content/cv.ts`, and the downloadable PDF is `public/cv.pdf`.

To add a page, add an entry to `files` in `site.ts`. It shows "Coming soon" until you give it a component in `filePages` in `src/app/[file]/page.tsx`.

Images are in `public/`, and project screenshots are in `public/projects/`.

## Contact form

The form posts to `src/app/api/contact/route.ts`, which sends the message to a Telegram chat. It needs two environment variables, which are explained in `.env.example`:

- `TELEGRAM_BOT_TOKEN`: the token you get from [@BotFather](https://t.me/BotFather)
- `TELEGRAM_CHAT_ID`: the chat to deliver messages to. To find it, send your bot any message and then run:

  ```bash
  node --env-file=.env.local scripts/telegram-chat-id.mjs
  ```

For production, add both variables in Vercel under **Project → Settings → Environment Variables**. If they're missing, the form returns an error and the rest of the site still works.

## Project structure

```
src/
  app/          routes, layout, global styles, icons, contact API route
  components/   UI sections (Hero, Experience, ThingsShipped, …) and ui/ primitives
  content/      site copy and CV data
  lib/          contact form validation
public/         images, project screenshots, CV
scripts/        helper scripts
```
