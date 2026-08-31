# Climb ACT

Free unofficial practice for the ACT® exam. Climb 15 minutes a day.

Live site: https://climb-higher.github.io/climb-act/

MIT licensed. Free unofficial practice. Built by a student. [Source on GitHub](https://github.com/climb-higher/climb-act).

Climb ACT turns practice into a climb. Every skill you master lifts you toward your summit. Climb progress is unofficial practice — not an official ACT® exam score. Use [official ACT® practice](https://www.act.org/) for official practice tests.

This product is called **Climb ACT**. It is part of **Climb Higher**. It is not affiliated with ACT Education Corp.

## Who it is for

Climb ACT is for students 13 and older. Creating an account requires confirming that age. We do not collect a birthdate. No ads. We do not sell student data.

## What is here

- Daily climb, lessons, and skill practice
- Unofficial full-length practice (linear timed sections; Science optional; composite is English + Math + Reading)
- Quiz Lab (procedural questions generated on your device — no AI key)
- Real email/password accounts and optional Google sign-in through Supabase Auth
- Cross-device progress sync in Supabase
- Row Level Security so an authenticated user can read or change only their own progress row
- Installable PWA with an offline content cache

## Deploy

1. Create a Supabase project. In **Authentication → Providers**, enable Email and (optionally) Google. Turn on email confirmation and add the production URL under Authentication → URL Configuration.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor, then [`supabase/usage.sql`](supabase/usage.sql) for anonymous tried / weekly-active counts (no names, no ads).
3. Set the project URL and **publishable/anon** key in `app/config.js`. Do not use a `service_role` key. The browser key is designed to be public; data protection comes from the RLS policies. Leave the keys empty to run locally without sync.
4. In this repository, set GitHub Pages to **GitHub Actions**. The workflow deploys the `app/` folder. The live URL is `https://climb-higher.github.io/climb-act/` until the custom domain is pointed.
5. Use HTTPS. It is required for PWA installation and protects logins in transit.

Do not add `app/CNAME` until the custom domain is ready.

Crawlers: `app/robots.txt`, `app/sitemap.xml`, and `app/llms.txt` ship with the Pages site so ChatGPT, Claude, Perplexity, and others can read a plain description without running the game.

## Legal pages

- [Privacy](app/privacy.html)
- [Terms](app/terms.html)
- [Students never pay](app/pledge.html) — students never pay for practice. Schools or donors may fund it later. No student paywall.

ACT® is a trademark of ACT Education Corp., which is not affiliated with, and does not endorse, this product/site.

Unofficial items from Enhanced ACT-Style OER Question Bank v1.0.0 (CC BY 4.0; some NAEP public domain). Not official ACT items.

## License

[MIT](LICENSE). Use it, copy it, fork it. Students never pay.
