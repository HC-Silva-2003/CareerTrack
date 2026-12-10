# CareerTrack

CareerTrack is a Job & Internship Application Tracker built with Next.js and TypeScript. It is a student portfolio and learning project focused on helping users organize and follow their job and internship applications.

> **Project status: Currently in Development**
>
> CareerTrack-specific application tracking features are planned. The current application is still the initial Next.js starter screen.

## Project Overview

Job and internship applications can involve tracking multiple companies, roles, deadlines, and application updates. CareerTrack aims to provide one place to organize this information and make application progress easier to follow.

## Implemented Features

The repository currently contains the initial Next.js app setup:

- A starter home page.
- A root app layout with Geist font configuration.
- Project scripts for development, production builds, and linting.

**No CareerTrack-specific application tracking features are implemented yet.**

## Planned Features

The following tracker features are planned and are not currently available:

- Add, view, edit, and delete job or internship applications.
- Track application stages, such as **Interested**, **Applied**, **Interviewing**, **Offer**, and **Rejected**.
- Search and filter applications by company, role, status, or date.
- Record important dates, notes, and follow-up reminders.
- View a dashboard summarizing application progress.

## Technologies Used

- **Next.js 16.5.1** — React framework using the App Router.
- **React 19.3.1** — User interface library.
- **TypeScript 5.9.3** — JavaScript with static typing.
- **Tailwind CSS 4.3.3** — Utility-first styling.
- **Geist** — Font family configured with `next/font`.
- **ESLint 10.16.0** — Code linting.

## Installation

### Prerequisites

- Node.js and npm
- Git

Clone the repository and install its dependencies:

```bash
git clone https://github.com/HC-Silva-2003/CareerTrack.git
cd CareerTrack
npm install
```

## Run Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create and run a production build:

```bash
npm run build
npm run start
```

To check the code with ESLint:

```bash
npm run lint
```

## Project Structure

```text
CareerTrack/
├── public/                 # Static assets
├── src/
│   └── app/
│       ├── favicon.ico     # App icon
│       ├── globals.css     # Global styles
│       ├── layout.tsx      # Root layout and metadata
│       └── page.tsx        # Home page (currently the starter screen)
├── .gitignore
├── next-env.d.ts          # Next.js TypeScript declarations
├── AGENTS.md               # Repository instructions
├── eslint.config.mjs       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── package-lock.json       # Locked npm dependency versions
├── package.json            # Dependencies and project scripts
├── README.md
└── tsconfig.json           # TypeScript configuration
```

## Screenshots

Screenshots will be added later as the project develops.

## Future Improvements

- Add persistent storage for application data.
- Add user accounts and authentication.
- Improve responsiveness and accessibility across devices.
- Add optional reminders for deadlines and follow-ups.
- Add tests and deploy a live version of the application.

## Author

**HC-Silva-2003**
GitHub: [github.com/HC-Silva-2003](https://github.com/HC-Silva-2003)
