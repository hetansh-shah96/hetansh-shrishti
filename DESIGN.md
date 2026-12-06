---
name: Hetansh & Shrishti
description: The guest app for a Gujarati Vaishnav wedding, 28–29 May 2027, Mumbai
colors:
  rani: "#c9265f"
  maroon: "#7a1631"
  plum: "#3b0f3a"
  plum-2: "#5a1752"
  gold: "#c9a227"
  gold-deep: "#8a6a1f"
  marigold: "#f2a93b"
  leaf: "#6a9a5b"
  blush: "#f3d6de"
  cream: "#fbf6ee"
  paper: "#fffdf9"
  line: "#ede3d2"
  ink: "#2a1420"
  ink-soft: "#4a2f3b"
  muted: "#7a6670"
  team-hetansh: "#1f6b45"
  team-shrishti: "#d4a20f"
  team-shrishti-ink: "#7d5e12"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.8rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
  caption:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
  hand:
    fontFamily: "Caveat, cursive"
    fontSize: "1.25rem"
    fontWeight: 400
rounded:
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
spacing:
  gutter: "16px"
  card: "20px"
  section: "24px"
components:
  button-primary:
    backgroundColor: "{colors.rani}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    height: "44px"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.maroon}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    height: "44px"
  button-disabled:
    backgroundColor: "{colors.line}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "20px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px"
  list-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "64px"
    padding: "12px 16px"
  icon-tile:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.maroon}"
    rounded: "{rounded.md}"
    size: "40px"
  chip-selected:
    backgroundColor: "{colors.rani}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "44px"
---

# Design System: Hetansh & Shrishti

## Overview

**Creative North Star: "The Wedding Card"**

The app is a printed Gujarati wedding card brought to life on a phone. Cream paper, plum and rani ink, and gold foil saved for the ceremonial moments. The guests range from teenage cousins to grandparents reading on an older iPhone in bright sun, so the everyday screens (Schedule, RSVP, Travel, More, Chat) are calm and clear: one heading, plain sentences, generous tap targets, and nothing moving behind the text.

The celebration lives in specific places, not everywhere. The opening invitation, the story replay, the magazine cover on Home, and the wedding-day screens get the night sky, the petals, the gold "&" and the cartoon couple. Everywhere else the card stays quiet so those moments land.

This is a phone app first. It runs in a 560px column, installs to the home screen, and respects the iPhone notch and home indicator.

**Key Characteristics:**
- Cream paper ground, plum-tinted ink, a single rani accent for action
- Bodoni Moda headlines over Manrope body text
- Line icons for navigation and features; emoji only as content or play
- Sentence-case labels; no spaced-out capitals on everyday screens
- Festivity concentrated in the invitation, story and wedding-day moments

## Colors

A warm wedding-card palette: cream and paper grounds, plum-black ink, one rani pink for action, gold reserved for foil and ceremony.

