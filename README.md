# Berkshire Hathaway Website Redesign

An independent, responsive single-page application concept for Berkshire Hathaway. It replaces the original site's compact, text-first presentation with a clearer introduction to the company, its history, portfolio, leadership, and investor resources.

> This is a student redesign concept, not a Berkshire Hathaway Inc. website or investor-relations service. Some copy and presentation are illustrative. Always use the official site for current financial and corporate information.

## About Berkshire Hathaway

Berkshire Hathaway traces its roots to the Valley Falls Company, a textile manufacturer founded in Rhode Island in 1839. The Berkshire Hathaway name emerged from the 1955 merger of Berkshire Fine Spinning Associates and Hathaway Manufacturing. Warren Buffett took control of the company in 1965 and redirected it toward investments and operating businesses.

Today, Berkshire Hathaway is a holding company with businesses in insurance, transportation, energy, manufacturing, services, and consumer products, along with investments in publicly traded companies. Its operating model gives subsidiary leaders considerable autonomy while the parent company emphasizes prudent capital allocation and long-term ownership.

### Why redesign the existing website?

Berkshire Hathaway's official website is intentionally straightforward, but its dense text and link-based navigation can make it difficult for a first-time visitor to quickly understand:

- What Berkshire Hathaway does and how its business model works.
- How its many operating companies relate to the parent company.
- Where to find company history, leadership, and investor materials.
- How to navigate the information comfortably on a phone.

This concept keeps the content-first character while adding a clear information hierarchy, responsive navigation, visual portfolio cards, accessible page structure, and direct routes to the main topics. Investor content links back to official Berkshire Hathaway resources rather than presenting this educational project as an authoritative source.

## Screens and routes

| Route | Screen |
| --- | --- |
| `/` | Landing page introducing Berkshire Hathaway, selected businesses, its ownership approach, and leadership. |
| `/about` | Company background, a brief timeline, and an overview of its decentralized operating model. |
| `/businesses` | Portfolio overview with interactive industry filters. |
| `/businesses/:slug` | Detail page for a selected business, including its industry, company-history note, focus, and description. |
| `/leadership` | Overview of corporate leadership and the decentralized culture. |
| `/investors` | Links to Berkshire Hathaway's official annual reports, shareholder letters, and company website. |
| `/contact` | Headquarters details and a demonstration contact form. The form does not send or store data. |
| `*` | Friendly not-found screen for any unrecognized route. |

Navigation uses React Router, so changing routes within the application does not reload the page. Business detail routes are generated from the local business data.

## Technology and implementation

- React 19 and JavaScript (JSX); no TypeScript.
- Vite for local development and production builds.
- React Router for client-side routing.
- Bootstrap 5 utility/grid classes and the provided Bootswatch Lux stylesheet (`bootstrap.min.css`).
- A few small reusable components for the navigation, footer, page headings, and business cards.
- Plain CSS with standard system fonts; no Bootstrap component package or other UI component library.
- Local demonstration data is defined in `src/data/businesses.js`.
- Images are referenced from Unsplash.

## Run locally

### Prerequisites

- Node.js 20.19 or newer (or Node.js 22.12 or newer).
- npm, included with Node.js.
- Git.

### Windows (PowerShell)

```powershell
git clone https://github.com/gkurtthomas/quiz1-2.git
cd quiz1-2
npm install
npm run dev
```

### macOS (Terminal)

```bash
git clone https://github.com/gkurtthomas/quiz1-2.git
cd quiz1-2
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in a browser. Stop the development server with `Ctrl+C`.

### Production build and checks

```bash
npm run lint
npm run build
npm run preview
```

`npm run preview` serves the production build locally after a successful build.

## Project structure

```text
public/
  berkshire-mark.svg
src/
  components/
    layout/       Navigation, footer, and page heading
    ui/           Business card
  data/           Example business and company information
  pages/          One simple component for each route
  App.jsx         List of application routes
  index.css       A few responsive styles
  main.jsx        React entry point and router
bootstrap.min.css Provided Bootswatch Lux / Bootstrap stylesheet
```

## Content and assets

The redesign uses public-facing company and subsidiary names for a selected set of example portfolio cards. Descriptions are concise educational summaries and are not intended to represent complete product catalogs, live company data, or financial advice. Leadership roles and corporate facts should be checked against official company publications before reuse.

The photography is loaded from [Unsplash](https://unsplash.com/), so images require an internet connection. The app itself has no backend or external API, and the contact form intentionally displays a local confirmation rather than sending user information.

## Official references

- [Berkshire Hathaway official website](https://www.berkshirehathaway.com/)
- [Berkshire Hathaway annual reports](https://www.berkshirehathaway.com/reports.html)
- [Warren E. Buffett shareholder letters](https://www.berkshirehathaway.com/letters/letters.html)
