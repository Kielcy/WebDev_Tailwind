# 🎨 Color Palette Reference Card

## Quick Lookup

### Primary Actions
```
Background: #0A84FF (Primary Blue)
Text:       #FFFFFF (White)
Hover:      #007AFF (Lighter Blue)
Use:        Main buttons, links, highlights
```

### Secondary Elements
```
Background: #1F1F1F (Surface Gray)
Border:     #1D1D1D (Secondary Dark)
Text:       #FFFFFF (White)
Use:        Cards, inputs, secondary buttons
```

### Accent Highlights
```
Background: #FFD60A (Yellow)
Text:       #0F0F0F (Dark - for contrast!)
Hover:      #FFE033 (Lighter Yellow)
Use:        Warnings, special CTAs, promotions
```

### Backgrounds
```
Page:       #0F0F0F (Almost Black)
Cards:      #1F1F1F (Dark Gray)
Headers:    #1D1D1D (Slightly Lighter)
```

### Text Hierarchy
```
Primary:    #FFFFFF (White)      → Headings, body
Secondary:  #CCCCCC (Light Gray) → Descriptions
Muted:      #888888 (Gray)        → Placeholders
```

---

## Component Cheat Sheet

| Component | Background | Border | Text | Hover |
|-----------|------------|--------|------|-------|
| **Primary Button** | `#0A84FF` | None | `#FFFFFF` | `#007AFF` |
| **Secondary Button** | `#1F1F1F` | `#1D1D1D` | `#FFFFFF` | `#2A2A2A` |
| **Card** | `#1F1F1F` | `#1D1D1D` | `#FFFFFF` | Border `#0A84FF` |
| **Input** | `#1F1F1F` | `#1D1D1D` | `#FFFFFF` | Border `#0A84FF` |
| **Table Header** | `#1D1D1D` | `#0A84FF` (bottom) | `#FFFFFF` | - |
| **Table Row** | `#1F1F1F` | `#1D1D1D` | `#FFFFFF` | `#2A2A2A` |

---

## Alert Colors

| Type | Border Color | Icon |
|------|--------------|------|
| Success | `#34C759` (Green) | ✓ |
| Warning | `#FFD60A` (Yellow) | ⚠ |
| Error | `#FF3B30` (Red) | ✕ |
| Info | `#0A84FF` (Blue) | ℹ |

---

## 🚦 Rules of Thumb

1. **One Primary Action** per screen → Use `#0A84FF`
2. **Elevated Elements** → Use `#1F1F1F` (Surface)
3. **Separations** → Use `#1D1D1D` borders
4. **Emphasis** → Use `#FFD60A` sparingly
5. **Always Test** → Ensure 4.5:1 contrast ratio

---

## 💻 Code Usage

```css
/* Always use CSS variables */
.btn-primary {
  background: var(--color-primary);
  color: var(--color-text-primary);
}

.btn-primary:hover {
  background: var(--color-primary-hover);
}
```

**Never hardcode colors!** Always use variables from `design-system.css`

---

*See `COLOR_GUIDE.md` for detailed usage rules*

