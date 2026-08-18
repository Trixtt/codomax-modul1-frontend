# Design System Inspired by Apple

## 1. Visual Theme & Atmosphere

Apple's design system embodies minimalist elegance with a focus on clarity, precision, and whitespace. The interface prioritizes content through restrained use of visual elements, featuring a refined neutral palette anchored by deep blacks and whites, punctuated by a vibrant cobalt blue that commands attention without overwhelming. The aesthetic is modern, accessible, and purposefully understated—every element serves a function. Typography is clean and generous, breathing room is intentional, and interactions feel intuitive. This system reflects Apple's commitment to simplicity, premium craftsmanship, and universal human-centered design.

**Key Characteristics**

- Minimalist and content-first approach
- Refined neutral palette with strategic cobalt blue accents
- Generous whitespace and breathing room
- Precision typography with clear visual hierarchy
- Smooth, lightweight interactions with minimal adornment
- Premium, accessible, and timeless aesthetic
- Focus on readability and clarity at all scales

## 2. Color Palette & Roles

### Primary

- **Apple Blue** (`#0071E3`): Primary call-to-action buttons, links, and interactive elements. Most frequently used accent color for main engagement points.
- **Apple Blue Dark** (`#0076DF`): Hover and active states for primary interactive elements, providing subtle feedback while maintaining brand consistency.

### Interactive

- **Apple Blue Hover** (`#006EDB`): Secondary hover state for links and subtle interactive feedback, used when primary needs slight visual distinction.

### Neutral Scale

- **Black Primary** (`#1D1D1F`): Primary text, headings, and dominant UI elements. Most versatile color in system—used 426 times for maximum legibility.
- **Black Absolute** (`#000000`): Deep text, critical information, and highest-contrast backgrounds. Used 330 times for maximum emphasis.
- **Gray Dark** (`#333336`): Secondary text, disabled states, and supporting content. Reduces visual weight while maintaining readability.
- **Gray Medium** (`#6E6E73`): Tertiary text, hints, and subtle UI dividers. Used for de-emphasized information.
- **Black Secondary** (`#272729`): Alternative dark neutral for subtle contrast and layering.
- **Black Deep** (`#18181A`): Darkest neutral tone for specific emphasis or background layering.

### Surface & Borders

- **White** (`#FFFFFF`): Primary surface background, cards, modals, and light UI elements.
- **Light Gray** (`#EDEDF2`): Subtle dividers, borders, and light surface accents. Provides minimal contrast for sophisticated borders.

## 3. Typography Rules

### Font Family

**Primary Font:** SF Pro Text
- Stack: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- Usage: Body text, buttons, labels, navigation, links

**Display Font:** SF Pro Display
- Stack: `"SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- Usage: Large headings, hero text, prominent messaging

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display / Hero | SF Pro Display | 40px | 600 | 44px | 0px | Large prominent headings, page heroes |
| Heading 1 | SF Pro Text | 34px | 600 | 50px | 0px | Primary page titles and section headers |
| Heading 2 | SF Pro Display | 28px | 400 | 32px | 0px | Large body introductions, featured content |
| Heading 3 | SF Pro Text | 24px | 600 | 24px | 0px | Input labels and secondary headers |
| Body / Paragraph | SF Pro Text | 17px | 400 | 41px | 0px | Primary body copy, descriptions, general text |
| Label / Subtitle | SF Pro Text | 12px | 400 | 16px | 0px | Fine details, captions, meta information |
| Link | SF Pro Text | 14px | 400 | 18px | 0px | Inline and standalone links |
| Button | SF Pro Text | 18px | 300 | 18px | 0px | Button text and call-to-action labels |
| Button Secondary | SF Pro Text | 14px | 400 | 18px | 0px | Secondary button text |

### Principles

- **Weight Hierarchy:** Use weight (300, 400, 600) to establish importance before relying on size changes
- **Line Height:** Generous line heights (1.4–2.4x font size) ensure readability and breathing room
- **Consistency:** Maintain SF Pro font family across all contexts for brand coherence
- **Contrast:** Pair dark text on light backgrounds; use `#1D1D1F` as default for maximum legibility
- **Accessibility:** Minimum 14px for body text; prioritize 16px+ for comfortable reading on all devices

## 4. Component Stylings

### Buttons

#### Primary Button
- **Background:** `#1D1D1F`
- **Text Color:** `#FFFFFF`
- **Padding:** `8px 15px`
- **Font Size:** `14px`
- **Font Weight:** `400`
- **Line Height:** `18px`
- **Border Radius:** `8px`
- **Border:** `1px solid transparent`
- **Box Shadow:** `none`
- **Hover State:** Opacity `0.80` applied to background
- **Active State:** Increase opacity to `0.70`
- **Disabled State:** Opacity `0.36` applied to all elements

