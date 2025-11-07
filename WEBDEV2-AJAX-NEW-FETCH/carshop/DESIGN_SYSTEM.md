# Automotive Store Design System

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary** | `#0A84FF` | Main actions, links, highlights |
| **Secondary** | `#1D1D1D` | Secondary elements, borders |
| **Accent** | `#FFD60A` | Warnings, important notices, CTAs |
| **Background** | `#0F0F0F` | Page background |
| **Surface / Cards** | `#1F1F1F` | Cards, modals, elevated surfaces |
| **Text** | `#FFFFFF` | Primary text content |

---

## Usage Rules

### Buttons

**Primary Button**
- Background: `#0A84FF`
- Text: `#FFFFFF`
- Border: None
- Hover: `#007AFF` (slightly darker blue)
- Active: `#0051D5` (darker blue)
- Use for: Main actions (Save, Submit, Add Car)

**Secondary Button**
- Background: `#1F1F1F`
- Text: `#FFFFFF`
- Border: `1px solid #1D1D1D`
- Hover: `#2A2A2A`
- Active: `#1D1D1D`
- Use for: Cancel, secondary actions

**Accent Button**
- Background: `#FFD60A`
- Text: `#0F0F0F` (dark text for contrast)
- Border: None
- Hover: `#FFE033`
- Active: `#E6C100`
- Use for: Critical actions, warnings, special promotions

**Danger Button**
- Background: `#FF3B30` (red variant)
- Text: `#FFFFFF`
- Hover: `#FF2D20`
- Use for: Delete, remove actions

### Headers & Navigation

**Page Header**
- Background: `#1D1D1D`
- Text: `#FFFFFF`
- Border-bottom: `1px solid #1F1F1F`

**Navigation Bar**
- Background: `#1D1D1D`
- Active link: `#0A84FF`
- Hover link: `#0A84FF` with 20% opacity overlay
- Text: `#FFFFFF`

**Section Headers (H1, H2)**
- Text: `#FFFFFF`
- Accent underline: `#0A84FF` (optional, 2px bottom border)

### Cards & Surfaces

**Card Container**
- Background: `#1F1F1F`
- Border: `1px solid #1D1D1D`
- Border-radius: `8px`
- Padding: `16px` or `24px`
- Shadow: Subtle shadow using `rgba(0, 0, 0, 0.3)`

**Card Hover State**
- Border: `1px solid #0A84FF`
- Transform: Slight scale (1.02) or elevation increase

**Modal/Dialog**
- Background: `#1F1F1F`
- Overlay: `rgba(15, 15, 15, 0.8)`
- Border: `1px solid #1D1D1D`

### Forms & Inputs

**Input Fields**
- Background: `#1F1F1F`
- Border: `1px solid #1D1D1D`
- Text: `#FFFFFF`
- Placeholder: `#888888` (medium gray)
- Focus: Border `#0A84FF`, outline `#0A84FF` with 20% opacity

**Select/Dropdown**
- Background: `#1F1F1F`
- Border: `1px solid #1D1D1D`
- Text: `#FFFFFF`
- Hover option: `#2A2A2A`

**Checkbox/Radio**
- Unchecked: Border `#1D1D1D`, Background `#1F1F1F`
- Checked: Background `#0A84FF`, Border `#0A84FF`

### Alerts & Notifications

**Success Alert**
- Background: `#1F1F1F`
- Border-left: `4px solid #34C759` (green)
- Text: `#FFFFFF`
- Icon: `#34C759`

**Warning Alert**
- Background: `#1F1F1F`
- Border-left: `4px solid #FFD60A`
- Text: `#FFFFFF`
- Icon: `#FFD60A`

**Error Alert**
- Background: `#1F1F1F`
- Border-left: `#FF3B30` (red)
- Text: `#FFFFFF`
- Icon: `#FF3B30`

**Info Alert**
- Background: `#1F1F1F`
- Border-left: `4px solid #0A84FF`
- Text: `#FFFFFF`
- Icon: `#0A84FF`

### Tables

**Table Header**
- Background: `#1D1D1D`
- Text: `#FFFFFF`
- Border-bottom: `2px solid #0A84FF`

**Table Row**
- Background: `#1F1F1F`
- Text: `#FFFFFF`
- Border-bottom: `1px solid #1D1D1D`
- Hover: `#2A2A2A`

**Table Striped Rows**
- Even rows: `#1F1F1F`
- Odd rows: `#1A1A1A` (slightly darker)

---

## Text Readability Guidelines

### Text Colors

**Primary Text**
- Color: `#FFFFFF`
- Use for: Body text, headings, labels
- Minimum contrast ratio: 4.5:1 (WCAG AA)

**Secondary Text**
- Color: `#CCCCCC` (light gray)
- Use for: Descriptions, metadata, timestamps
- Minimum contrast ratio: 4.5:1

