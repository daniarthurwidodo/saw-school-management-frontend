# Claude Code Rules

## Command Restrictions

### NEVER RUN THESE COMMANDS:
- `npm run dev` - User will test development server manually
- `npm run build` - User will test production builds manually
- `npm start` - User will test production server manually
- `yarn dev` / `yarn build` / `yarn start` - Same restrictions apply
- `pnpm dev` / `pnpm build` / `pnpm start` - Same restrictions apply

### ALLOWED COMMANDS:
- `npm run lint` - ESLint checking
- `npm run typecheck` - TypeScript checking (if available)
- File operations (read, write, edit, glob, grep)
- Git operations (status, diff, log, commit, etc.)

## Development Guidelines

### Code Quality
- Always run `npm run lint` after making changes
- Ensure TypeScript compliance
- Follow existing code patterns and conventions
- Use proper interfaces and types

### File Operations
- Read files before editing to understand context
- Use absolute paths for file operations
- Follow existing import patterns (`@/` alias)

### Testing
- User will handle manual testing of the application
- Focus on code correctness and type safety
- Suggest testing approaches but don't run dev commands

## Project-Specific Rules

### Ant Design Components
- Don't use deprecated props (e.g., `size` on Tag components)
- Follow Ant Design best practices
- Use proper TypeScript interfaces for component props

### Task Management
- Main tasks should include subtasks in the data structure
- Use proper status mapping for Kanban lanes
- Maintain data consistency between JSON and TypeScript interfaces

### Architecture
- Keep data fetching logic in `src/lib/`
- Use proper component organization in `(components)/` directories
- Follow Next.js 13+ app directory conventions