#### Secondary Button
- **Background:** `transparent`
- **Text Color:** `#0071E3`
- **Padding:** `8px 15px`
- **Font Size:** `14px`
- **Font Weight:** `400`
- **Line Height:** `18px`
- **Border Radius:** `8px`
- **Border:** `1px solid #0071E3`
- **Box Shadow:** `none`
- **Hover State:** Background `rgba(0, 113, 227, 0.10)`
- **Active State:** Background `rgba(0, 113, 227, 0.15)`

#### Ghost Button (Tertiary Navigation)
- **Background:** `transparent`
- **Text Color:** `rgba(0, 0, 0, 0.8)` (`#000000` at 80% opacity)
- **Padding:** `0px`
- **Font Size:** `17px`
- **Font Weight:** `400`
- **Line Height:** `25px`
- **Border Radius:** `0px`
- **Border:** `none`
- **Box Shadow:** `none`
- **Height:** `auto`
- **Hover State:** Text color becomes `#0071E3`
- **Active State:** Text color becomes `#006EDB`

#### Icon Button
- **Background:** `transparent`
- **Text Color:** `rgba(0, 0, 0, 0.8)`
- **Padding:** `0px`
- **Font Size:** `18px`
- **Font Weight:** `300`
- **Line Height:** `18px`
- **Border Radius:** `0px`
- **Border:** `none`
- **Box Shadow:** `none`
- **Width:** `18px`
- **Height:** `18px`
- **Hover State:** Opacity `0.60` applied
- **Active State:** Opacity `0.50` applied

### Navigation

#### Navigation Bar
- **Background:** `rgba(255, 255, 255, 0.8)` (semi-transparent white with blur fallback)
- **Text Color:** `#1D1D1F`
- **Padding:** `0px`
- **Font Size:** `17px`
- **Font Weight:** `400`
- **Line Height:** `25px`
- **Height:** `44px`
- **Border:** `none`
- **Border Radius:** `0px`
- **Box Shadow:** `none`

#### Navigation Link
- **Background:** `transparent`
- **Text Color:** `rgba(0, 0, 0, 0.8)`
- **Padding:** `0px 8px`
- **Font Size:** `17px`
- **Font Weight:** `600`
- **Line Height:** `21px`
- **Height:** `44px`
- **Border Radius:** `0px`
- **Border:** `none`
- **Hover State:** Text color becomes `#0071E3`
- **Active State:** Text color becomes `#006EDB`, font-weight remains `600`

#### Navigation Link Small
- **Background:** `transparent`
- **Text Color:** `rgba(0, 0, 0, 0.8)`
- **Padding:** `0px 8px`
- **Font Size:** `12px`
- **Font Weight:** `400`
- **Line Height:** `12px`
- **Height:** `44px`
- **Border Radius:** `0px`
- **Hover State:** Text color becomes `#0071E3`

### Cards & Containers

#### Card / Section Container
- **Background:** `#FFFFFF`
- **Border:** `1px solid #EDEDF2`
- **Border Radius:** `8px`
- **Padding:** `24px`
- **Box Shadow:** `none` (flat design)
- **Hover State:** Border color becomes `#D5D5D9`, background remains `#FFFFFF`

#### Light Surface
- **Background:** `#F5F5F7`
- **Border:** `1px solid #EDEDF2`
- **Padding:** `20px`
- **Border Radius:** `8px`

### Inputs & Forms

#### Text Input
- **Background:** `#FFFFFF`
- **Text Color:** `#1D1D1F`
- **Border:** `1px solid #D5D5D9`
- **Border Radius:** `8px`
- **Padding:** `12px 16px`
- **Font Size:** `16px`
- **Font Weight:** `400`
- **Line Height:** `24px`
- **Focus State:** Border color becomes `#0071E3`, box-shadow `0 0 0 3px rgba(0, 113, 227, 0.10)`
- **Placeholder Color:** `#A1A1A6`
- **Disabled State:** Background `#F5F5F7`, text color `#A1A1A6`, opacity `0.60`

#### Input Label
- **Font Size:** `24px`
- **Font Weight:** `600`
- **Line Height:** `28px`
- **Color:** `#333336`
- **Margin Bottom:** `12px`

### Links

#### Standard Link
- **Text Color:** `#0071E3`
- **Text Decoration:** `none`
- **Font Size:** `14px`
- **Font Weight:** `400`
- **Line Height:** `18px`
- **Hover State:** Text color becomes `#006EDB`, text-decoration `underline`
- **Active State:** Text color becomes `#0076DF`
- **Visited State:** Text color becomes `#6E6E73`

## 5. Layout Principles

### Spacing System

Apple's spacing system is built on a `4px` base unit, scaled to accommodate multiple layout contexts. The primary spacing increments are:

