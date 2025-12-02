# Ultimate Genius - DSA Learning Companion

## Overview

Ultimate Genius is a personalized DSA (Data Structures & Algorithms) learning companion designed to help students, job seekers, and developers maintain consistent practice and structured learning. The application combines AI-powered daily task generation, interactive quizzes, reflection-based problem tracking, and comprehensive analytics to create an engaging learning experience.

The platform features a unique dual-theme system offering both a gamified "Gaming Zone" experience and a clean "Professional Mode" interface, sharing identical functionality with radically different aesthetics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **State Management:** TanStack Query (React Query) for server state
- **Styling:** Tailwind CSS with CSS variables for theming
- **Component Library:** Radix UI primitives with custom shadcn/ui components
- **Build Tool:** Vite

**Design Pattern:** Component-based architecture with a comprehensive design system supporting dual themes (gaming/professional). The theme system uses CSS custom properties and context providers to switch between two complete visual identities while maintaining identical layouts and functionality.

**Key Architectural Decisions:**
- Single-page application with client-side routing for fast navigation
- Theme context provider manages global theme state (world: gaming/professional, dark mode)
- Custom component library built on Radix UI for accessibility and customization
- Responsive design with mobile-first approach and dedicated mobile navigation
- Progressive enhancement with FAB (Floating Action Button) for quick actions

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database ORM:** Drizzle ORM
- **Schema Validation:** Zod with drizzle-zod integration
- **Build System:** esbuild for server bundling

**Data Layer:**
- Memory storage implementation (`MemStorage`) currently in use for development
- Database schema defined with Drizzle ORM, prepared for PostgreSQL integration
- Type-safe database operations with Zod schema validation
- Shared schema types between client and server via `@shared` module

**API Design:**
- RESTful API structure with `/api` prefix for all application routes
- Middleware pipeline: JSON parsing, URL encoding, request logging
- Error handling with structured HTTP responses
- Session support prepared (dependencies included for connect-pg-simple, express-session)

**Key Architectural Decisions:**
- Monorepo structure with shared types between client and server
- In-memory storage currently used; designed to easily swap to PostgreSQL via Drizzle
- Module resolution via path aliases (`@/`, `@shared/`, `@assets/`)
- Server-side bundling reduces cold start time by bundling allowlisted dependencies

### Database Schema

**Core Entities:**
- **User:** Profile information including username, email, avatar, bio, LeetCode handle
- **UserPreferences:** Theme selection, goals (interview prep, competitive, learning, revision), skill level, daily time commitment, preferred study window, selected topics, notification settings
- **DSATopic:** Topic catalog with categories (arrays, strings, trees, graphs, etc.), difficulty levels, descriptions
- **Task:** Daily personalized tasks with type (recap, quiz, problem), status tracking, estimated time, scheduling
- **RecapCard:** Learning content cards with code examples, key takeaways, related problems
- **QuizQuestion:** Multiple-choice questions with difficulty, explanations, topic associations
- **LeetCodeSubmission:** Problem tracking with platform info, difficulty, confidence ratings, lessons learned, solution approaches, time/space complexity
- **FeedCard:** Daily content feed with types (concept, challenge, tip, motivation), code snippets

**Data Model Design:**
- User-centric design with all entities linked to userId
- Topic-based organization for content categorization
- Status tracking for progress monitoring (tasks, submissions)
- Temporal data with timestamps for scheduling and analytics

### External Dependencies

**UI Framework:**
- **Radix UI:** Comprehensive set of unstyled, accessible UI primitives (dialogs, dropdowns, accordions, tabs, etc.)
- **shadcn/ui:** Pre-built component patterns using Radix UI and Tailwind CSS
- **Tailwind CSS:** Utility-first CSS framework with custom theme configuration

**State & Data Management:**
- **TanStack Query:** Server state management with caching, background updates, and optimistic updates
- **React Hook Form:** Form state management with `@hookform/resolvers` for validation
- **Zod:** Schema validation for both client-side forms and API contracts

**Database & Backend:**
- **@neondatabase/serverless:** PostgreSQL driver optimized for serverless environments
- **Drizzle ORM:** Type-safe ORM with schema migration support
- **connect-pg-simple:** PostgreSQL session store for Express

**Date & Utility:**
- **date-fns:** Modern date utility library for formatting and manipulation
- **nanoid:** Unique ID generation
- **class-variance-authority:** Type-safe component variant management
- **clsx & tailwind-merge:** Class name composition utilities

**Development Tools:**
- **Vite:** Fast development server and build tool
- **TypeScript:** Type safety across the entire stack
- **esbuild:** Fast bundler for production server builds
- **@replit/vite-plugins:** Replit-specific development enhancements (error overlay, cartographer, dev banner)

**Prepared Integrations (dependencies present, not yet implemented):**
- Express session management with memory/PostgreSQL stores
- Rate limiting (express-rate-limit)
- Authentication scaffold (passport, passport-local, jsonwebtoken)
- Email capabilities (nodemailer)
- File uploads (multer)
- API integrations (axios, openai, @google/generative-ai)
- Payment processing (stripe)
- WebSocket support (ws)
- Excel export (xlsx)

**Fonts:**
- Google Fonts: Architects Daughter, DM Sans, Fira Code, Geist Mono (loaded via CDN)