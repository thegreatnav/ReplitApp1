# Overview

This is a **Meme Analytics Dashboard** application built as a full-stack web application for tracking viral content and analyzing meme performance in real-time. The application provides comprehensive analytics with interactive dashboards, trending insights, and AI-powered analytics for meme content analysis.

The project follows a modern monorepo structure with a React frontend, Express.js backend, and PostgreSQL database using Drizzle ORM for type-safe database operations.

## Recent Updates (August 2025)
- **Dynamic API Integration**: Connected to Imgflip API for real meme template data
- **Social Media Hashtag Data**: Integrated Apify API for trending hashtag analytics from Instagram, TikTok, and YouTube  
- **Real-time Data Fetching**: Implemented automatic refresh intervals for live data updates
- **Enhanced Error Handling**: Added loading states and fallback data for improved user experience
- **Interactive Storytelling**: Added Story Mode with guided narratives and automated progression through key insights
- **Guided Tours**: Implemented step-by-step guided tours with interactive tooltips and contextual help
- **Narrative Insights**: Created detailed story-driven analytics with expandable insights and contextual explanations
- **Trend Spotlight**: Added focused trend analysis with timeline visualization and platform distribution tracking

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: Radix UI components with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with `/api` prefix routing
- **Development**: tsx for TypeScript execution in development
- **Production**: esbuild for fast bundling and deployment

## Database Architecture
- **Database**: PostgreSQL with connection pooling
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema changes
- **Connection**: Neon Database serverless PostgreSQL (@neondatabase/serverless)
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple

## Component Architecture
- **Design System**: shadcn/ui with Radix UI primitives
- **Theme**: New York style variant with CSS custom properties
- **Layout**: Responsive design with mobile-first approach
- **Components**: Modular dashboard components (charts, carousels, stats, insights)
- **Icons**: Lucide React for consistent iconography

## Development Workflow
- **Type Safety**: Strict TypeScript configuration with path mapping
- **Code Quality**: ESLint and TypeScript compiler checks
- **Development**: Hot reload with Vite HMR
- **Build Process**: Vite for client build, esbuild for server bundling
- **Environment**: Development/production environment detection

## File Structure
- `/client` - React frontend application
- `/server` - Express.js backend application  
- `/shared` - Shared TypeScript types and schemas
- `/migrations` - Database migration files
- Component organization follows feature-based structure within dashboard modules

# External Dependencies

## API Services
- **Imgflip API**: Free meme template and image data (no authentication required)
- **Apify API**: Social media hashtag research and trending data extraction
  - Requires APIFY_API_KEY environment variable
  - Supports Instagram, TikTok, and YouTube hashtag analytics
  - Fallback mock data provided when API unavailable

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database operations and migrations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI and Styling
- **Radix UI**: Headless UI components for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Google Fonts**: Inter font family for typography

## Frontend Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Schema validation and type safety
- **Wouter**: Lightweight routing
- **date-fns**: Date manipulation utilities
- **Embla Carousel**: Carousel/slider components

## Development Tools
- **Vite**: Build tool and development server
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler
- **PostCSS**: CSS processing with Autoprefixer
- **Replit Integration**: Development environment optimizations for Replit platform

## Backend Dependencies
- **Express.js**: Web application framework
- **CORS**: Cross-origin resource sharing middleware
- **Body parsing**: JSON and URL-encoded request handling
- **Session management**: PostgreSQL-backed session storage

The application is designed to be deployed on platforms supporting Node.js with PostgreSQL database connectivity, with particular optimization for Replit's development and hosting environment.