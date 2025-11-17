# Product Information Management (PIM) Platform

A modern, enterprise-grade dashboard application that centralizes digital asset management, multi-account operations, and AI-powered productivity tools. Built for teams managing multiple products, accounts, and digital resources across cloud platforms.

## 🎯 Business Value

### For Product Teams
- **Centralized Asset Management**: Manage digital assets from Cloudflare R2 with visual gallery interface
- **Multi-Account Operations**: Handle multiple Supabase accounts and projects from a single dashboard
- **AI-Powered Insights**: Leverage Gemini AI for financial data analysis, translation, and intelligent search
- **Real-Time Collaboration**: Cloud-synchronized tasks and reminders across team members

### For Developers
- **Modern Tech Stack**: Next.js 15, TypeScript, Tailwind CSS v4 for rapid development
- **Secure Architecture**: Server-side API routes, environment-based configuration, OAuth integration
- **Cloud-Native**: Integrated with Supabase (PostgreSQL, Auth, Storage) and Cloudflare R2
- **Extensible Design**: Modular structure with reusable UI components and clear separation of concerns

### For Stakeholders
- **Cost Efficiency**: Open-source foundation reduces licensing costs
- **Scalability**: Cloud-based infrastructure supports growth from startup to enterprise
- **Security**: Anonymous authentication, server-side API key management, OAuth 2.0 support
- **Maintenance**: Comprehensive documentation and automated environment setup

---

## ✨ Core Features

### 1. **R2 Image Gallery** 🖼️
*Digital Asset Management for Product Images*

**Business Use Case**: Manage product photography, marketing assets, and design files stored in Cloudflare R2
- Masonry grid layout with responsive design (desktop, tablet, mobile)
- Infinite scroll with lazy loading (20 images per batch)
- Full-screen preview modal with zoom and keyboard navigation
- Image metadata display (filename, size, dimensions, upload date)
- Support for JPEG, PNG, GIF, WebP formats
- Placeholder tiles for unsupported file types
- Advanced error handling with retry mechanisms

**Technical Implementation**:
- AWS SDK S3 client for R2 connectivity
- React hooks for state management (`useInfiniteImages`, `useImageZoom`, `useKeyboardNav`)
- Server-side image listing via API routes
- CSS Grid masonry layout with dynamic column calculation

### 2. **Supabase Multi-Account Manager** 🔐
*Enterprise Account & Project Management*

**Business Use Case**: Developers and DevOps teams managing multiple Supabase accounts/projects
- Visual dashboard for all configured Supabase accounts
- OAuth 2.0 authentication with Google Sign-In
- Project listing with status, region, and metadata
- Account health monitoring and status badges
- Seamless switching between multiple accounts
- Secure callback handling for OAuth flows

**Technical Implementation**:
- Environment-based account configuration
- Server-side API routes for account/project data
- OAuth redirect flow with state management
- Tab-based UI with real-time status updates

### 3. **AI-Powered Search & Translation** 🤖
*Gemini AI Integration for Productivity*

**Business Use Case**: Instant information retrieval and multilingual communication
- Natural language search with contextual results
- Bidirectional English ↔ Chinese translation
- Financial data analysis (crypto prices, forex rates)
- Market trend summaries with Google Search grounding

**Technical Implementation**:
- Server actions for secure API key handling
- Gemini AI API integration
- Real-time response streaming
- Context-aware query processing

### 4. **Tasks & Reminders System** ✅
*Cloud-Synchronized Productivity Tools*

**Business Use Case**: Team task coordination and personal reminder management
- Create, edit, complete, and delete tasks
- Quick reminders (non-completable notes)
- Real-time sync via Supabase PostgreSQL
- User-scoped data with anonymous authentication
- Persistent storage with automatic conflict resolution

**Technical Implementation**:
- Supabase Auth for user management
- PostgreSQL database with Row Level Security (RLS)
- React state management with optimistic updates
- UUID-based user identification

