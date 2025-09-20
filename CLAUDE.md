# Claude Code Configuration

## Project Overview
SAW School Management Frontend - Next.js application with Ant Design components for school management dashboard and task tracking.

## Key Technologies
- **Framework**: Next.js 15.5.3 with Turbopack
- **UI Library**: Ant Design (antd) 5.23.0
- **Styling**: Tailwind CSS 4.0
- **Language**: TypeScript 5
- **Drag & Drop**: @hello-pangea/dnd 18.0.1
- **State Management**: React Query (@tanstack/react-query) 5.89.0
- **Data Tables**: @tanstack/react-table 8.21.3

## Project Structure
```
src/
├── app/                          # Next.js app directory
│   ├── api/tasks/               # API routes for task data
│   ├── dashboard/               # Dashboard pages and components
│   │   ├── layout.tsx          # Dashboard layout with sidebar
│   │   └── task/               # Task management pages
│   │       └── (components)/   # Task-related components
│   │           ├── kanban.tsx  # Kanban board component
│   │           └── task-form.tsx # Task creation/editing form
│   ├── task/                   # Additional task pages
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Homepage
├── lib/
│   └── taskData.ts             # Data fetching and transformation utilities
public/
├── data/
│   └── task-data.json          # Task data source
├── avatars/                    # User avatars
└── images/                     # Task-related images
```

## Development Commands
- **lint**: `eslint` - Run ESLint
- **typecheck**: `tsc --noEmit` - Run TypeScript type checking

## Build Commands (RESTRICTED)
⚠️ **DO NOT RUN THESE COMMANDS:**
- `npm run dev` - Development server (user will test manually)
- `npm run build` - Production build (user will test manually)
- `npm start` - Production server

## Key Components

### Kanban Board (`src/app/dashboard/task/(components)/kanban.tsx`)
- Displays task cards with drag-and-drop functionality
- Shows main tasks with embedded subtasks list
- Features progress tracking and assignee information
- Uses data from `public/data/task-data.json`

### Task Form (`src/app/dashboard/task/(components)/task-form.tsx`)
- Modal form for creating/editing tasks
- Uses proper TypeScript interfaces
- Ant Design form components

### Data Layer (`src/lib/taskData.ts`)
- Fetches task data from JSON file
- Transforms hierarchical task data to Kanban format
- Includes subtasks within main task cards

## Configuration Notes
- Uses absolute imports with `@/` alias
- ESLint configured for Next.js
- TypeScript strict mode enabled
- Turbopack for faster builds

## Recent Enhancements
- Integrated task data from JSON file into Kanban component
- Added subtasks display within main task cards
- Enhanced card UI with assignee avatars, priority tags, and progress tracking
- Fixed TypeScript interfaces and ESLint warnings

## Testing Guidelines
- User will manually test dev server and builds
- Focus on code quality and TypeScript compliance
- Ensure ESLint passes before suggesting changes