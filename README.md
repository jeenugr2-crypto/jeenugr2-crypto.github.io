# Pragyan Academy

The site is built with Next.js and deployed to GitHub Pages as a static export. Pushes to `main` build `out/` and deploy it with GitHub Actions. Keep the custom-domain `CNAME` file in the repository.

## Local development

```sh
npm ci
npm run dev
```

For a production build, run `npm run build`; the static site is generated in `out/`.

## Demo booking

The homepage and `/book-demo/` link directly to the Cal ID event `https://cal.id/pragyan-academy/demo-1-1`. `/book-demo.html` redirects to `/book-demo/` for older links. The first connect or demo is offered free; parents choose a calendar slot and receive confirmation and meeting details by email. The Cal ID event's payment requirement must be disabled in the Cal ID account for this promise to match the actual booking flow. Booking questions can be sent through WhatsApp.

To preview locally, run `python3 -m http.server 8000` in this directory and open `http://localhost:8000`.