- **Micro (4px, 8px):** Tight component spacing, icon margins, fine details
- **Small (12px, 16px):** Button padding, input padding, tight containers
- **Medium (20px, 24px):** Section padding, card padding, moderate breathing room
- **Large (28px, 32px):** Section margins, container spacing, visual separation
- **Extra Large (36px, 40px, 44px, 48px, 52px):** Major layout sections, hero spacing, full-screen padding

**Usage Context:**
- `4px`: Icon spacing, micro interactions
- `8px`: Tight component padding
- `12px`: Button/input vertical padding
- `16px`: Standard component padding, horizontal rhythm
- `20px`: Card and container padding (minimal)
- `24px`: Card and section padding (standard)
- `28px, 32px`: Large section padding and margins
- `36px–52px`: Maximum section spacing for hero content and major visual breaks

### Grid & Container

- **Max Width:** `1440px` (primary navigation and main container width)
- **Horizontal Padding:** `40px` on large screens; `24px` on medium screens; `16px` on small screens
- **Column Strategy:** 12-column flexible grid for responsive alignment
- **Gutter:** `24px` between columns
- **Section Pattern:** Full-width sections with centered content container; alternating backgrounds between white (`#FFFFFF`) and light gray (`#F5F5F7`)

### Whitespace Philosophy

Whitespace is Apple's most powerful design tool. The system prioritizes breathing room over density, with generous padding and margins creating visual hierarchy and reducing cognitive load. Content is surrounded by intentional void—this is not empty space but active design that guides attention and creates calm, premium experiences. Minimum vertical spacing between major sections is `32px`; hero sections extend to `52px` or more.

### Border Radius Scale

- **Sharp (0px):** Text links, navigation items, full-width sections, icon buttons
- **Subtle (8px):** Buttons, input fields, cards, small containers
- **Full Circle (50%):** Avatar images, circular icon buttons, badge backgrounds

### Border Widths

- **Thin (1px):** Default borders for inputs, cards, dividers, and subtle UI separation
  - Applied to: Input fields, card borders, light dividers
- **None (0px):** Navigation items, ghost buttons, backgrounds, and frameless elements

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Base | No shadow | Navigation bar, backgrounds, primary surfaces |
| Elevated (1) | `box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)` | Hover cards, subtle lift |
| Elevated (2) | `box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12)` | Floating elements, dropdowns |
| Elevated (3) | `box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15)` | Modals, overlays, prominent floating content |

Apple's design favors minimal shadow usage, reserving depth effects for critical interactive moments. The system relies primarily on border color (`#EDEDF2`), subtle opacity changes, and color shifts rather than bold shadows. Shadows, when used, are soft and diffuse, mimicking natural light without creating harsh contrast.

### Opacity Levels

- **Full Opacity:** `1.00` – Primary text, active states, key content
- **High Opacity:** `0.80` – Secondary text, navigation items, hover states
- **Medium Opacity:** `0.60` – Disabled states, inactive elements, tertiary content
- **Low Opacity:** `0.36` – Placeholder text, fully disabled elements, deeply de-emphasized content

### Z-index / Layering

- **Base Layer:** `1` – Default stacking context for standard page content
- **Elevated Layer 1:** `2` – Subtle elevation above base
- **Elevated Layer 2:** `3` – Secondary floating elements (e.g., menus, tooltips)
- **Elevated Layer 3:** `4` – High-priority floating content (e.g., select dropdowns)
- **Modal Backdrop:** `9998` – Semi-transparent overlay behind modal dialogs
- **Modal Content:** `9999` – Modal dialog itself, highest priority interactive layer
- **Toast / Notification:** `10000` – Toast notifications and alerts, always on top

## 7. Do's and Don'ts

### Do

- **Prioritize whitespace and breathing room** – Use generous padding and margins to create calm, premium experiences
- **Maintain consistent typography hierarchy** – Use weight and size strategically; avoid mixing fonts or overusing bold
- **Use Apple Blue (`#0071E3`) sparingly for CTAs** – Reserve this vibrant accent for primary interactions and links
- **Keep borders subtle (`#EDEDF2`)** – Use light borders to separate surfaces without visual harshness
- **Follow touch targets of minimum 44px height** – Ensure accessibility and ease of use on all devices
- **Implement smooth transitions (200–300ms)** – Provide visual feedback for interactive states without jarring jumps
- **Test contrast ratios** – Dark text on light backgrounds must meet WCAG AA standards (minimum 4.5:1)
- **Use rounded corners (8px) for interactive elements** – Buttons, inputs, and cards benefit from subtle curvature
- **Align to the spacing system** – Build layouts using multiples of `4px` or the prescribed increments (`12px, 16px, 24px, 32px`)

### Don't

