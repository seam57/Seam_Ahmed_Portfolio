# Md Seam Ahmed — Personal Portfolio

A responsive personal portfolio for Md Seam Ahmed, Software Engineering student at Daffodil International University (DIU), Dhaka. It presents projects, skills, leadership experience and two downloadable CVs (Software / IT and MTO / CRM / PM).

**Live website:** https://seam-ahmed.vercel.app/
**GitHub repository:** https://github.com/seam57/Seam_Ahmed_Portfolio

## Screenshots

| Desktop | Tablet | Mobile |
| --- | --- | --- |
| ![Desktop view](screenshots/desktop.png) | ![Tablet view](screenshots/tablet.png) | ![Mobile view](screenshots/mobile.png) |

## Features

| Requirement | Where it is |
| --- | --- |
| F01 Project structure | `index.html`, `css/style.css`, `js/main.js`, `assets/` |
| F02 Hero | Name, title, portrait, short intro, **Hire Me** and **View Projects** buttons, CV download |
| F03 About Me | `#about`: bio, education summary, interests and career goals |
| F04 Skills | `#skills`: technical skills by category and management skills as cards |
| F05 Education and experience | `#experience` and `#education`: degree, internship, club roles, certificate |
| F06 Projects | `#work`: 15 projects with description, tech stack, GitHub and live links |
| F07 Contact | `#contact`: email, phone, LinkedIn, GitHub and a contact form |
| F08 Theme and design | One colour scheme, Inter / Inter Tight type, smooth scrolling, hover effects |
| F09 Responsive design | Checked at phone (390 px), tablet (768 px) and desktop (1440 px) widths |
| F10 Deployment | Hosted on Vercel from this repository |

**Bonus features:** dark / light mode toggle (remembers your choice), Download CV buttons, project filtering.

## Tech stack

- HTML5, CSS3 (custom properties, grid, `light-dark()`), vanilla JavaScript
- Google Fonts: Inter, Inter Tight, JetBrains Mono
- Hosting: Vercel

## Project structure

```
Seam_Ahmed_Portfolio/
├── index.html          page markup
├── css/
│   └── style.css       all styles, light and dark themes, responsive rules
├── js/
│   └── main.js         project cards and filters, contact form, theme toggle, clock
├── assets/             portrait images and CV PDFs
├── screenshots/        desktop, tablet and mobile screenshots used above
└── README.md
```

## Run locally

No build step is needed.

1. Clone the repository: `git clone https://github.com/seam57/Seam_Ahmed_Portfolio.git`
2. Open the folder in VS Code and start **Live Server** on `index.html`, or just open `index.html` in a browser.

## How the page works

- `js/main.js` draws the project cards from a list of projects and filters them by category.
- The contact form opens the visitor's email app with the message filled in, addressed to `seamahmed718@gmail.com`.
- The theme button switches between light and dark and saves the choice in the browser (`localStorage`).

## Contact

- Email: seamahmed718@gmail.com
- GitHub: https://github.com/seam57
- LinkedIn: https://www.linkedin.com/in/md-seam-ahmed/
