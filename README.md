# InventorX

Front-end web platform for managing university IoT equipment inventory, with up-to-date stock tracking and automated student loan requests (consumes a Django/MySQL REST API).

> **[Read the full case study on my portfolio →](https://portfolio.mathias-bartolas.com/projects/inventorx)**

![InventorX interface preview](https://cdn.sanity.io/images/j4llqih5/production/842dc021d4826b0e725a04cff0ef917a5b6e53ef-1800x1400.png)

### Key Features

- **Granular asset tracking:** Tracks both generic equipment types and individual physical units by serial number and condition (`available`, `borrowed`, `damaged`).
- **Role-based access control:** Students submit hardware loan requests per academic project; admins handle approvals and automated overdue return detection.
- **Up-to-date stock visibility:** Live equipment availability across the ILIA department.

### Tech Stack & Role

- **Stack:** `Next.js` `TypeScript` `Tailwind CSS` `shadcn/ui` _(front-end in this repo)_ · `Django` `MySQL` _(external REST API)_
- **Role:** UI/UX Design, Front-End Development & technical coordination _(Academic group project)_

### Quick Start

```bash
git clone https://github.com/PROJET-BDD-InventorX/Front-End.git
cd Front-End
npm install
```

Create a `.env.local` file at the root of the project:

```env
NEXT_PUBLIC_BASE_ROUTE=http://localhost:8000/api
```

Then start the development server:

```bash
npm run dev
```
