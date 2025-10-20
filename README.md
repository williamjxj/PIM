# Personal Information Management (PIM) Suite

A comprehensive personal dashboard application that centralizes essential daily tools to simplify your life and improve productivity.

## 🌟 Features

### 1. **Hero Header**
- Real-time PST clock display
- Automatic geolocation detection
- Weather display (mock data)
- Quick AI-powered search using Gemini

### 2. **Tasks & Reminders Manager**
- Create and manage to-do tasks (with completion tracking)
- Add quick reminders (non-completable notes)
- Real-time sync with Firebase Firestore
- Private user data with anonymous authentication

### 3. **Address Locator**
- Convert addresses to Google Maps links
- Generate embeddable map iframes
- Default address: 9727 152B Street, Surrey, BC, Canada
- Copy-to-clipboard functionality

### 4. **Bilingual Translator**
- English ↔ Chinese translation
- Powered by Gemini AI
- Instant translation with direction switching

### 5. **Financial Dashboard**
- Real-time cryptocurrency prices (BTC, ETH)
- Currency exchange rates (USD→CAD, CAD→RMB)
- Market trend summaries
- Powered by Gemini with Google Search grounding

### 6. **News Display**
- Local news headlines (mock data for stability)
- Organized by source and time

### 7. **Calendar View**
- Daily schedule display
- Placeholder for Google Calendar integration

### 8. **Media Feed Entry**
- Embed YouTube videos
- Support for TikTok share links
- Manual URL paste interface

### 9. **Social Hub**
- LinkedIn notification simulation
- Mock social updates display

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Firebase project (optional, for task persistence)
- Gemini API key (required for AI features)

### Installation

1. Clone or download this project
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Add your Firebase configuration (optional)
   - Add your Gemini API key (required) - **Note: Use `GEMINI_API_KEY` without the `NEXT_PUBLIC_` prefix for security**

4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

### Local Development Setup

1. Create your local environment file:

   ```bash
   cp .env.sample .env.local
   ```

2. Configure required variables:

   ```bash
   # Required for AI features
   GEMINI_API_KEY=           # From Google AI Studio
   
   # Required for Supabase features
   NEXT_PUBLIC_SUPABASE_URL=        # Your project URL (e.g., https://your-project.supabase.co)
   NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Your project's anon/public key
   
   # Optional: For Supabase Storage/R2 features
   NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET=  # Your storage bucket name
   
   # Optional: For server-side operations only
   SUPABASE_SERVICE_ROLE_KEY=       # ⚠️ Server/CI environments only - never expose in client code
   ```

### Environment Variable Details

#### Required Variables

- `GEMINI_API_KEY` - Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
  - **Important**: Do NOT use `NEXT_PUBLIC_` prefix to keep the API key secure on the server
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
  - Format: `https://your-project.supabase.co`
  - Found in: Project Settings → API → Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous/public key
  - Found in: Project Settings → API → Project API keys
  - Used for: Public client-side operations (auth, public data)

#### Optional Variables

- `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET` - Storage bucket name for R2 features
  - Required if using image upload or storage features
- `SUPABASE_SERVICE_ROLE_KEY` - Privileged server-side access key
  - ⚠️ **Security Warning**: Never expose in client-side code or commit to repository
  - Used only for: Server operations and CI/CD pipelines
  - Found in: Project Settings → API → Project API keys (service_role)

### Environment Security Notes

1. Never commit `.env.local` to the repository
2. Use different keys for development and production
3. Rotate keys if they're ever exposed
4. Keep service role key secure - only use in trusted server environments

### Git Safety Best Practices

1. Verify `.env.local` is in `.gitignore`:

   ```bash
   # Check if file is ignored
   git check-ignore -v .env.local
   
   # If not ignored, ensure these lines are in .gitignore:
   .env*
   .env.local
   ```

2. Check for untracked environment files:

   ```bash
   # List all untracked env files
   git ls-files --others --exclude-standard | grep "^\.env"
   ```

