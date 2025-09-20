# Qwen Development Context

This file contains context and guidelines for AI assistants working on this project.

## Project Overview

SAW School Management System is a comprehensive web application for managing school operations including:
- Student information management
- Course and class administration
- Attendance tracking
- Grade management
- Teacher and staff management
- Parent communication portal

## Development Guidelines

### Frontend Stack
- Next.js 15 with App Router
- React 19 with Server Components
- TypeScript for type safety
- Ant Design for UI components
- TanStack Query for server state
- TanStack Table for data tables
- @hello-pangea/dnd for drag and drop functionality
- react-trello for Trello-like boards
- lucide-react for additional icons

### File Structure
```
src/
├── app/                 # App Router directory
│   ├── dashboard/       # Dashboard layouts and pages
│   ├── task/            # Task management pages
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   ├── drag-and-drop-example.tsx  # Drag and drop example
│   ├── trello-example.tsx         # Trello board example
│   └── globals.css      # Global styles
├── types/               # TypeScript declaration files
```

### Component Development
1. Create new components in appropriate subdirectories
2. Use TypeScript interfaces for props
3. Follow existing patterns for data fetching with TanStack Query
4. Use Ant Design components when available
5. Implement responsive design

### Data Management
- Use TanStack Query for all server state management
- Implement proper error handling and loading states
- Follow REST API patterns for backend communication
- Use optimistic updates where appropriate

## Common Tasks

### Adding a New Page
1. Create a new directory in `src/app/`
2. Add `page.tsx` for the page content
3. Add `layout.tsx` if custom layout is needed
4. Implement data fetching with TanStack Query
5. Use Ant Design components for styling

### Creating a New Component
1. Create component in appropriate directory
2. Define TypeScript interface for props
3. Implement component with Ant Design where possible
4. Add proper error handling
5. Export component for use in pages

## API Integration
- Base API URL: `/api` (to be configured)
- All API calls should use TanStack Query
- Implement proper error handling for network requests
- Use environment variables for API configuration

## Styling Guidelines
- Use Ant Design components for UI elements
- Maintain consistent design language
- Ensure accessibility compliance
- Implement responsive design for all screen sizes

## Icon Libraries
The project uses multiple icon libraries for different purposes:
1. **@ant-design/icons** - Primary icon library for Ant Design components
2. **lucide-react** - Additional icon library with clean, consistent icons

When adding new icons, prefer Ant Design icons first, then use Lucide React icons for any additional needs.

## Drag and Drop Functionality
- Use @hello-pangea/dnd for drag and drop features
- Follow the existing patterns in `drag-and-drop-example.tsx`
- Implement proper state management for drag operations

## Trello-like Boards
- Use @hello-pangea/dnd for Trello-like board features (replaced react-trello due to React 19 incompatibility)
- Follow the existing patterns in `trello-example.tsx`
- Implement proper state management for board operations

## Testing
- Unit tests for utility functions
- Component tests for complex UI elements
- Integration tests for critical user flows
- End-to-end tests for key functionality

## Deployment
- Vercel deployment pipeline
- Environment-specific configuration
- CI/CD with GitHub Actions

## Key Technologies and Libraries

### Next.js 15
- Uses App Router with server components
- Turbopack for fast builds
- TypeScript for type safety

### Ant Design
- Primary UI component library
- Configured with `ConfigProvider` in root layout
- Uses Chinese locale (zhCN) but can be changed

### @hello-pangea/dnd
- Modern replacement for react-beautiful-dnd
- Used for drag and drop functionality
- Example implementation in `drag-and-drop-example.tsx`

### Trello-like Boards (using @hello-pangea/dnd)
- Used for Trello-like board components (replaced react-trello due to React 19 incompatibility)
- Custom implementation in `trello-example.tsx`
- Example implementation in `trello-example.tsx`

### lucide-react
- Lightweight icon library with 1000+ icons
- Clean, consistent design
- Example implementation in `src/app/task/components/lucide-example.tsx`

### TanStack Query
- Used for server state management
- Handles caching, background updates, and stale data

### TanStack Table
- Used for complex data table implementations

## Project Structure Details

### Root Files
- `src/app/layout.tsx` - Root layout with Ant Design ConfigProvider
- `src/app/page.tsx` - Home page with feature overview
- `src/app/drag-and-drop-example.tsx` - Example drag and drop implementation
- `src/app/trello-example.tsx` - Example Trello board implementation
- `src/app/globals.css` - Global styles with Tailwind CSS

### Dashboard Module
- `src/app/dashboard/layout.tsx` - Dashboard layout with sidebar navigation
- `src/app/dashboard/page.tsx` - Dashboard overview page with statistics and activities

### Task Module
- `src/app/task/layout.tsx` - Task layout
- `src/app/task/page.tsx` - Task page with tabbed interface
- `src/app/task/components/kanban.tsx` - Kanban board using @hello-pangea/dnd
- `src/app/task/components/dnd.tsx` - Drag and drop board using @hello-pangea/dnd
- `src/app/task/components/lucide-example.tsx` - Example usage of Lucide React icons

### Type Definitions
- `src/types/react-trello.d.ts` - REMOVED (was custom type definitions for react-trello library)

## Configuration Files

### Next.js Configuration
- `next.config.ts` - Next.js configuration file

### ESLint Configuration
- `eslint.config.mjs` - ESLint configuration with Next.js core web vitals and TypeScript

### PostCSS Configuration
- `postcss.config.mjs` - PostCSS configuration with Tailwind CSS plugin

### Git Ignore
- `.gitignore` - Specifies intentionally untracked files to ignore

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Important Notes

1. **Do not run `npm run dev`** unless explicitly requested by the user
2. All new components should use Ant Design components for consistency
3. Follow TypeScript best practices with strict typing
4. Use functional components with React hooks
5. Implement proper error handling for all async operations
6. Maintain responsive design using Ant Design's grid system
7. Use the existing color scheme and styling patterns
8. The project uses Tailwind CSS for global styles but Ant Design for components
9. Make sure to update the `.qwen/PROJECT_SUMMARY.md` file when completing significant tasks