### 5. **Interactive Map Locator** 🗺️
*Address Management & Visualization*

**Business Use Case**: Store locations, delivery addresses, customer site mapping
- Address to Google Maps link conversion
- Embeddable map iframe generation
- Copy-to-clipboard functionality
- Customizable default locations

### 6. **Financial Dashboard** 💰
*Real-Time Market Data & Analysis*

**Business Use Case**: Investment tracking, multi-currency operations, market monitoring
- Live cryptocurrency prices (BTC, ETH, configurable)
- Currency exchange rates (USD↔CAD, CAD↔RMB)
- AI-powered market trend analysis
- Historical data visualization (planned)

### 7. **Calendar & Schedule Manager** 📅
*Time Management & Planning*

**Business Use Case**: Meeting coordination, event planning, deadline tracking
- Daily schedule display
- Google Calendar integration (planned)
- Responsive design for all devices

### 8. **Media Embedding Hub** 📺
*Social Media Content Integration*

**Business Use Case**: Marketing content curation, social media monitoring
- YouTube video embedding
- TikTok share link support
- Manual URL entry interface

### 9. **Social Updates Feed** 📱
*Notifications & Updates Aggregator*

**Business Use Case**: Team communication, social media monitoring
- LinkedIn notification simulation
- Multi-platform update display (planned)

### 10. **Hero Dashboard** 🎯
*At-a-Glance Information Center*

- Real-time clock (PST timezone)
- Automatic geolocation detection
- Weather display
- Quick search bar with AI integration

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or higher
- Cloudflare R2 account (for image gallery features)
- Supabase project (for authentication and database)
- Google Gemini API key (for AI features)

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/williamjxj/PIM.git
   cd product-info-management
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure environment variables**:

   ```bash
   cp .env.sample .env.local
   ```

   Edit `.env.local` and add your credentials:

   ```bash
   # Gemini AI (Required)
   GEMINI_API_KEY=your_gemini_api_key

   # Supabase (Required)
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

   # Cloudflare R2 (Required for image gallery)
   R2_ACCOUNT_ID=your_r2_account_id
   R2_ACCESS_KEY_ID=your_r2_access_key
   R2_SECRET_ACCESS_KEY=your_r2_secret_key
   R2_BUCKET_NAME=your_bucket_name

   # Optional: Server-side operations only
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

4. **Run the development server**:

   ```bash
   npm run dev
   ```

5. **Open your browser**:

   Navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## 🛠️ Technology Stack

### Frontend

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives
- **Fonts**: Geist Sans & Geist Mono

### Backend & Cloud Services

- **Database**: [Supabase](https://supabase.com/) PostgreSQL
- **Authentication**: Supabase Auth (Anonymous + OAuth 2.0)
- **Storage**: [Cloudflare R2](https://www.cloudflare.com/products/r2/) (S3-compatible)
- **AI/ML**: [Google Gemini API](https://ai.google.dev/)
- **API Routes**: Next.js Server Actions & Route Handlers

### Development Tools

- **Package Manager**: npm
- **Linting**: ESLint with Next.js config
- **Type Checking**: TypeScript strict mode
- **Version Control**: Git with environment safety checks

### Key Dependencies

```json
{
  "@supabase/supabase-js": "^2.45.4",
  "@aws-sdk/client-s3": "^3.910.0",
  "react-masonry-css": "^1.0.16",
  "lucide-react": "^0.454.0",
  "date-fns": "4.1.0",
  "zod": "3.25.67"
}
```

---

## 📁 Project Structure

```
product-info-management/
├── app/                          # Next.js app router
│   ├── page.tsx                  # Main dashboard
│   ├── actions.ts                # Server actions (Gemini AI)
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   │
│   ├── api/                      # API route handlers
│   │   ├── r2/images/            # R2 image operations
│   │   └── supabase/             # Supabase operations
│   │       ├── accounts/         # Account management
│   │       ├── projects/         # Project listing
│   │       └── auth/google/      # OAuth callback
│   │
│   ├── r2-gallery/               # Image gallery feature
│   │   ├── page.tsx              # Gallery page
│   │   ├── actions.ts            # Server actions
│   │   ├── components/           # Gallery UI components
│   │   ├── hooks/                # Custom React hooks
│   │   ├── styles/               # Feature-specific styles
│   │   └── utils/                # Helper functions
│   │
│   ├── supabase/                 # Multi-account manager
│   ├── translator/               # Translation feature
│   ├── finance/                  # Financial dashboard
│   ├── map/                      # Map locator
│   ├── calendar/                 # Calendar view
│   ├── media/                    # Media embedding
│   ├── social/                   # Social hub
│   └── news/                     # News display
│
├── components/                   # Shared UI components
│   └── ui/                       # Radix UI components
│       ├── card.tsx
│       ├── tabs.tsx
│       ├── badge.tsx
│       └── ...
│
├── lib/                          # Shared utilities
│   ├── supabase.ts               # Supabase client
│   ├── r2-client.ts              # R2 client & utilities
│   ├── useSupabase.ts            # Auth hook
│   └── utils.ts                  # Helper functions
│
├── types/                        # TypeScript definitions
│   └── r2.ts                     # R2 type definitions
│
├── specs/                        # Feature specifications
│   ├── 001-add-r2-image/         # R2 gallery spec
│   └── 002-add-supabase-access/  # Supabase integration spec
│
├── public/                       # Static assets
├── .env.sample                   # Environment template
└── package.json                  # Dependencies
```

---

## 🔐 Security & Best Practices

### Environment Variable Security

1. **Never commit secrets**: `.env.local` is in `.gitignore`
2. **Use server-side API routes**: Keep API keys secure
3. **Rotate keys regularly**: Especially after team changes
4. **Separate environments**: Different keys for dev/staging/prod

### Pre-Deployment Checklist

```bash
# Verify .env.local is ignored
git check-ignore -v .env.local

