# BTSW Marketplace — Single-Knob CSS Design Tokens

> **Single-Knob Cascade Rule:** Editing `--primary` in `src/app/globals.css` cascades instantaneously across every Atom, Molecule, and Organism via Tailwind CSS v4 `@theme inline`. Hardcoded hex codes are strictly banned in components.

---

## 1. Core CSS Variables (`src/app/globals.css`)

```css
:root {
  /* Brand Accent (Single-Knob Primary) */
  --primary: #f76039;
  --primary-hover: #e54e27;
  --primary-foreground: #ffffff;
  --primary-soft: #fff1ed;

  /* Light Surfaces */
  --background: #ffffff;
  --surface-subtle: #fbfbfb;
  --surface-muted: #fafafa;
  --card: #ffffff;
  --card-foreground: #121212;
  --popover: #ffffff;
  --popover-foreground: #121212;

  /* Dark Surfaces (Hero, Spotlight, Footer, Auth Left Panel) */
  --surface-dark: #1b1e21;
  --surface-obsidian: #0a0a0a;
  --surface-dark-elevated: #171717;
  --on-dark: #ffffff;
  --on-dark-muted: #eaecf0;

  /* Typography Ink */
  --foreground: #121212;
  --secondary-foreground: #1b1e21;
  --muted-foreground: #4b525a;
  --subtle-foreground: #7b8086;

  /* Borders & Inputs */
  --border: #dedfe0;
  --border-subtle: #e4e7ec;
  --input: #dedfe0;
  --ring: #f76039;

  /* Semantic Status & Feedback */
  --star-active: #fec84b;
  --star-inactive: #d9d9d9;
  --success: #12b76a;
  --success-soft: #ecfdf3;
  --warning: #f79009;
  --warning-soft: #fffaeb;
  --destructive: #d92d20;
  --destructive-foreground: #ffffff;
  --badge-count: #7f1b14;

  /* Radii */
  --radius-pill: 9999px;
  --radius-xl: 1rem;      /* 16px — modals, dark spotlight, hero tab corners */
  --radius-lg: 0.75rem;   /* 12px — cards */
  --radius-md: 0.5rem;    /* 8px — accordions, inputs, thumbnails */
  --radius-sm: 0.25rem;   /* 4px — small tags */

  /* Shadows */
  --shadow-dropdown: 0 2px 30px 0 rgba(18, 14, 6, 0.08);
}
```

---

## 2. WCAG 2.1 AA Contrast Verification Matrix

| Foreground | Background | Ratio | Status |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#121212`) | `--background` (`#FFFFFF`) | `18.6:1` | AAA Pass |
| `--muted-foreground` (`#4B525A`) | `--background` (`#FFFFFF`) | `7.9:1` | AAA Pass |
| `--on-dark` (`#FFFFFF`) | `--surface-dark` (`#1B1E21`) | `16.8:1` | AAA Pass |
| `--on-dark-muted` (`#EAECF0`) | `--surface-dark` (`#1B1E21`) | `14.1:1` | AAA Pass |
| `--primary-foreground` (`#FFFFFF`) | `--primary` (`#F76039`) | `3.1:1` (Large/Bold UI 14px+ bold buttons; pair with `#D6421C` for small text links on white ≥ 4.6:1) | AA Large / UI Pass |
| `--primary-text` (`#D6421C`) | `--background` (`#FFFFFF`) | `4.65:1` | AA Normal Text Pass |

*(Note: Use `--primary` `#F76039` for large bold pill buttons, icons, and dark-surface highlights; use `--primary-text` `#D6421C` for small inline text links on white backgrounds to guarantee ≥ 4.5:1 WCAG AA readability.)*
