# ZenQuest — Healing App Specification

## Overview

ZenQuest is a web-based wellness and stress relief application that combines a dreamy pixel art game world with modern Liquid Glass glassmorphism UI. Users manage a customizable pixel avatar that grows and evolves as they complete daily wellness activities — breathing exercises, mood journaling, habit tracking, and quests.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 (Vite) |
| Styling | Tailwind CSS v3 |
| Routing | React Router v6 |
| Font | Press Start 2P (Google Fonts) |
| Data | localStorage (backend-ready JSON schema) |
| Animations | CSS keyframes + Tailwind transitions |

---

## Visual Design System

### Aesthetic
- **Background**: Pixel art game world (green fields, flowers, soft pixel trees, animated sky gradient)
- **UI Cards**: Liquid Glass glassmorphism — frosted translucent panels with soft borders and blur
- **Typography**: Press Start 2P for headings/labels; system sans-serif for body text
- **Color Palette**:
  - Sky gradient: `#a8edea` → `#fed6e3` (teal to peach)
  - Night mode: `#1a1a2e` → `#16213e` → `#0f3460`
  - Glass card: `rgba(255,255,255,0.15)` with `backdrop-filter: blur(12px)`
  - XP bar: `#7c3aed` → `#a78bfa` (purple gradient)
  - Accent green: `#4ade80`
  - Accent coral: `#fb7185`
  - Accent gold: `#fbbf24`

### Pixel Art Style
- CSS pixel borders (2–4px solid, no border-radius OR `border-radius: 0`)
- `image-rendering: pixelated` for all pixel assets
- 8px grid system for spacing within pixel UI elements
- Pixel avatar: 64×64px sprite, displayed at 128×128px

---

## App Structure — Hub & Spoke

### Home Hub (/)
The central screen. A pixel art world scene fills the background (grass, flowers, trees, animated clouds). Five glass cards float over the scene, each representing a room. The player's avatar stands in the center of the world.

**Elements:**
- Animated pixel sky (gradient shifts day/night based on time)
- Player avatar (center, idle animation)
- XP bar + Level badge (top bar, glassmorphism)
- Daily greeting + streak counter (top bar)
- 5 room entry cards (glassmorphism, pixel border):
  - Breathing Room
  - Mood Journal
  - Quest Board
  - Habit Tracker
  - Profile

---

## Room Specifications

### Room 1 — Breathing Room (/breathe)

**Purpose**: Immediate stress relief via guided breathing techniques.

**Features:**
- Technique selector: Box Breathing (4-4-4-4), 4-7-8, Wim Hof (inhale-hold-exhale)
- Animated breathing guide: expanding/contracting circle with phase label (Inhale / Hold / Exhale)
- Background gradient shifts with phase:
  - Inhale: cool blue (`#60a5fa`)
  - Hold: deep purple (`#7c3aed`)
  - Exhale: warm peach (`#fb923c`)
- Session timer (default: 4 cycles)
- On session complete: +50 XP animation, quest progress update
- Avatar shown in corner doing breathing animation

**Data saved:**
```json
{ "breathingSessions": [{ "date": "ISO string", "technique": "box", "xpEarned": 50 }] }
```

---

### Room 2 — Mood Journal (/mood)

**Purpose**: Quick mood logging with pattern visualization.

**Features:**
- RPG-style mood bar (drag slider 1–10, styled as pixel HP bar)
- Emoji tag selector: 😊 Happy | 😐 Neutral | 😔 Sad | 😤 Stressed | 😰 Anxious | 😴 Tired
- Optional one-line note (max 100 chars)
- Submit → +20 XP + pixel sparkle animation
- History view: pixel-styled calendar heatmap (GitHub contribution graph aesthetic)
  - Color scale: gray (no entry) → light purple → deep purple (high mood)

**Data saved:**
```json
{ "moodLogs": [{ "date": "ISO string", "score": 7, "tags": ["happy"], "note": "..." }] }
```

---

### Room 3 — Quest Board (/quests)

**Purpose**: Gamification engine — daily wellness missions.

**Features:**
- 3 daily quests, auto-generated each day at midnight reset
- Quest types:
  - "Complete a breathing session" → triggers on Breathing Room completion
  - "Log your mood today" → triggers on Mood Journal submission
  - "Drink 8 glasses of water" → triggers on Habit Tracker completion
  - "Maintain your streak" → triggers on daily login
  - "Complete 3 habits today" → triggers on Habit Tracker