**Muted Text**
- Color: `#888888` (medium gray)
- Use for: Placeholders, disabled text, hints
- Minimum contrast ratio: 3:1

**Text on Primary Background**
- When text appears on `#0A84FF` background: Use `#FFFFFF`
- When text appears on `#FFD60A` background: Use `#0F0F0F` (dark text)

### Typography Scale

- **H1**: `32px`, `#FFFFFF`, Bold
- **H2**: `24px`, `#FFFFFF`, Bold
- **H3**: `20px`, `#FFFFFF`, Semi-bold
- **Body**: `16px`, `#FFFFFF`, Regular
- **Small**: `14px`, `#CCCCCC`, Regular
- **Caption**: `12px`, `#888888`, Regular

### Line Height

- Headings: `1.2`
- Body text: `1.5`
- Small text: `1.4`

---

## Hover & Active States

### Interactive Elements

**Links**
- Default: `#0A84FF`
- Hover: `#007AFF` (lighter blue)
- Active: `#0051D5` (darker blue)
- Visited: `#0A84FF` (same as default)

**Buttons**
- Hover: Increase brightness by 10-15% or add subtle glow
- Active: Decrease brightness by 10-15% or add inset shadow
- Disabled: `#1D1D1D` background, `#666666` text, `opacity: 0.5`

**Cards**
- Hover: Border changes to `#0A84FF`, slight elevation increase
- Active: Slight scale down (0.98)

**Icons**
- Default: `#FFFFFF` or `#CCCCCC`
- Hover: `#0A84FF`
- Active: `#007AFF`

### Transitions

All interactive elements should have smooth transitions:
```css
transition: all 0.2s ease-in-out;
```

---

## Tips for Adding New Features

### 1. **Follow the Hierarchy**
- Use Primary (`#0A84FF`) for the most important action
- Use Secondary (`#1D1D1D`) for supporting elements
- Use Accent (`#FFD60A`) sparingly for emphasis

### 2. **Maintain Contrast**
- Always test text readability on dark backgrounds
- Use `#FFFFFF` for primary text, `#CCCCCC` for secondary
- Never use light gray text on dark gray backgrounds without sufficient contrast

### 3. **Consistent Spacing**
- Use multiples of 4px or 8px for spacing
- Card padding: `16px` or `24px`
- Section margins: `32px` or `48px`

### 4. **Component Patterns**
- All cards use `#1F1F1F` background
- All inputs use `#1F1F1F` with `#1D1D1D` border
- All primary actions use `#0A84FF`

### 5. **Dark Theme Best Practices**
- Avoid pure black (`#000000`) - use `#0F0F0F` instead
- Add subtle borders (`#1D1D1D`) to separate elements
- Use elevation (shadows) to create depth
- Keep backgrounds slightly different to show hierarchy

### 6. **Automotive Theme Touches**
- Use accent color (`#FFD60A`) for speed/performance indicators
- Primary blue (`#0A84FF`) suggests technology and innovation
- Dark theme creates a premium, high-end feel

### 7. **Before Adding New Colors**
- Check if existing colors can be reused
- If you need a new color, ensure it complements the palette
- Document any new color additions

### 8. **Testing Checklist**
- [ ] Text is readable on all backgrounds
- [ ] Hover states are clearly visible
- [ ] Focus states are accessible (keyboard navigation)
- [ ] Colors work in both light and dark viewing conditions
- [ ] Contrast ratios meet WCAG AA standards

---

## CSS Variables (Recommended)

For easy maintenance, define these CSS variables:

```css
:root {
  --color-primary: #0A84FF;
  --color-primary-hover: #007AFF;
  --color-primary-active: #0051D5;
  
  --color-secondary: #1D1D1D;
  --color-secondary-hover: #2A2A2A;
  
  --color-accent: #FFD60A;
  --color-accent-hover: #FFE033;
  --color-accent-text: #0F0F0F;
  
  --color-background: #0F0F0F;
  --color-surface: #1F1F1F;
  
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #CCCCCC;
  --color-text-muted: #888888;
  
  --color-border: #1D1D1D;
  --color-border-focus: #0A84FF;
  
  --color-success: #34C759;
  --color-warning: #FFD60A;
  --color-error: #FF3B30;
  --color-info: #0A84FF;
}
```

---

## Quick Reference

**Need a button?** → Primary: `#0A84FF`, Secondary: `#1F1F1F`

**Need a card?** → Background: `#1F1F1F`, Border: `#1D1D1D`

**Need text?** → Primary: `#FFFFFF`, Secondary: `#CCCCCC`

**Need emphasis?** → Accent: `#FFD60A` (use sparingly)

**Need a background?** → Page: `#0F0F0F`, Card: `#1F1F1F`

---

*Last updated: Design System v1.0*

