# Alamin Foundation – Social Development Events Platform

Alamin Foundation helps people in Bangladesh organise and join local social service events: winter relief, lake cleanups, tree plantation, food drives, health camps and more.

- **Live site:** https://alamin-foundation-events.vercel.app
- **Server repository:** https://github.com/alaminbd7598/alamin-foundation-server

## Features

- **Create and manage events.** Logged-in members publish an event with a title, type, photo, place and future date. Only the person who created it can update or delete it.
- **Upcoming events with search and filters.** Search by name, and filter by event type or by area. Events that have already taken place are hidden.
- **Join with one click.** Members join or leave an event from its details page. Joined Events lists them in order of event date.
- **Volunteer pass.** Every joined event has a pass that can be shown on the phone or printed.
- **Secure login.** Email and password or Google, through BetterAuth. Private API requests carry a JWT that the server verifies.
- **Profile settings.** Members can change their display name and photo at any time.
- **Light and dark mode.** The whole site changes theme and remembers the choice.
- **Made for phones.** A bottom menu, bottom sheets and a fixed join button make it feel like an app on small screens.

## Built with

Next.js (App Router), TypeScript, Tailwind CSS, DaisyUI, BetterAuth with the MongoDB adapter, and Lucide icons. The API is a separate Express and MongoDB project.

## Pages

| Page | Address | Who can open it |
| --- | --- | --- |
| Home | `/` | Everyone |
| Upcoming Events | `/upcoming-events` | Everyone |
| Event Details | `/events/:id` | Everyone (joining needs a login) |
| Login, Register | `/login`, `/register` | Visitors |
| Create Event | `/create-event` | Members |
| Manage Events | `/manage-events` | Members, own events only |
| Joined Events | `/joined-events` | Members |

## Run it on your computer

1. Start the [server](https://github.com/alaminbd7598/alamin-foundation-server) first.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the values.
4. Run `npm run dev` and open http://localhost:3000.

For Google login, add `http://localhost:3000/api/auth/callback/google` as a redirect address in Google Cloud.

Other commands: `npm run build`, `npm run lint`, `npm run typecheck`, `npm test`.