# Check for accidentally committed secrets
git log -p | grep -i "api_key\|secret\|password"

# Scan for environment files in git
git ls-files --others --exclude-standard | grep "^\.env"
```

### Supabase Row Level Security (RLS)

All database tables use RLS policies to ensure:

- Users can only access their own data
- Anonymous authentication is supported
- Service role bypasses RLS for admin operations

### API Key Management

- **Gemini API Key**: Server-side only (no `NEXT_PUBLIC_` prefix)
- **Supabase Anon Key**: Public client-side key (safe to expose)
- **Supabase Service Role**: Server/CI environments only (⚠️ never expose)
- **R2 Credentials**: Server-side only (API routes handle storage)

---

## 📊 Architecture Overview

### Data Flow

```
User Browser
    ↓
Next.js Frontend (React)
    ↓
Server Actions / API Routes
    ↓
External Services:
    ├── Gemini AI (search, translation, finance)
    ├── Supabase (auth, database)
    └── Cloudflare R2 (image storage)
```

### Key Architectural Decisions

1. **Server Actions for AI**: Keeps API keys secure, reduces client bundle size
2. **Supabase for Auth & DB**: Unified platform for user management and data storage
3. **R2 for Assets**: Cost-effective S3-compatible storage for images
4. **Anonymous Auth**: Simplifies onboarding while maintaining data privacy
5. **Modular Features**: Each feature in its own route with dedicated components

---

## 🎨 Design System

### Color Palette

The application uses a semantic color system with Tailwind CSS:

- **Tasks/Success**: Green tones (`bg-green-100`, `text-green-800`)
- **Reminders/Warnings**: Orange tones (`bg-orange-100`, `text-orange-600`)
- **Calendar**: Pink tones (`bg-pink-100`, `text-pink-700`)
- **Finance**: Purple tones (`bg-purple-100`, `text-purple-700`)
- **News**: Red tones (`bg-red-100`, `text-red-700`)
- **Translator**: Teal tones (`bg-teal-100`, `text-teal-700`)
- **Maps**: Indigo tones (`bg-indigo-100`, `text-indigo-700`)

### Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

---

## 🧪 Development Workflow

### Available Scripts

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Feature Development Process

1. Create feature spec in `specs/00X-feature-name/`
2. Implement in `app/feature-name/`
3. Add UI components to `app/feature-name/components/`
4. Create server actions in `app/feature-name/actions.ts`
5. Add API routes if needed in `app/api/`
6. Update README.md with feature documentation

### Code Organization Guidelines

- **Server Components**: Default for pages, use for data fetching
- **Client Components**: Use `"use client"` for interactivity
- **Server Actions**: For form submissions and mutations
- **API Routes**: For external API integrations and webhooks

---

## 📚 Feature Documentation

### R2 Image Gallery

**Location**: `/r2-gallery`

**Setup**:

1. Create Cloudflare R2 bucket
2. Add R2 credentials to `.env.local`
3. Upload images via Cloudflare dashboard or API
4. Gallery automatically displays all images

**Key Files**:

- `app/r2-gallery/page.tsx` - Main gallery page
- `lib/r2-client.ts` - R2 SDK wrapper
- `app/api/r2/images/route.ts` - Image listing API

**Supported Formats**: JPEG, PNG, GIF, WebP

### Supabase Multi-Account Manager

**Location**: `/supabase`

**Setup**:

1. Configure multiple accounts in environment variables
2. Each account has unique credentials
3. OAuth callback at `/api/supabase/auth/google/route.ts`

**Key Files**:

- `app/supabase/page.tsx` - Dashboard UI
- `app/api/supabase/accounts/route.ts` - Account listing
- `app/api/supabase/projects/route.ts` - Project management

### Tasks & Reminders

**Location**: Main dashboard (`/`)

**Setup**:

1. Supabase automatically handles anonymous auth
2. Data stored in `tasks` table with RLS
3. Real-time sync enabled by default

**Key Files**:

- `app/page.tsx` - Dashboard with tasks UI
- `lib/supabase.ts` - Supabase client
- `lib/useSupabase.ts` - Auth hook

---

## 🤝 Contributing

### Getting Started

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- Follow TypeScript strict mode
- Use semantic commit messages
- Add JSDoc comments for complex functions
- Ensure all features are responsive
- Test on multiple browsers

---

## 🐛 Troubleshooting

### Common Issues

**1. Supabase Connection Error**

```
Error: Missing required Supabase configuration
```

Solution: Check `.env.local` has correct `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**2. R2 Images Not Loading**

```
Error: Failed to load images from R2
```

Solution: Verify R2 credentials and bucket name in `.env.local`

**3. Gemini API Rate Limit**

```
Error: 429 Too Many Requests
```

Solution: Implement request throttling or upgrade API quota

**4. OAuth Redirect Loop**

Solution: Check OAuth callback URL matches: `http://localhost:3000/api/supabase/auth/google`

### Debug Mode

Enable detailed logging:

```bash
# Add to .env.local
NEXT_PUBLIC_DEBUG=true
```

---

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Cloudflare R2 Documentation](https://developers.cloudflare.com/r2/)
- [Google Gemini API](https://ai.google.dev/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Project Specifications

- [001: R2 Image Gallery](/specs/001-add-r2-image/spec.md)
- [002: Supabase Integration](/specs/002-add-supabase-access/spec.md)

---

## 📄 License

This project is provided as-is for personal and commercial use.

---

## 📞 Support

For questions or issues:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review feature specs in `/specs/` directory
3. Open an issue on GitHub
4. Contact the development team

---

**Built with ❤️ using Next.js, Supabase, and Cloudflare R2**