### Primary
- **Rani Pink** (#c9265f): every primary action (RSVP, Send, Install, Continue), the active tab line, selected chips, links. Deepened from #d42a6b so 14px text passes 4.5:1 on cream.

### Secondary
- **Kumkum Maroon** (#7a1631): ghost-button text, section labels ("Plan your visit", "Next up"), icon strokes in feature tiles.
- **Night Plum** (#3b0f3a) and **Plum Two** (#5a1752): the night-sky story scenes, dark install row, focus ring on light surfaces.

### Tertiary
- **Foil Gold** (#c9a227): ornament only: the gold "&", timeline dots, sparkles, the focus ring on dark plum. Never body text on cream.
- **Antique Gold** (#8a6a1f): the readable gold, for small gold text on light surfaces.
- **Marigold** (#f2a93b): warnings and the "Tentative" tag background, petals.
- **Leaf** (#6a9a5b): success (the "You're coming" check).
- **Blush** (#f3d6de): the soft tile behind feature icons; text selection.

### Neutral
- **Cream** (#fbf6ee): page background, with a faint gold/rani paper grain.
- **Paper** (#fffdf9): cards, list groups, inputs, the tab bar.
- **Line** (#ede3d2): card borders and row dividers. Text fields use a stronger ink edge (ink at 28%) so they read as fields.
- **Ink** (#2a1420): headings and body text. **Ink Soft** (#4a2f3b): secondary paragraphs. **Muted** (#7a6670): captions, helper text, inactive tabs.

### Team colours
- **Team Hetansh green** (#1f6b45) works as both fill and text.
- **Team Shrishti gold** (#d4a20f) is a fill colour only. Its text uses **#7d5e12**.

**The One Ink Rule.** Rani is the only colour that means "tap here". Gold decorates; it never marks an action.

**The Foil Rule.** Gold-on-cream text is decoration, not information. Anything a guest must read in gold uses Antique Gold (#8a6a1f) or darker.

## Typography

**Display Font:** Bodoni Moda (with Georgia)
**Body Font:** Manrope (with system-ui)
**Hand Font:** Caveat (with cursive)

**Character:** A high-contrast wedding-invitation serif for names and headings, set against a friendly, highly legible sans for everything a guest has to read or tap.

### Hierarchy
- **Display** (700, 1.8rem, 1.25): one page heading per screen ("Everything in the app", "Two days of celebration"). The invitation and magazine cover go larger.
- **Title** (700, 1.25rem): headings inside cards ("The venues", "Where to stay", "Good to know" at 1.5rem).
- **Body** (400, 15px, 1.5): paragraphs, list-row blurbs. Inputs are 16px so iOS never zooms.
- **Label** (700, 14px): row titles, buttons, section labels above lists, sentence case.
- **Caption** (600, 12px): timestamps, "(optional)", tags. 12px is the floor; nothing smaller ships.
- **Hand** (Caveat, ~1.25rem): small personal asides only ("replay our story", "One moment…").

**The Twelve-Pixel Floor.** No text below 12px, anywhere a guest reads it.

**The Sentence-Case Rule.** Labels are sentence case and untracked. Spaced-out capitals belong only to the magazine cover and invitation masthead.

## Layout

A single centred column, max 560px, with 16px side gutters, sized for iPhone 17/18 (402×874), Air (420×912) and Pro Max (440×956), and still working on SE (375). Screens stack vertically with 24px between sections and 20px inside cards. The page adds the top safe-area inset and reserves 7rem plus the bottom inset for the tab bar. Bottom sheets and fixed bars add `env(safe-area-inset-bottom)`.

Home leads with the guest's own state (RSVP buttons, or "You're coming" with Edit), then the magazine, then **every feature as a 3-column tile grid** (the couple's preferred way to browse). More shows the same features as grouped rows with a one-line blurb each.

## Elevation & Depth

Mostly flat, with tonal layering: paper cards and lists on a cream ground, separated by a 1px line border. One soft, plum-tinted card shadow adds a little lift. Bottom sheets sit over a plum scrim at 55%.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 18px 40px -28px rgb(59 15 58 / .55)`): standalone cards only.

**The No Box-in-Box Rule.** A card never holds another filled box. Inside a card, group with dividers and spacing.

## Shapes

Soft, generous rounding that echoes a die-cut card: 24px on cards and grouped lists, 16px on feature buttons and the Home RSVP buttons, 12px on inputs and icon tiles, and fully round pills for buttons, chips and segmented toggles. The magazine cover is the exception, with square editorial edges.

## Components

### Buttons
- **Shape:** full pill (9999px), at least 44px tall.
- **Primary:** rani fill, white 14px bold text, 12px × 20px padding. One recipe everywhere; the old gold button maps to it.
- **Ghost:** paper fill, ink border at 20%, maroon text.
- **Disabled:** line-coloured fill with muted text and a not-allowed cursor. Never just faded opacity.
- **Press:** scales to 0.95. **Focus:** 2px plum outline with a 5px paper halo; gold outline on dark plum.

### Chips
- **Style:** pills at least 44px tall. Unselected: paper with a line border and ink-soft text. Selected: rani fill with white text (plum for secondary groups such as "Travelling from").

### Cards / Containers
- **Corner Style:** 24px.
- **Background:** paper on cream.
- **Shadow Strategy:** card lift (see Elevation).
- **Border:** 1px line.
- **Internal Padding:** 20px.

### Inputs / Fields
- **Style:** paper background, ink border at 28%, 12px radius, 12px padding, 16px text, rani caret.
- **Focus:** border turns rani, plus the plum focus ring.
- **Error:** inline message with `role="alert"` under the field group; unanswered RSVP days get a 2px rani ring.

### Navigation
- **Tab bar:** five tabs (Home, Schedule, RSVP, Chat, More), paper at 95% with blur, top border ink at 15%. 24px line icons with a 1.8 stroke and 12px bold labels. Inactive tabs are muted; the active tab is ink with a 3px rani line that slides between tabs. Unread is a small rani dot.
- **More:** one grouped list: Plan your visit / Games & keepsakes / On the wedding days.

### Feature row (signature)
A 64px row: a 40px blush icon tile with a maroon line icon, a bold title, a muted one-line blurb, and a rani arrow. Rows sit inside one 24px-rounded paper group, separated by line dividers.

### Feature tile (Home)
A paper tile with 16px corners, line border, a 40px blush icon tile, and a 13px bold short name, at least 96px tall, three per row. Wedding-day features add a muted "from 28 May" line until wedding week.

### Comes-alive preview
Wedding-day features opened before wedding week show a card with a large icon tile, a display title, a one-line teaser and a "Comes alive on 28–29 May" pill. Never an empty screen or a padlock.

### Install sheet
An Android-style bottom sheet: cream, 28px top corners, a drag handle, the app icon, and a "Not now" plus rani primary pair. It never opens over the invite or the RSVP.

## Do's and Don'ts

### Do:
- **Do** use rani (#c9265f) for every primary action and nothing decorative.
- **Do** use the shared line icons (24px, 1.8 stroke) for navigation, features and buttons.
- **Do** keep emoji to content and play: chat messages, team badges, quiz answers, house results.
- **Do** keep text at 12px or larger, inputs at 16px, and tap targets at 44px or larger.
- **Do** save the night sky, petals, gold "&" and cartoons for the invitation, story, magazine and wedding-day moments.
- **Do** keep sparkles in the outer margins, never behind text.
- **Do** add safe-area insets to anything fixed to the top or bottom.

### Don't:
- **Don't** use emoji as icons on everyday screens.
- **Don't** use spaced-out uppercase eyebrow labels above headings on app screens.
- **Don't** put a filled box inside a card.
- **Don't** set readable text in Foil Gold (#c9a227) or Team Shrishti gold (#d4a20f) on cream.
- **Don't** show disabled controls as faded opacity alone.
- **Don't** brand anything "Shah²".
- **Don't** use the Caveat hand font for anything a guest must read to act.
