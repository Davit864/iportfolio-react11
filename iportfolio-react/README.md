# iPortfolio — React Version

React conversion of the iPortfolio Bootstrap template, built with **Vite + React + React Router**.

## Behavior

- **`/` (Home)** shows everything, stacked and scrollable: Hero → About → Resume → Contact,
  just like the original one-page template.
- **`/about`**, **`/resume`**, **`/contact`** are standalone pages that show *only* that
  section — no hero, no other sections.
- The sidebar menu (Home / About / Resume / Contact) navigates between these routes.

## Project structure

```
iportfolio-react/
├── public/
│   └── assets/          # css, images, bootstrap/bootstrap-icons vendor files
├── src/
│   ├── components/
│   │   ├── Header.jsx           # sidebar nav
│   │   ├── Footer.jsx
│   │   ├── ScrollTop.jsx        # scroll-to-top button
│   │   ├── ScrollToTop.jsx      # resets scroll position on route change
│   │   ├── Preloader.jsx
│   │   └── Layout.jsx           # wraps Header + <Outlet/> + Footer
│   ├── sections/
│   │   ├── Hero.jsx             # hero / home section
│   │   ├── About.jsx            # about + stats + skills
│   │   ├── Resume.jsx           # education + experience
│   │   └── Contact.jsx          # contact info + form
│   ├── pages/
│   │   ├── HomePage.jsx         # Hero + About + Resume + Contact, stacked
│   │   ├── AboutPage.jsx        # About only
│   │   ├── ResumePage.jsx       # Resume only
│   │   └── ContactPage.jsx      # Contact only
│   ├── App.jsx                  # <Routes>: each path -> its own page
│   └── main.jsx                 # entry point, wraps App in <BrowserRouter>
└── index.html
```

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Notes

- Update the name, contact details, and resume content in `src/sections/*.jsx` —
  they're still using the template's placeholder data.
- Social links in `Header.jsx` are placeholders (`href="#"`) — point them at your
  real profiles.
- The contact form (`src/sections/Contact.jsx`) is client-side only — no backend is
  wired up. Hook it up to your own API/email service when you're ready.
- If you deploy to a static host, make sure it serves `index.html` for all routes
  (SPA fallback), since routing is client-side.
