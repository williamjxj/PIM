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

### Required
- `GEMINI_API_KEY` - Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
  - **Important**: Do NOT use `NEXT_PUBLIC_` prefix to keep the API key secure on the server

### Optional (for Firebase features)
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

## 🔒 Security

- All Gemini API calls are made through server actions to keep the API key secure
- Firebase authentication uses anonymous sign-in for privacy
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
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth (Anonymous)
- **AI**: Google Gemini API (via server actions)
- **Fonts**: Geist Sans & Geist Mono

## 📄 License

This project is provided as-is for personal use.
