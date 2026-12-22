# portfolio-2027

My personal portfolio, live at **[avied-tias.love](https://avied-tias.love)**. The site looks like a code editor: each section is a "file" with tabs, an explorer sidebar, and a status bar.

![Screenshot of the portfolio: a personal site styled like a code editor](public/projects/portfolio.webp)

## Meet Tias

```
    /\_/\
  =( ¬.¬ )=
   /     \    )
  (  ) (  )  (
   `""-""'--'
```

Tias is the site's resident kitten: an animated ASCII cat who lives at the bottom of the profile sidebar (on phones, she's docked in the bottom-right corner). She's grumpy, and she has opinions.

- **Poke her** (tap or click) and she gets annoyed. Wake her up and she gets angry. Poke her three times and you're blocked.
- **Pet her** and she might purr. Or not.
- **Feed her** when she's hungry. Her belly empties over a few minutes, and she remembers when she last ate, even after you leave.
- **She watches what you do.** She side-eyes the cursor, reads over your shoulder while you type in the contact form, and comments on the pages and sections you open, the CV you download, and the text you copy.

If you'd rather she kept still, turn on your system's reduced-motion setting and she stops animating.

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

To add a page, add an entry to `files` in `site.ts`. It shows "Coming soon", and stays out of search results and the sitemap, until you give it a component in `filePages` in `src/components/filePages.ts`. Give it a search title and description in `seo` in `site.ts` too.

The site's address is in `src/content/url.ts`. The link preview image is `public/og.png`.

Images are in `public/`, and project screenshots are in `public/projects/`.

Everything Tias says is in **`src/content/tias.ts`**, including her comments on each file and section. Her drawings are in `src/components/tias/art.ts`. Keep them to plain ASCII and accented Latin letters (`¬ ò °`), because the mono font only loads its Latin characters and anything else knocks the drawing out of line. Her timings (how fast she gets hungry, when she naps) are constants at the top of `src/components/tias/useTias.ts`.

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
    tias/       Tias: drawings, mood state machine, what she notices around the site
  content/      site copy, CV data, Tias's lines
  lib/          contact form validation
public/         images, project screenshots, CV
scripts/        helper scripts
```

## License

The code is released under the [MIT License](LICENSE). You're welcome to fork it and build your own site from it.

The personal content is **not** covered by that license and remains © Muhammad Avied Bachmid, all rights reserved. That includes:

- my CV (`public/cv.pdf` and `src/content/cv.ts`)
- photos, project screenshots and other images in `public/`
- the copy in `src/content/` (bio, experience, projects, publications, lectures)
- Tias: her character, drawings (`src/components/tias/art.ts`) and lines (`src/content/tias.ts`)

If you fork the site, please replace these with your own.