3. Scan for accidentally committed secrets:

   ```bash
   # Search git history for potential keys
   git log -p | grep -i "supabase.*key"
   ```

4. If secrets are accidentally committed:

   ```bash
   # DO NOT just remove the secret - it remains in git history
   # Instead:
   1. Immediately rotate the exposed keys in Supabase dashboard
   2. Contact your team lead or security team
   3. Consider using BFG Repo-Cleaner to remove secrets from history
   ```

5. Safe practices:
   - Use `.env.sample` as a template (no real values)
   - Double-check `git status` before committing
   - Consider using pre-commit hooks to catch secrets
   - Never store environment files in cloud sync folders
   - Use a password manager for team secret sharing

### CI/CD Environment Setup

1. **GitHub Actions**:
   - Add secrets in repository settings:
     - `SUPABASE_URL`
     - `SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY` (if needed)
   - Reference in workflow:

     ```yaml
     env:
       NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
       NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.SUPABASE_ANON_KEY }}
       SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}
     ```

2. **Vercel**:
   - Add environment variables in project settings
   - Mark service role key as Production Only
   - Use Vercel CLI for local development:

     ```bash
     vercel env pull .env.local
     ```

3. **Other CI Platforms**:
   - Use secure environment variable storage
   - Mask variables in CI logs
   - Restrict environment access to protected branches
   - See `specs/002-add-supabase-access/examples/ci-config-examples.md` for more examples

### Environment Separation

1. **Development**:
   - Use `.env.local` with development project
   - Local-only features enabled
   - Debug logging active

2. **Staging/CI**:
   - Dedicated test project
   - Full access for integration tests
   - Service role key available

3. **Production**:
   - Restricted permissions
   - Service role key only on backend
   - Enhanced security policies

### Shell-Specific Environment Setup

1. **Bash/Zsh**:

   ```bash
   # Export variables for current session
   export $(cat .env.local | grep -v '^#' | xargs)
   
   # Or source in your shell config
   source .env.local
   ```

2. **Fish**:

   ```fish
   # Export variables for current session
   for line in (cat .env.local | grep -v '^#')
     set -l key (echo $line | cut -d '=' -f 1)
     set -l value (echo $line | cut -d '=' -f 2-)
     set -gx $key $value
   end
   ```

3. **PowerShell**:

   ```powershell
   # Load .env.local content
   Get-Content .env.local | Where-Object { $_ -notmatch '^#' } | ForEach-Object {
     $key, $value = $_ -split '=', 2
     [Environment]::SetEnvironmentVariable($key, $value)
   }
   ```

### Common Error Messages & Solutions

1. **Missing Configuration**:

   ```plaintext
   Error: Missing required Supabase configuration:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```

   Solution: Copy `.env.sample` to `.env.local` and fill in your project values.

2. **Invalid URL Format**:

   ```plaintext
   Error: Invalid NEXT_PUBLIC_SUPABASE_URL
   URL must be in the format: https://your-project.supabase.co
   ```

   Solution: Check your project URL in the Supabase dashboard.

3. **Invalid Key Format**:

   ```plaintext
   Error: Invalid NEXT_PUBLIC_SUPABASE_ANON_KEY format
   ```

   Solution: Ensure you're using the correct key from Project Settings → API.

## 🔒 Security

- All Gemini API calls are made through server actions to keep the API key secure
- Supabase authentication uses anonymous sign-in for privacy
- All user data is scoped to individual user IDs
- No sensitive data is stored in localStorage

## 🎨 Design System

The application uses a semantic color system with Tailwind CSS:
- **Tasks/Success**: Green tones
- **Reminders/Warnings**: Orange tones
- **Calendar**: Pink tones
- **Finance**: Purple tones
- **News**: Red tones
- **Translator**: Teal tones
- **Maps**: Indigo tones

## 📱 Responsive Design

Fully responsive layout that works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth (Anonymous)
- **AI**: Google Gemini API (via server actions)
- **Fonts**: Geist Sans & Geist Mono

## 📄 License

This project is provided as-is for personal use.
