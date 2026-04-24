# Form App

A full-stack form builder and assessment app built with React Router v7, Prisma, PostgreSQL, and an AI assistant powered by Groq.

## Requirements

- **Node.js** >= 22
- **PostgreSQL** database
- **Yarn** (recommended) or npm

## Setup

### 1. Install dependencies

```bash
yarn install
# or
npm install
```

### 2. Environment variables

Create a `.env` file in the project root. Required variables:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/formapp
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

### 3. Database

Run migrations to create the tables:

```bash
npx prisma migrate dev
```

> `prisma generate` is called automatically as part of `yarn build`, so no need to run it separately.

## Running the app

### Development

```bash
yarn dev
```

The app will be available at `http://localhost:5173`.

### Production

Build and then start:

```bash
yarn build
yarn start
```

## Roles

The app has two roles: **admin** and **user**.

|                              | Admin | User |
| ---------------------------- | ----- | ---- |
| Create / edit / delete forms | Yes   | No   |
| Fill out forms               | No    | Yes  |

- **To act as a user** — open the app without logging in (the home page `/` is the public-facing form list).
- **To act as an admin** — register a new account or log in at `/login`. To go back to being a user, sign out via the button in the top-right corner.

## Features

### Admin — Form Builder

- Create, edit, and delete forms from the `/admin/forms` dashboard.
- Each form has a title, description, and any number of fields (`text`, `number`, `textarea`).
- Fields can be reordered via drag-and-drop.

### Admin — AI Assistant

To reduce repetitive work, the builder includes two AI helpers (requires a valid `GROQ_API_KEY`):

- **Polish metadata** — auto-improves the form title and description based on what you've typed.
- **Generate from prompt** — describe the form you need in plain language and the AI generates the full field list for you to review before applying.

### User — Form Assessment

- Users browse all published forms on the home page.
- Clicking **Fill form** opens a dialog with all form fields as live inputs.
- After submitting, a summary dialog shows all entered values.