- **Avoid excessive shadows** – Keep elevation subtle; rely on borders and opacity instead
- **Don't use multiple accent colors** – Apple's palette is restrained; always defer to `#0071E3` for primary interactions
- **Avoid mixing SF Pro Text and SF Pro Display without intention** – Each has a specific role; preserve consistency
- **Don't compress whitespace to fit content** – Redesign layout or simplify message instead
- **Avoid text sizes below 12px** – Maintain legibility; smaller sizes compromise readability and accessibility
- **Don't use pure black (`#000000`) as primary background** – Use `#FFFFFF` or light gray (`#F5F5F7`) for light themes
- **Avoid heavy, dramatic shadows on small elements** – Shadows dilute visual clarity; use borders and color instead
- **Don't override the neutral palette with custom accent colors** – Stick to the defined palette for brand cohesion
- **Avoid disabled states above 0.60 opacity** – Make disabled elements distinctly less prominent
- **Don't create components with mixed states** – Each state (default, hover, active, disabled) must be clearly distinct

## 8. Responsive Behavior

### Breakpoints

| Breakpoint | Width | Key Changes |
|------------|-------|-------------|
| Mobile (xs) | 320px–480px | Horizontal padding `16px`; single column; navigation collapses to hamburger |
| Small (sm) | 480px–768px | Horizontal padding `20px`; max 2 columns; larger touch targets `48px` |
| Medium (md) | 768px–1024px | Horizontal padding `24px`; 4–6 columns; navigation expands |
| Large (lg) | 1024px–1440px | Horizontal padding `32px`; 8–12 columns; full navigation bar visible |
| Extra Large (xl) | 1440px+ | Horizontal padding `40px`; max-width container `1440px`; full feature set |

### Touch Targets

- **Minimum Height:** `44px` – All interactive elements (buttons, links, inputs)
- **Minimum Width:** `44px` – Icon buttons and small interactive regions
- **Safe Padding:** `8px` minimum around touch targets to prevent accidental interaction
- **Spacing Between Targets:** `16px` minimum horizontal; `12px` minimum vertical

### Collapsing Strategy

- **Navigation:** Hamburger menu or simplified link list on mobile (under 768px)
- **Grid Layout:** Shift from 12-column to 4-column on medium screens; 2-column on small screens; single column on mobile
- **Padding Reduction:** Decrease horizontal padding as viewport narrows (`40px` → `32px` → `24px` → `16px`)
- **Typography Scaling:** Body text remains minimum `16px` on mobile; headings scale down proportionally
- **Images & Video:** Scale to `100% width` with aspect ratio preserved on mobile and tablet
- **Stacked Sections:** Force major sections to stack vertically on screens under 768px width
- **Modal & Overlay:** Full-screen overlay on mobile (under 640px); centered modal on larger screens

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA:** Apple Blue (`#0071E3`) – Use for primary call-to-action buttons and main links
- **Hover State (Link):** Apple Blue Hover (`#006EDB`) – Secondary hover feedback
- **Primary Text:** Black Primary (`#1D1D1F`) – Default text color for all body and heading content
- **Secondary Text:** Gray Dark (`#333336`) – Supporting copy, labels, and secondary information
- **Tertiary Text:** Gray Medium (`#6E6E73`) – Hints, captions, disabled text
- **Background (Light):** White (`#FFFFFF`) – Primary surface, cards, light containers
- **Background (Section):** Light Gray (`#F5F5F7`) – Alternate section backgrounds
- **Borders:** Light Gray (`#EDEDF2`) – Subtle dividers and UI separation
- **Button (Dark):** Black Primary (`#1D1D1F`) – Dark button background with white text

### Iteration Guide

1. **Typography First:** Always start with SF Pro Text or SF Pro Display; respect the hierarchy table (34px for h1, 17px for body, 14px for links)
2. **Color Consistency:** Use `#0071E3` as the only accent color for all interactive elements; all neutral text defaults to `#1D1D1F` or `#1D1D1F`
3. **Spacing Discipline:** Every margin and padding must align to the system: `4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px, 44px, 48px, 52px`
4. **Whitespace Over Density:** Prioritize breathing room—if an element feels cramped, increase padding or margins; never compromise whitespace
5. **Border Radius Minimalism:** Use `8px` for buttons and inputs; `0px` for text and navigation; `50%` only for avatars
6. **Touch Target Compliance:** Verify all interactive elements meet minimum `44px` height; add padding if needed
7. **Opacity for States:** Disabled states use `0.36` opacity; secondary/tertiary content uses `0.80` opacity; always test contrast
8. **Navigation Consistency:** Navigation bars are semi-transparent white (`rgba(255, 255, 255, 0.80)`) at `44px` height with ghost buttons inside
9. **Responsive Breakpoints:** Test at `480px`, `768px`, `1024px`, and `1440px`; collapse layouts gracefully, never overflow
10. **Shadow Restraint:** Use shadows sparingly (only for modals and key elevations); default to `1px` borders and opacity shifts for visual separation