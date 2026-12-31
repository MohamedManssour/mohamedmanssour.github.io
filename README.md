# Mohamed Manssour — Portfolio

My personal portfolio, built with Vue 3 and Tailwind CSS and published at **https://mohamedmanssour.github.io/**.

The site keeps the original portfolio design, with updated career information and two personal IT learning projects:

- [SupportDesk](https://github.com/MohamedManssour/SupportDesk): local ticket handling, troubleshooting records and equipment tracking.
- [AccessLab](https://github.com/MohamedManssour/AccessLab): PowerShell account lifecycle simulation using fictional accounts.

The project pages include real lab screenshots, a summary of the workflow and links to setup instructions. These are learning projects, not production deployments. AccessLab's demonstrated workflow is simulated; live Active Directory validation is a separate lab stage.

## Local development

```sh
npm ci
npm run serve
```

Open the local address printed by Vue CLI. The site is static and needs no API keys or email server. The contact form opens a draft in the visitor's email app; the visitor reviews and sends it.

## Check and publish

```sh
npm run lint -- --no-fix
npm run build
npm run deploy
```

The build creates direct entry pages for `/about`, `/contact`, `/projects` and both project detail pages so GitHub Pages links survive refreshes. `npm run deploy` publishes the `dist` folder to the existing `gh-pages` branch. GitHub Pages serves that branch from its root.

## Updating content

- Projects: `src/data/projects.js`
- Project screenshots: `src/assets/images/projects/`
- About: `src/components/about/`
- Résumé download: `public/files/Manssour_Mohamed-resume.pdf`
- Contact links: `src/views/Contact.vue`

Keep screenshots free of real employee, device or customer data. Do not commit credentials or environment files.

## Design

Retains the logos, illustration, portrait, General Sans typography, indigo accents and light/dark palette from my original portfolio. The original Vue/Tailwind template credits Nangialai Stoman.
