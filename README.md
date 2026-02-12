# HTTP Response Parser

A web application that parses raw HTTP responses into a formatted breakdown of the status line, headers, and body.

Built with React, TypeScript, and Vite.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm (comes with Node.js)

### Installation

```sh
cd http-response-parser
npm install
```

### Running Locally

```sh
npm run dev
```

This starts the Vite dev server with hot module replacement. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```sh
npm run build
npm run preview   # Preview the production build locally
```

## Usage

1. Paste a raw HTTP response into the textarea
2. Click **Parse**
3. View the formatted breakdown: status line (color-coded by status range), headers table, and response body

The parser detects missing body separators and missing bodies, displaying warnings when the response structure looks incomplete.

## Testing

### Unit & Integration Tests

```sh
npm test               # Run all Jest tests
npm run test:coverage  # Run with coverage report
```

8 test suites, 46 tests covering components, utilities, and integration.

### E2E Tests

```sh
npx playwright install chromium   # First time only
npm run test:e2e                  # Headless Chromium
npm run test:e2e:headed           # Headed Chromium (visible browser)
npm run test:e2e:ui               # Interactive Playwright UI
```

7 E2E tests exercising the full stack in a real browser.

### Linting

```sh
npm run lint
```

## Architecture

### Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Framework | React 19                                |
| Language  | TypeScript ~5.9                         |
| Build     | Vite 7                                  |
| Styling   | Tailwind CSS v4 (`@tailwindcss/vite`)   |
| Linting   | ESLint 9 (flat config) + TypeScript-ESLint |
| Testing   | Jest 30 + React Testing Library + jest-dom |
| E2E       | Playwright (Chromium)                   |

### Project Structure

```
http-response-parser/
├── src/
│   ├── main.tsx                    # Entry point
│   ├── App.tsx                     # Shell component
│   ├── HttpParser.tsx              # Main page — input, parse logic, results
│   ├── index.css                   # Tailwind CSS import
│   ├── components/
│   │   ├── RawInput.tsx            # Textarea + Parse button
│   │   ├── StatusLine.tsx          # Color-coded status line
│   │   ├── HeaderList.tsx          # Formatted header table
│   │   ├── ResponseBody.tsx        # Monospace body block
│   │   └── WarningBanner.tsx       # Warning/error banner
│   ├── utils/
│   │   ├── parseHttpResponse.ts    # Pure parsing function
│   │   └── formatters.tsx          # Display helpers (statusColor, humanSize, etc.)
│   ├── __tests__/                  # Integration tests
│   ├── components/__tests__/       # Component unit tests
│   └── utils/__tests__/            # Utility unit tests
├── e2e/
│   └── httpParser.spec.ts          # Playwright E2E tests
├── jest.config.js                  # Jest configuration
├── playwright.config.ts            # Playwright configuration
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript config (references)
├── tsconfig.app.json               # TS config for src/
├── tsconfig.test.json              # TS config for tests
└── tsconfig.node.json              # TS config for build tooling
```

### Component Hierarchy

```
App
└── HttpParser (state owner: raw, parsed, error)
    ├── RawInput (controlled textarea)
    ├── WarningBanner (conditional warnings/errors)
    ├── StatusLine (presentational)
    ├── HeaderList (presentational)
    └── ResponseBody (presentational)
```

All state lives in `HttpParser` via `useState`. Leaf components are stateless and receive data via props.

### Key Design Decisions

- **Pure parsing logic** — `parseHttpResponse()` has no React dependencies and is fully testable in isolation
- **Presentation helpers** — `formatters.tsx` provides `statusColor`, `humanSize`, `contentTypeLabel`, `formatHeaderValue`, and `detectContentType`
- **Single-level hierarchy** — `HttpParser` owns all state; child components are display-only
- **Tailwind utility classes** — no separate CSS files per component
