# Automotive Store - Color Palette Quick Reference

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary** | `#0A84FF` | Main actions, links, highlights |
| **Secondary** | `#1D1D1D` | Borders, secondary elements |
| **Accent** | `#FFD60A` | Warnings, CTAs, highlights |
| **Background** | `#0F0F0F` | Page background |
| **Surface** | `#1F1F1F` | Cards, modals, inputs |
| **Text** | `#FFFFFF` | Primary text |

---

## 🚗 Quick Usage Rules

### Buttons
- **Primary**: `#0A84FF` background, white text → Main actions (Save, Submit)
- **Secondary**: `#1F1F1F` background, white text → Cancel, secondary actions
- **Accent**: `#FFD60A` background, `#0F0F0F` text → Special actions, promotions
- **Hover**: Slightly lighter/darker (10-15% brightness change)

### Headers & Navigation
- **Background**: `#1D1D1D`
- **Text**: `#FFFFFF`
- **Active Link**: `#0A84FF`
- **Border**: `#1F1F1F` (subtle separation)

### Cards & Surfaces
- **Background**: `#1F1F1F`
- **Border**: `#1D1D1D`
- **Hover**: Border changes to `#0A84FF`, slight elevation
- **Shadow**: Subtle dark shadow for depth

### Forms & Inputs
- **Background**: `#1F1F1F`
- **Border**: `#1D1D1D`
- **Focus**: Border `#0A84FF` with glow effect
- **Text**: `#FFFFFF`
- **Placeholder**: `#888888` (medium gray)

### Alerts
- **Success**: Green border-left (`#34C759`)
- **Warning**: `#FFD60A` border-left
- **Error**: Red border-left (`#FF3B30`)
- **Info**: `#0A84FF` border-left
- **Background**: `#1F1F1F` for all

### Tables
- **Header**: `#1D1D1D` background
- **Rows**: `#1F1F1F` background
- **Hover**: `#2A2A2A` (slightly lighter)
- **Border**: `#1D1D1D`

---

## 📖 Text Readability

| Text Type | Color | Use For |
|-----------|-------|---------|
| **Primary** | `#FFFFFF` | Headings, body text, labels |
| **Secondary** | `#CCCCCC` | Descriptions, metadata |
| **Muted** | `#888888` | Placeholders, hints, disabled |
| **On Primary** | `#FFFFFF` | Text on `#0A84FF` buttons |
| **On Accent** | `#0F0F0F` | Text on `#FFD60A` buttons |

**Rule**: Always ensure 4.5:1 contrast ratio (WCAG AA)

---

## ⚡ Hover & Active States

### Interactive Elements
- **Hover**: Increase brightness 10-15% OR add `#0A84FF` border
- **Active**: Decrease brightness 10-15% OR add inset shadow
- **Transition**: `0.2s ease-in-out` for smooth feel

### Examples
```css
/* Button Hover */
.btn-primary:hover {
  background: #007AFF; /* 10% lighter */
  transform: translateY(-1px);
}

/* Card Hover */
.card:hover {
  border-color: #0A84FF;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}
```

---

## 🎯 Consistency Tips

### ✅ DO
- Use Primary (`#0A84FF`) for ONE main action per screen
- Use Surface (`#1F1F1F`) for all elevated elements
- Keep backgrounds slightly different to show hierarchy
- Add subtle borders (`#1D1D1D`) to separate elements

### ❌ DON'T
- Mix light and dark themes
- Use pure black (`#000000`) - use `#0F0F0F` instead
- Overuse Accent color (`#FFD60A`) - save for emphasis
- Use low contrast text (always test readability)

### 🚀 Adding New Features

1. **Check existing patterns** - Reuse button/card styles
2. **Follow hierarchy** - Background → Surface → Primary
3. **Test contrast** - Use online contrast checker
4. **Stay consistent** - Use CSS variables from design-system.css
5. **Document exceptions** - If you need a new color, document why

---

## 💻 CSS Variables (Use These!)

All colors are available as CSS variables in `design-system.css`:

```css
--color-primary: #0A84FF;
--color-secondary: #1D1D1D;
--color-accent: #FFD60A;
--color-background: #0F0F0F;
--color-surface: #1F1F1F;
--color-text-primary: #FFFFFF;
```

**Always use variables** - makes updates easy!

---

## 🏎️ Automotive Theme Notes

- **Primary Blue** (`#0A84FF`): Technology, innovation, trust
- **Dark Theme**: Premium, high-end, modern feel
- **Accent Yellow** (`#FFD60A`): Speed, performance, energy
- **Clean Contrast**: Professional, automotive industry standard

---

*Quick reference - see `DESIGN_SYSTEM.md` for full details*

