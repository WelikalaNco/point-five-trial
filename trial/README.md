# Point Five CRM & ERP trial

## Run locally

From the `trial` directory, run `npm start` with Node.js 22 or later. Open [the local workspace](http://127.0.0.1:3000) and choose **Fill demo login**. There are no package dependencies to install.

Use **Sales → New lead → Save lead → Convert to draft job → Create draft job**. The draft opens in Jobs and links back to its source lead. From Overview, open **Colombo Design Expo** to see two deliverables at different stages.

New leads and draft jobs persist in the current browser through IndexedDB. Each browser has its own trial data. Finance, Inventory and HR use sample records.

## Host on Vercel

Use `trial` as the Vercel project root with the **Other** framework preset. The repository serves `public` as static assets and runs `api/session.js` as a Node.js function. Set `DEMO_SESSION_SECRET` to a long random value. Set `DEMO_EMAIL` and `DEMO_PASSWORD` to the credentials you want to share privately with reviewers. Those settings hide the public trial autofill when the credentials differ from the local defaults. Use a plan that permits commercial use for a client-facing deployment.

## Host on Render

Create a Node **Web Service** from the GitHub repository on branch `main`.

| Setting | Value |
| --- | --- |
| Root Directory | `trial` |
| Build Command | `npm install` |
| Start Command | `npm start` |

Add `DEMO_EMAIL` and `DEMO_PASSWORD` for reviewers and generate a random `DEMO_SESSION_SECRET` in the Render environment settings. Render provides the port and the HTTPS URL used for sign-in. Once the deployment is live, open the service's `onrender.com` URL and verify lead creation and conversion to a draft job.

## Image

The [event pavilion photo](public/event-pavilion.webp) was created using the built-in imagegen tool. Prompt:

> Generate a premium realistic architectural event photograph, horizontal 3:2. A modern exhibition stand for a design expo in Colombo, Sri Lanka, in a spacious black-truss convention centre, viewed diagonally from the aisle at eye level just before doors open. The stand is built from slim vertical timber slats, champagne metal, warm ivory presentation walls and one muted deep teal accent. Architectural spotlights and soft warm pools of light, with black industrial roof and a clean polished pale concrete floor. Main lit pavilion concentrated in the middle-right, deep shadows on left, uncluttered and sophisticated, editorial photography, rich realistic material texture. No people, no readable lettering, no logos, no watermark, no typography or graphic overlays. This will also be cropped horizontally as the background of a dashboard event card.
