# 🎬 MovieDB Layout Diagram

## Complete Application Layout

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  HEADER (Black with Yellow Border)                                  │   │
│  │  ┌──────────┐                                    ┌──────────────┐   │   │
│  │  │ MovieDB  │                                    │ 🔍 Search... │   │   │
│  │  │  Logo    │                                    └──────────────┘   │   │
│  │  └──────────┘                                                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌──────────────────────────────────────┐  ┌──────────────────────────┐   │
│  │  MAIN CONTENT AREA                   │  │  SIDEBAR (Sticky)        │   │
│  │                                       │  │                          │   │
│  │  ┌────────────────────────────────┐  │  │  ┌────────────────────┐ │   │
│  │  │ 🎯 FILTER SUMMARY (Yellow)     │  │  │  │ 📊 SORT OPTIONS    │ │   │
│  │  │ ┌──────────────────────────┐   │  │  │  │   (Green Glow)     │ │   │
│  │  │ │ Results: 150 movies      │   │  │  │  │                    │ │   │
│  │  │ │ Sort: Rating (↓)         │   │  │  │  │ Sort by:           │ │   │
│  │  │ │ Genres: Action, Drama    │   │  │  │  │ [Rating      ▼]   │ │   │
│  │  │ └──────────────────────────┘   │  │  │  │                    │ │   │
│  │  └────────────────────────────────┘  │  │  │ Order:             │ │   │
│  │                                       │  │  │ [Descending  ▼]   │ │   │
│  │  ┌────────────────────────────────┐  │  │  └────────────────────┘ │   │
│  │  │ MOVIE GRID                     │  │  │                          │   │
│  │  │                                │  │  │  ┌────────────────────┐ │   │
│  │  │  ┌────┐ ┌────┐ ┌────┐ ┌────┐  │  │  │  │ 🎭 FILTER BY GENRE │ │   │
│  │  │  │ 🎬 │ │ 🎬 │ │ 🎬 │ │ 🎬 │  │  │  │  │   (Blue Glow)      │ │   │
│  │  │  │⭐9.3│ │⭐8.8│ │⭐9.0│ │⭐8.5│  │  │  │  │                    │ │   │
│  │  │  │2024│ │2023│ │2024│ │2023│  │  │  │  │ ┌────────────────┐ │ │   │
│  │  │  └────┘ └────┘ └────┘ └────┘  │  │  │  │ │ Active: 2      │ │ │   │
│  │  │                                │  │  │  │ └────────────────┘ │ │   │
│  │  │  ┌────┐ ┌────┐ ┌────┐ ┌────┐  │  │  │  │                    │ │   │
│  │  │  │ 🎬 │ │ 🎬 │ │ 🎬 │ │ 🎬 │  │  │  │  │ ☑ Action           │ │   │
│  │  │  │⭐8.2│ │⭐7.9│ │⭐8.7│ │⭐9.1│  │  │  │  │ ☑ Drama            │ │   │
│  │  │  │2022│ │2024│ │2023│ │2022│  │  │  │  │ ☐ Comedy           │ │   │
│  │  │  └────┘ └────┘ └────┘ └────┘  │  │  │  │ ☐ Thriller         │ │   │
│  │  │                                │  │  │  │ ☐ Sci-Fi           │ │   │
│  │  │  ┌────┐ ┌────┐ ┌────┐ ┌────┐  │  │  │  │ ☐ Horror           │ │   │
│  │  │  │ 🎬 │ │ 🎬 │ │ 🎬 │ │ 🎬 │  │  │  │  │ ☐ Romance          │ │   │
│  │  │  │⭐8.4│ │⭐7.6│ │⭐8.9│ │⭐8.1│  │  │  │  │ ☐ Animation        │ │   │
│  │  │  │2021│ │2023│ │2024│ │2022│  │  │  │  └────────────────────┘ │   │
│  │  │  └────┘ └────┘ └────┘ └────┘  │  │  │                          │   │
│  │  └────────────────────────────────┘  │  └──────────────────────────┘   │
│  │                                       │                                 │
│  │  ┌────────────────────────────────┐  │                                 │
│  │  │ 🎬 PAGINATION CONTROLS         │  │                                 │
│  │  │      (Yellow Glow - Pulsing)   │  │                                 │
│  │  │                                │  │                                 │
│  │  │  ┌──────────┐  Page 1 of 5    │  │                                 │
│  │  │  │ ◀ PREV  │                  │  │                                 │
│  │  │  └──────────┘  ┌──────────┐   │  │                                 │
│  │  │                │ NEXT ▶  │   │  │                                 │
│  │  │                └──────────┘   │  │                                 │
│  │  └────────────────────────────────┘  │                                 │
│  └──────────────────────────────────────┘                                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Color Legend

```
🟡 Yellow (#F5C518) - Pagination & Primary Actions
🔵 Blue (#5799EF)   - Genre Filtering
🟢 Green (#5CB85C)  - Sort Options
⚫ Black (#121212)  - Background
⭐ Yellow Badge     - Movie Ratings
```

## Component Hierarchy

```
App
├── Header
│   ├── Logo (MovieDB)
│   └── Search Bar
│
└── Body
    ├── Main Content (Left - 75%)
    │   ├── Filter Summary (Yellow border)
    │   ├── Movie Grid (Cards with images)
    │   └── Pagination (Yellow glow - HIGHLIGHTED)
    │
    └── Sidebar (Right - 25%, Sticky)
        ├── Sort Options (Green glow - HIGHLIGHTED)
        └── Genre Filter (Blue glow - HIGHLIGHTED)
```

## Interaction Flow

```
1. USER ENTERS SITE
   ↓
2. SEES MOVIE GRID (with images)
   ↓
3. NOTICES HIGHLIGHTED COMPONENTS:
   • Yellow Pagination (bottom)
   • Green Sort (right top)
   • Blue Genre Filter (right bottom)
   ↓
4. INTERACTS WITH FILTERS
   ↓
5. FILTER SUMMARY UPDATES (top)
   ↓
6. MOVIE GRID REFRESHES
   ↓
7. PAGINATION UPDATES
```

## Responsive Breakpoints

```
Desktop (> 1200px)
├── Full layout as shown
├── Sidebar sticky
└── 4 columns grid

Tablet (768px - 1200px)
├── Sidebar below content
├── 3 columns grid
└── Reduced padding

Mobile (< 768px)
├── Single column
├── Stacked layout
└── Full-width cards
```

## Animation Timing

```
Pulse Animations:
├── Duration: 2s
├── Timing: ease-in-out
├── Iteration: infinite
└── Glow: 20px → 30px → 20px

Hover Effects:
├── Duration: 0.3s
├── Timing: ease
└── Transform: translateY(-5px)

Transitions:
├── All properties: 0.3s
└── Timing: ease
```

## Z-Index Layers

```
Layer 5: Modals (if added)
Layer 4: Sticky Sidebar
Layer 3: Component Labels (::before)
Layer 2: Cards on Hover
Layer 1: Base Components
Layer 0: Background
```
