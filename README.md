# Data Nutrition Label

An open source web application for creating and browsing **Data Nutrition Labels** — standardized transparency reports for datasets, modeled after food nutrition facts panels.

Datasets are the ingredients of AI and data science. This tool helps you document what's inside.

---

## Features

- **Visual Nutrition Label** — A familiar, scannable label format for any dataset
- **Full Dataset Registry** — Browse, search, and filter labels by name, tag, or keyword
- **Quality Scores** — Self-reported completeness, consistency, accuracy, and timeliness ratings
- **Privacy & Ethics** — PII flags, sensitive attribute tracking, consent status, and known biases
- **CRUD** — Create, view, edit, and delete labels via a clean form UI
- **JSON Export** — Download any label as machine-readable JSON
- **Print-ready** — Print or save labels as PDF
- **Persistent storage** — Labels saved as a local JSON file (zero database setup)
- **Sample data** — Pre-loaded with MNIST, Adult Census, and Common Crawl labels

---

## Tech Stack

| Layer    | Technology                                 |
|----------|--------------------------------------------|
| Frontend | React 18, TypeScript, Tailwind CSS, Vite   |
| Backend  | Node.js, Express, TypeScript, tsx          |
| Storage  | JSON file (no database required)           |

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Install

```bash
git clone https://github.com/jhk2641/data-nutrition-label.git
cd data-nutrition-label
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..
```

### Development

```bash
npm run dev
```

This starts both the API server (port 3001) and Vite dev server (port 5173) concurrently. Open [http://localhost:5173](http://localhost:5173).

### Production Build

```bash
npm run build
npm start
```

Builds the client, compiles the server, and runs `server/dist/index.js` which serves the API.

---

## Project Structure

```
data-nutrition-label/
├── client/                    # React + Vite frontend
│   ├── src/
│   │   ├── api/client.ts      # Axios API wrappers
│   │   ├── components/
│   │   │   ├── NutritionLabel.tsx  # The visual label component
│   │   │   ├── LabelCard.tsx       # Dashboard card
│   │   │   ├── LabelForm.tsx       # Create/edit form
│   │   │   ├── RatingBar.tsx       # Quality score bar
│   │   │   └── FormSection.tsx     # Form layout helper
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx  # Label grid with search
│   │   │   ├── ViewLabel.tsx  # Label detail page
│   │   │   ├── CreateLabel.tsx
│   │   │   └── EditLabel.tsx
│   │   └── types/label.ts     # Shared TypeScript types
│   └── ...
├── server/                    # Express + TypeScript API
│   ├── src/
│   │   ├── index.ts           # Express app entry
│   │   ├── routes/labels.ts   # CRUD route handlers
│   │   ├── data/store.ts      # JSON file store + sample data
│   │   └── types/label.ts     # Shared TypeScript types
│   └── data/labels.json       # Persisted labels (auto-created)
└── package.json               # Root scripts (concurrently)
```

---

## API Reference

| Method | Path                  | Description           |
|--------|-----------------------|-----------------------|
| GET    | `/api/labels`         | List all labels       |
| GET    | `/api/labels?search=` | Search by keyword     |
| GET    | `/api/labels?tags=`   | Filter by tags        |
| GET    | `/api/labels/tags`    | List all unique tags  |
| GET    | `/api/labels/:id`     | Get one label         |
| POST   | `/api/labels`         | Create a new label    |
| PUT    | `/api/labels/:id`     | Update a label        |
| DELETE | `/api/labels/:id`     | Delete a label        |

---

## Data Nutrition Label Schema

Each label captures:

- **Basic** — name, version, description, URL, license, tags
- **Provenance** — source, creators, creation date, funding
- **Composition** — data types, file formats, size, record count
- **Collection** — method, time period, geographic coverage
- **Processing** — preprocessing steps, missing data details
- **Ethics** — PII flag, sensitive attributes, consent, known biases
- **Uses** — intended uses, potential misuses
- **Quality** — completeness, consistency, accuracy, timeliness (0–100%)

---

## Inspiration

This project is inspired by the [Data Nutrition Project](https://datanutrition.org/) from the MIT Media Lab and the broader movement toward dataset documentation (see also: [Datasheets for Datasets](https://arxiv.org/abs/1803.09010)).

---

## License

MIT
