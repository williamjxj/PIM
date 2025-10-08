# Guides and implementation steps

## Personal Information Management (PIM) — Feature Overview

### Objective
The goal is to develop a **Personal Information Management (PIM)** module that centralizes small yet practical tools to simplify daily life and improve convenience.

---

### Core Features

#### 1. Address Converter & Locator
- Converts and locates addresses accurately.  
- **Default address:** `9727 152B Street, Surrey, BC, Canada V3R 0G5`.

#### 2. Bilingual Translator
- Supports **English ↔ Chinese** translation only.  
- Optimized for quick, in-context translation tasks.

#### 3. Local Weather Display & Forecast
- Provides **real-time local weather** conditions and **7-day forecast**.

#### 4. Local News Feed
- Displays **regional and trending news** updates.

#### 5. Clock (PST)
- Shows **real-time Pacific Standard Time (PST)** clock.

#### 6. Calendar
- Integrates **daily, weekly, and monthly** views.  
- Supports **event scheduling and reminders**.

#### 7. Cryptocurrency Tracker
- Real-time price tracking and performance data for:  
  - **Bitcoin (BTC)**  
  - **Ethereum (ETH)**

#### 8. Currency Exchange Rates
- Displays current exchange rates for:  
  - **USD → CAD**  
  - **CAD → RMB**

#### 9. Reminders & Notes
- Allows users to **create quick notes** or **schedule reminders**.

#### 10. Media Integration
- Embeds **YouTube Shorts** or **TikTok** videos within a dedicated tab.  
- Provides quick access to **short-form media content**.

#### 11. Additional Utility Features
- Option to include other **popular and generic tools** to enhance productivity, such as:  
  - Calculator  
  - To-Do List  
  - News Highlights  

## Outcome
This PIM suite will function as an **integrated personal dashboard**, offering essential daily utilities in one place to make everyday life more **organized, efficient, and enjoyable**.

The following is the implementation steps:

`gemini canvas` for static MVP -> `v0.dev` for UI/UX -> `cursor` for dynamic -> `supabase` + `vercel`

canas生成的已经很好了，用的是firebase，google的工具等。我用v0.dev提取前端并且优化ui，然后用cursor实现后端。

## (1) gemini canvas

```text (prompt)
Abstracting the UI styles into a design system JSON based on canvas implementation
```

## (2) v0.dev

- boilerplate React/Tailwind/Shadcn components
- Tailwind CSS -> Shadcn/UI (on top of Tailwind and Radix UI primitives)

## (3) cursor

## (4) supabase

## (5) vercel

