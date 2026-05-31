<p align="center">
  <a href="https://www.uit.edu.vn/" title="University of Information Technology" style="border: none;">
    <img src="https://i.imgur.com/WmMnSRt.png" alt="University of Information Technology (UIT)">
  </a>
</p>

<h1 align="center"><b>CS - Vibe Coding Project</b></h1>

# **ZenQuest — Pixel Wellness & Stress Relief App**

ZenQuest is a web-based wellness application that blends a dreamy pixel-art game world with Liquid Glass glassmorphism UI. Users grow a customizable pixel avatar by completing daily wellness activities — breathing exercises, mood journaling, habit tracking, and quests — all wrapped in a satisfying RPG gamification loop.

- 🌬️ **Guided breathing** with real-time animated sessions (Box, 4-7-8, Wim Hof)
- 💜 **RPG mood bar** journaling with emoji tags and a 30-day pixel heatmap
- ⚔️ **Daily quest board** with pixel reward animations and XP system
- ✅ **Habit tracker** for water, sleep, exercise, screen-free time, and gratitude
- ✨ **Evolving pixel avatar** that levels up and changes appearance as you earn XP

<p align="center">
  <img src="thumbnail.png" width="600" alt="ZenQuest thumbnail">
</p>

---

## 👥 Group information

| STT | Student ID | Full Name | Role | Github | Email |
| --- | --- | --- | --- | --- | --- |
| 1 | 23521329 | Nguyễn Văn Quyền | Developer | [quyen244](https://github.com/quyen244) | 23521329@gm.uit.edu.vn |

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Key Features](#-key-features)
3. [Interface Preview](#-interface-preview)
4. [Tech Stack](#-tech-stack)
5. [Project Structure](#-project-structure)
6. [Installation & Setup](#-installation--setup)
7. [Usage](#-usage)
8. [Gamification Loop](#-gamification-loop)
9. [Data Architecture](#-data-architecture)

---

## 🧘 Project Overview

Modern life creates constant stress, yet most wellness apps feel clinical or boring — users abandon them within days. ZenQuest solves this by embedding wellness activities inside a pixel RPG experience. Every breathing session, mood log, and completed habit earns XP and evolves your character, creating the same retention loop that makes games like Duolingo and Habitica sticky.

**Goals:**
- Make daily stress-relief activities feel rewarding, not like chores
- Provide immediate relief (breathing) and long-term reflection (mood, habits) in one place
- Work fully offline with zero sign-up friction using `localStorage`
- Establish a clean data schema that can migrate to a backend in a future version

---

## ✨ Key Features

### 🏠 Home Hub — Pixel World
The central screen renders a fully CSS pixel-art game world — animated clouds drift across a gradient sky that changes color based on the time of day (dawn, afternoon, evening, night). Pixel trees, flowers, and a sun/moon are drawn with pure CSS. Your avatar stands in the centre; five Liquid Glass cards along the bottom act as room portals.

### 🌬️ Breathing Room
Choose from three techniques:

| Technique | Pattern | Cycles | XP |
|---|---|---|---|
| Box Breathing | 4-4-4-4 | 4 | +50 |
| 4-7-8 | 4-7-8 | 4 | +60 |
| Wim Hof | 2-0-4 | 6 | +70 |

An animated circle expands/contracts with each phase. The background color transitions between cool blue (inhale), deep purple (hold), and warm peach (exhale). Your avatar breathes with you. On completion a `+XP` pop animation fires and quest progress updates automatically.

### 💜 Mood Journal
Log mood in seconds using an RPG-style HP bar (1–10 drag slider) styled like a classic game health bar. Pick emoji feeling tags (Happy, Neutral, Sad, Stressed, Anxious, Tired) and add an optional one-line note. The History tab shows a GitHub-style 30-day pixel heatmap — each cell colored by mood score from red (low) to blue (high).

### ⚔️ Quest Board
Three daily quests auto-generate at midnight reset, drawn from a pool of wellness activities. Each quest card shows its icon, description, XP reward, and a claim button. A progress bar tracks completion. A permanent Weekly Boss quest challenges players to complete all daily quests five days in a row for 250 XP. A `QUEST COMPLETE!` pixel banner animates on claim.

### ✅ Habit Tracker
Five health habits with configurable goals:

| Habit | Goal | Step |
|---|---|---|
| 💧 Water | 8 glasses/day | +1 |
| 🌙 Sleep | 8 hours/night | +1 |
| ⚡ Exercise | 30 min/day | +5 |
| 🌿 Screen-Free | 60 min/day | +10 |
| ✨ Gratitude | 3 things/day | +1 |

Each card has a pixel progress bar and +/− buttons. Completing all five awards a +30 XP bonus and auto-completes linked quests. A row of seven pixel squares shows the weekly streak for each habit.

### 👤 Profile & Avatar Evolution
Your avatar is a 16×16 SVG pixel sprite that visually upgrades at three evolution stages:

| Stage | Levels | Visual |
|---|---|---|
| 🌱 Beginner | 1–4 | Blue outfit |
| ⭐ Evolved | 5–9 | Purple aura + upgraded outfit |
| 👑 Legend | 10+ | Gold crown + glow effect |

The Profile page also shows total XP, session count, mood log count, a 30-day streak calendar, and six achievement badges.

---

## 🖼️ Interface Preview

### Home Hub
```
┌──────────────────────────────────────────┐
│ 🔥3d  [████████░░] LV2  23/500 XP   Hero │  ← Glass top bar
├──────────────────────────────────────────┤
│  ☁️        ☀️             ☁️             │
│                                          │  ← Animated sky
│  🌲  🌲         [Good Morning, Hero!]    │     gradient shifts
│                                          │     dawn → day →
│           ┌──────────┐                  │     evening → night
│           │  [Avatar] │                  │
│           │  ★ LV 2   │                  │  ← Pixel avatar
│           └──────────┘                  │     (idle animation)
│  🌸                          🌸  🌸     │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  ← Pixel grass
│                                          │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──┐│  ← Glass room cards
│ │ 🌬️  │ │  💜  │ │  ⚔️  │ │  ✅  │ │✨││     (scrollable)
│ │BREATHE│ │ MOOD │ │QUESTS│ │HABITS│ │  ││
│ └──────┘ └──────┘ └──────┘ └──────┘ └──┘│
├──────────────────────────────────────────┤
│ 🏠   🌬️   💜   ⚔️   ✅   👤           │  ← Pixel bottom nav
└──────────────────────────────────────────┘
```

### Breathing Room
```
┌──────────────────────────────────────────┐
│ ← BACK           BREATHING ROOM          │
├──────────────────────────────────────────┤
│  ┌──────────────┐ ┌──────────────┐       │
│  │ Box Breathing│ │    4-7-8     │       │  ← Technique
│  │   4-4-4-4    │ │    4-7-8     │       │     selector
│  │   +50 XP     │ │   +60 XP    │       │
│  └──────────────┘ └──────────────┘       │
│         ┌─────────────────┐              │
│         │   ╔═════════╗   │              │  ← Animated circle
│         │   ║  INHALE  ║  │              │     expands on inhale
│         │   ║    4     ║  │              │     contracts on exhale
│         │   ╚═════════╝   │              │     color shifts with
│         └─────────────────┘              │     each phase
│         ■ □ □ □   (cycle counter)        │
│              [Avatar breathing]          │
│         ┌─────────┐ ┌──────┐            │
│         │  START  │ │ BACK │            │
│         └─────────┘ └──────┘            │
└──────────────────────────────────────────┘
```

### Mood Journal
```
┌──────────────────────────────────────────┐
│ ← BACK            MOOD JOURNAL           │
│              [LOG]  [HISTORY]            │
├──────────────────────────────────────────┤
│ ┌────────────────────────────────────┐   │
│ │ MOOD HP                    GOOD    │   │  ← RPG HP bar
│ │ [████████████████████░░░░░░░░░░]  │   │     drag to set score
│ │ ←──────────────────────── 7/10 ── │   │
│ └────────────────────────────────────┘   │
│ ┌────────────────────────────────────┐   │
│ │ HOW ARE YOU FEELING?               │   │  ← Emoji tag picker
│ │  [😊 Happy] [😐 Neutral] [😔 Sad] │   │
│ │  [😤Stress] [😰Anxious] [😴 Tired]│   │
│ └────────────────────────────────────┘   │
│ ┌────────────────────────────────────┐   │
│ │ NOTE: [How was your day?_________] │   │
│ └────────────────────────────────────┘   │
│        [ LOG MOOD · +20 XP ]             │
├──────────────────────────────────────────┤
│  HISTORY — 30-day pixel heatmap:         │
│  □□□□□□□ □□□■■□□ □■■■□□□ ■■■■■■■      │  ← Mood calendar
│  (gray=no entry · light→dark = mood 1→10)│
└──────────────────────────────────────────┘
```

### Quest Board
```
┌──────────────────────────────────────────┐
│ ← BACK             QUEST BOARD           │
├──────────────────────────────────────────┤
│ ┌────────────────────────────────────┐   │
│ │ DAILY PROGRESS        30/100 XP    │   │
│ │ [██████░░░░░░░░░░░░░░░░░░░░░░░░]  │   │  ← Progress bar
│ │                       1/3 COMPLETE │   │
│ └────────────────────────────────────┘   │
│ ⚔️ DAILY QUESTS ──────────────────────── │
│ ┌────────────────────────────────────┐   │
│ │ 🌬️  Take a Breath        +50 XP   │   │  ← Active quest
│ │     Complete one breathing session  │   │
│ │                          [CLAIM]   │   │
│ └────────────────────────────────────┘   │
│ ┌────────────────────────────────────┐   │
│ │ 💜  Check In        ✓ DONE +20 XP │   │  ← Completed quest
│ │     Log your mood today             │   │
│ └────────────────────────────────────┘   │
│ 👑 WEEKLY BOSS ───────────────────────── │
│ ┌────────────────────────────────────┐   │
│ │ 🐉  Wellness Warrior    +250 XP    │   │
│ │     Complete all daily quests 5x    │   │
│ └────────────────────────────────────┘   │
└──────────────────────────────────────────┘
```

### Habit Tracker
```
┌──────────────────────────────────────────┐
│ ← BACK            HABIT TRACKER          │
│ TODAY  [■][■][□][□][□]         2/5       │  ← Quick summary
├──────────────────────────────────────────┤
│ ┌────────────────────────────────────┐   │
│ │ 💧 Water         Goal: 8 glasses   │   │
│ │ [████████████░░░░░░░░░░░░░░░░░░]  │   │  ← Pixel progress bar
│ │ 5/8 glasses               [−] [+] │   │
│ │ Mo Tu We Th Fr Sa Su              │   │
│ │ [■][■][□][□][□][□][□]  ← streak  │   │
│ └────────────────────────────────────┘   │
│ ┌────────────────────────────────────┐   │
│ │ 🌙 Sleep          Goal: 8 hours    │   │
│ │ [████████████████████░░░░░░░░░░]  │   │
│ │ 7/8 hours                 [−] [+] │   │
│ └────────────────────────────────────┘   │
│ ┌────────────────────────────────────┐   │
│ │ ⚡ Exercise       Goal: 30 min     │   │
│ │ [░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░]  │   │
│ │ 0/30 min                  [−] [+] │   │
│ └────────────────────────────────────┘   │
│      🌟 ALL HABITS DONE! +30 XP         │
└──────────────────────────────────────────┘
```

### Profile & Avatar
```
┌──────────────────────────────────────────┐
│ ← BACK               PROFILE             │
├──────────────────────────────────────────┤
│ ┌────────────────────────────────────┐   │
│ │         ┌──────────┐              │   │
│ │         │  [Avatar]│  ⭐ EVOLVED  │   │  ← Pixel avatar
│ │         │  96×96px │              │   │     + evolution badge
│ │         └──────────┘              │   │
│ │           Hero  ✏️                │   │  ← Editable name
│ │  LV 6 [██████████████░░░░] 450XP │   │  ← XP bar
│ │                 50 XP to next lvl │   │
│ └────────────────────────────────────┘   │
│ ┌──────┐  ┌──────────┐  ┌───────────┐   │
│ │ 🔥3d │  │ 5 SESH   │  │  8 LOGS   │   │  ← Stat boxes
│ │STREAK│  │ SESSIONS │  │   MOOD    │   │
│ └──────┘  └──────────┘  └───────────┘   │
│ ┌────────────────────────────────────┐   │
│ │ ACTIVITY — LAST 30 DAYS            │   │
│ │ □□□□□□□□□□□□□□□□□□□□□■■■■■■■■■■ │   │  ← Streak calendar
│ │                        (gold=active)│   │
│ └────────────────────────────────────┘   │
│ ACHIEVEMENTS ────────────────────────── │
│  [🌬️][🔥][💜][⚡][⭐][👑]             │  ← Badge grid
│  (unlocked = glow · locked = grayscale)  │
│ EVOLUTION PATH ─────────────────────── │
│  [🌱 Lv1-4] ──► [⭐ Lv5-9] ──► [👑 Lv10+] │
└──────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS v3 |
| Routing | React Router v6 |
| Font | Press Start 2P (Google Fonts) |
| State | React Context API |
| Persistence | `localStorage` (backend-ready JSON schema) |
| Animations | CSS keyframes + Tailwind custom utilities |
| Avatar | Inline SVG (pure CSS pixel art, no image files) |

**Design system highlights:**
- **Liquid Glass cards** — `backdrop-filter: blur(12px)` with `rgba(255,255,255,0.12)` background and subtle inner glow border
- **Pixel rendering** — `image-rendering: pixelated` throughout; zero border-radius on all UI elements
- **Press Start 2P** — pixel typography applied globally to all headings, labels, and buttons
- **Custom Tailwind animations** — `float`, `breatheIn/Out`, `xpPop`, `cloudDrift`, `questComplete`, `idle`

---

## 📁 Project Structure

```
healing-app/
├── public/
│   └── favicon.svg              # Pixel favicon (SVG)
├── src/
│   ├── components/
│   │   ├── GlassCard.jsx        # Reusable liquid glass panel
│   │   ├── Layout.jsx           # Top XP bar + bottom pixel nav
│   │   ├── PixelAvatar.jsx      # 16×16 SVG avatar, 3 evolution stages
│   │   ├── XPBar.jsx            # Level badge + XP progress bar
│   │   └── XPReward.jsx         # Floating "+XP" pop animation
│   ├── context/
│   │   └── AppContext.jsx       # Global state, awardXP(), streak check on mount
│   ├── lib/
│   │   └── storage.js           # All localStorage helpers + quest generator
│   ├── pages/
│   │   ├── Home.jsx             # Pixel world hub + room cards
│   │   ├── Breathe.jsx          # Technique selector + animated breathing session
│   │   ├── Mood.jsx             # RPG mood bar + emoji tags + heatmap
│   │   ├── Quests.jsx           # Daily quest board + weekly boss
│   │   ├── Habits.jsx           # 5 habit cards with pixel progress bars
│   │   └── Profile.jsx          # Avatar, XP, stats, achievements, evolution path
│   ├── App.jsx                  # Router + AppProvider root + XPReward overlay
│   ├── index.css                # Tailwind directives + .glass-card, .pixel-btn etc.
│   └── main.jsx                 # React DOM entry point
├── index.html                   # HTML shell + Google Fonts link
├── vite.config.js               # Vite + React plugin config
├── tailwind.config.js           # Custom colors, keyframes, animations
├── postcss.config.js
├── package.json
├── .gitignore
└── SPECIFICATION.md             # Full design specification
```

---

## ⚙️ Installation & Setup

**Prerequisites:** Node.js ≥ 18, npm ≥ 9

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd healing-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
# → http://localhost:5173
```

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

No environment variables, no backend, no database setup required — the app runs entirely in the browser.

---

## 🚀 Usage

| Screen | Route | Action |
|---|---|---|
| Home | `/` | See your avatar + world; tap a room card to enter |
| Breathe | `/breathe` | Pick a technique → START → breathe with the animated circle |
| Mood | `/mood` | Drag the HP bar → pick emoji tags → LOG MOOD |
| Quests | `/quests` | View daily missions → press CLAIM when completed |
| Habits | `/habits` | Tap + to increment each habit; complete all 5 for a bonus |
| Profile | `/profile` | View stats, tap name to edit, track achievement progress |

All progress persists automatically in `localStorage` — no save button needed.

---

## 🎮 Gamification Loop

```
Open App
 └─ Daily streak check → active day tracked
     └─ Quest Board → 3 quests auto-refresh at midnight
         ├─ Complete Breathing Session → +50–70 XP + quest tick
         ├─ Log Mood → +20 XP + quest tick
         └─ Complete all 5 Habits → +30 XP bonus
             └─ All quests done → QUEST COMPLETE! animation
                 └─ Level threshold crossed → Avatar evolves visually
```

**XP economy:**

| Action | XP Reward |
|---|---|
| Box Breathing session | +50 |
| 4-7-8 Breathing session | +60 |
| Wim Hof session | +70 |
| Mood log | +20 |
| All habits complete | +30 |
| Quest claim | +20 to +70 |
| Weekly Boss | +250 |
| Level up | every 500 XP |

---

## 💾 Data Architecture

Single `localStorage` key `zenquest_data` stores the complete app state:

```json
{
  "profile": {
    "name": "Hero",
    "totalXP": 0,
    "level": 1,
    "streak": 0,
    "lastActive": "2024-01-15",
    "avatarStyle": "default",
    "achievements": []
  },
  "breathingSessions": [
    { "date": "ISO string", "technique": "box", "xpEarned": 50 }
  ],
  "moodLogs": [
    { "date": "ISO string", "score": 7, "tags": ["happy"], "note": "..." }
  ],
  "habits": {
    "2024-01-15": {
      "water": 6, "sleep": 7, "exercise": 20, "screenFree": 45, "gratitude": 2
    }
  },
  "quests": {
    "daily": [{ "id": "q1", "completed": false, "xp": 50 }],
    "lastReset": "2024-01-15"
  }
}
```

The flat, date-keyed structure is designed for easy migration to a REST API or Supabase in a future version.

---

## 🗺️ Roadmap

| Version | Scope |
|---|---|
| **v1.0** ✅ | All 5 rooms, localStorage, full gamification loop |
| v2.0 | Pixel sound effects, ambient music, avatar sprite sheet animations |
| v3.0 | Supabase backend, user accounts, cross-device sync |
| v4.0 | Mobile PWA, push notifications for daily reminders |
