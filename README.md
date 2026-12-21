# InventorX

Web platform for managing university IoT equipment inventory, with real-time stock tracking and automated student loan requests.

> **[Read the full case study on my portfolio →](https://portfolio.mathias-bartolas.com/projects/inventorx)**

![InventorX interface preview](https://cdn.sanity.io/images/j4llqih5/production/842dc021d4826b0e725a04cff0ef917a5b6e53ef-1800x1400.png)

### Key Features

- **Granular asset tracking:** Normalized relational schema (MCD/MLD) separating generic item types from individual physical units (`available`, `borrowed`, `damaged`).
- **Role-based access control:** Students submit hardware loan requests per academic project; admins handle approvals and automated overdue return detection.
- **Real-time stock visibility:** Live equipment availability across the ILIA department.

### Tech Stack & Role

- **Stack:** `Next.js` `TypeScript` `Tailwind CSS` `shadcn/ui` · `Django` `MySQL`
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
