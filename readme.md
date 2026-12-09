# Property Management Application

A modern property management web application built with Next.js, React, and Tailwind CSS.

> This repository currently contains the starter Next.js application. Feature development and the property management modules are planned for future updates.

## Overview

The Property Management Application is intended to provide a central platform for managing properties, tenants, leases, maintenance requests, payments, and related records.

## Current Status

- Next.js application initialized
- App Router enabled
- Tailwind CSS configured
- Responsive starter page available
- ESLint configured
- Property management features not yet implemented

## Technology Stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 4
- JavaScript
- [Geist](https://vercel.com/font) font family
- npm

## Planned Features

- Property and unit listings
- Tenant management
- Lease and contract tracking
- Rent and payment management
- Maintenance request tracking
- Dashboard and reporting
- Authentication and role-based access
- Search and filtering

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) 20.9 or later
- npm

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Amansingh9931/Property-Management-application.git
cd Property-Management-application
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The application starts in development mode with hot reloading enabled.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |

## Environment Variables

No environment variables are required by the current starter application.

If environment variables are added later, document them in a committed `.env.example` file and keep secrets out of source control.

## Project Structure

```text
app/
  favicon.ico
  globals.css
  layout.js
  page.js
public/
  Static images and SVG assets
eslint.config.mjs
jsconfig.json
next.config.mjs
package.json
package-lock.json
readme.md
```

## Development

- Main application routes are located in `app/`
- Shared global styles are in `app/globals.css`
- Static assets are stored in `public/`
- The root layout is defined in `app/layout.js`
- The current home page is defined in `app/page.js`

Before submitting a change, run:

```bash
npm run lint
npm run build
```

## Production Deployment

Build the application:

```bash
npm run build
```

Start the production server locally:

```bash
npm run start
```

The application can also be deployed to platforms that support Next.js, such as [Vercel](https://vercel.com/).

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run lint and build checks.
5. Open a pull request with a clear description of the change.

Please keep changes focused and avoid committing environment files, credentials, or generated build folders.

## Repository

- **GitHub:** [Amansingh9931/Property-Management-application](https://github.com/Amansingh9931/Property-Management-application)