- Each quest shows: pixel quest icon, title, description, XP reward, progress bar
- On completion: pixel "QUEST COMPLETE!" banner animation, XP added
- Weekly boss quest (harder challenge, larger XP reward)

**Data saved:**
```json
{ "quests": { "daily": [...], "weekly": {...}, "lastReset": "ISO string" } }
```

---

### Room 4 — Habit Tracker (/habits)

**Purpose**: Long-term health habit formation.

**Habits tracked:**
| Habit | Goal | Unit |
|---|---|---|
| Water | 8 | glasses/day |
| Sleep | 8 | hours/night |
| Exercise | 30 | minutes/day |
| Screen-free time | 60 | minutes/day |
| Gratitude | 3 | things/day |

**Features:**
- Each habit shown as a pixel-styled card with progress ring/bar
- Tap/click to increment (water: +1 glass, etc.)
- All habits complete → +30 XP bonus + quest progress
- Weekly streak calendar for each habit (7 small pixel squares)
- Color: incomplete = gray pixel square, complete = gold pixel square

**Data saved:**
```json
{ "habits": { "2024-01-15": { "water": 6, "sleep": 7, "exercise": 20, "screenFree": 45, "gratitude": 2 } } }
```

---

### Room 5 — Profile (/profile)

**Purpose**: Avatar customization + progress overview.

**Features:**
- Avatar display (64×64 pixel sprite, scaled up with CSS)
- Avatar name (editable)
- Level badge (calculated from total XP: level = floor(XP / 500) + 1)
- XP progress bar to next level
- Total stats: sessions completed, days logged, longest streak, total XP
- Streak calendar: last 30 days (pixel squares, gold = active, gray = missed)
- Avatar evolution milestones:
  - Level 1–4: Basic outfit
  - Level 5–9: Upgraded outfit + accessory
  - Level 10+: Special glow effect + crown
- Achievement badges (pixel icons): "First Breath", "7-Day Streak", "Mood Master", etc.

**Data saved:**
```json
{
  "profile": {
    "name": "Hero",
    "totalXP": 0,
    "level": 1,
    "streak": 0,
    "lastActive": "ISO string",
    "avatarStyle": "default",
    "achievements": []
  }
}
```

---

## Data Architecture (localStorage)

All data stored under a single key `zenquest_data`:

```json
{
  "profile": { ... },
  "breathingSessions": [ ... ],
  "moodLogs": [ ... ],
  "habits": { "YYYY-MM-DD": { ... } },
  "quests": { "daily": [ ... ], "weekly": { ... }, "lastReset": "..." },
  "achievements": [ ... ]
}
```

Schema is flat and date-keyed for easy future migration to a REST API or Supabase.

---

## Gamification Loop

```
Open App
  └─ Streak check → +10 XP if daily login
      └─ View Quest Board → see today's missions
          └─ Complete Breathing Session → +50 XP + quest progress
          └─ Log Mood → +20 XP + quest progress
          └─ Complete Habits → +30 XP + quest progress
              └─ Quest Complete → +quest XP + QUEST COMPLETE animation
                  └─ Level up → avatar evolves + LEVEL UP animation
```

---

## Component Tree

```
App
├── Layout (nav bar + XP strip)
├── pages/
│   ├── Home (pixel world + room cards)
│   ├── Breathe (technique selector + animated circle + avatar)
│   ├── Mood (slider + tags + heatmap)
│   ├── Quests (quest cards + animations)
│   ├── Habits (habit cards + progress rings)
│   └── Profile (avatar + stats + achievements)
├── components/
│   ├── GlassCard (reusable glassmorphism panel)
│   ├── PixelAvatar (sprite + idle animation)
│   ├── XPBar (level + progress bar)
│   ├── StreakBadge
│   ├── QuestCard
│   ├── HabitCard
│   ├── MoodSlider (RPG HP bar style)
│   ├── MoodHeatmap (calendar grid)
│   ├── BreathingCircle (animated SVG/CSS)
│   └── XPReward (floating +XP animation)
└── lib/
    ├── storage.js (localStorage read/write helpers)
    ├── xp.js (XP/level calculations)
    ├── quests.js (quest generation + completion logic)
    └── dates.js (streak calculation, date utilities)
```

---

## Milestones

| Phase | Scope |
|---|---|
| v1.0 | All 5 rooms functional, localStorage data, full gamification loop |
| v2.0 | Sound effects, pixel music, avatar sprite sheet animations |
| v3.0 | Supabase backend, user accounts, cross-device sync |
| v4.0 | Mobile PWA, push notifications for daily reminders |
