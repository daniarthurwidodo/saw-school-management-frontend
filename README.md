# SAW School Management System - Frontend

This is the frontend application for the SAW School Management System, built with Next.js 15, React 19, TypeScript, and Ant Design.

## Project Overview

The SAW School Management System is a comprehensive web application designed to streamline school operations including student management, course administration, attendance tracking, grade management, and more. This frontend application provides an intuitive user interface for administrators, teachers, and students to interact with the system.

## Key Technologies

- **Next.js 15** with App Router and Turbopack
- **React 19** with Server Components
- **TypeScript** for type safety
- **Ant Design** for UI components
- **TanStack Query** for server state management
- **TanStack Table** for data table handling
- **@hello-pangea/dnd** for drag and drop functionality
- **react-trello** for Trello-like boards

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## Project Structure

```
src/
├── app/                 # App Router directory
│   ├── dashboard/       # Dashboard layouts and pages
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
```

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm run start` - Starts the production server
- `npm run lint` - Runs ESLint for code quality checks

## Development Guidelines

- All new components should be created in the appropriate subdirectories within `src/app/`
- Follow the existing TypeScript patterns for type safety
- Use Ant Design components for UI elements
- Implement TanStack Query for data fetching and caching
- Use @hello-pangea/dnd for drag and drop functionality
- Use react-trello for Trello-like boards

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [React Documentation](https://react.dev/) - learn about React 19 features
- [Ant Design Documentation](https://ant.design/) - learn about Ant Design components
- [TanStack Query Documentation](https://tanstack.com/query/latest) - learn about server state management
- [@hello-pangea/dnd Documentation](https://github.com/hello-pangea/dnd) - learn about drag and drop functionality

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
