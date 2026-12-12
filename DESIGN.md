---
name: Shrishti & Hetansh
description: The guest app for a Gujarati Vaishnav wedding, 28–29 May 2027, Mumbai
colors:
  action: "#1f5a41"
  action-on-dark: "#e6bd55"
  lotus: "#b83254"
  palm: "#1f5a41"
  peacock: "#12382f"
  peacock-2: "#1d5244"
  gold: "#c9971f"
  gold-deep: "#80600f"
  marigold: "#f2a93b"
  leaf: "#6a9a5b"
  petal: "#f7dfdc"
  cream: "#fbf8f3"
  paper: "#fffefb"
  line: "#ebe3d2"
  ink: "#1f2823"
  ink-soft: "#42504a"
  muted: "#66706a"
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
    backgroundColor: "{colors.action}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    height: "44px"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.palm}"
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
    backgroundColor: "{colors.petal}"
    textColor: "{colors.palm}"
    rounded: "{rounded.md}"
    size: "40px"
  chip-selected:
    backgroundColor: "{colors.action}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "44px"
---

# Design System: Shrishti & Hetansh

## Overview

**Creative North Star: "The Wedding Card"**

The app is a printed Gujarati wedding card brought to life on a phone. Cream paper, deep green and lotus ink, and gold foil saved for the ceremonial moments. The guests range from teenage cousins to grandparents reading on an older iPhone in bright sun, so the everyday screens (Schedule, RSVP, Travel, More, Chat) are calm and clear: one heading, plain sentences, generous tap targets, and nothing moving behind the text.

The celebration lives in specific places, not everywhere. The opening invitation, the story replay, the magazine cover on Home, and the wedding-day screens get the night sky, the petals, the gold "&" and the cartoon couple. Everywhere else the card stays quiet so those moments land.

This is a phone app first. It runs in a 560px column, installs to the home screen, and respects the iPhone notch and home indicator.

**Key Characteristics:**
- Cream paper ground, green-black ink, a single green for action
- Bodoni Moda headlines over Manrope body text
- Line icons for navigation and features; emoji only as content or play
- Sentence-case labels; no spaced-out capitals on everyday screens
- Festivity concentrated in the invitation, story and wedding-day moments

## Colors

A warm wedding-card palette: cream and paper grounds, green-black ink, one green for action, gold reserved for foil and ceremony.

### Primary
- **Action Green** (#1f5a41, `bg-action text-on-action`): every button, selected chip or tab, link and arrow. On dark green surfaces (`.night`, `.bg-peacock`) the same token turns **gold** (#e6bd55) with dark green text, automatically.

**One action colour.** Never mix pink and green buttons.

### Accent
- **Lotus Rose** (#b83254): the flower note only: the hand-written lines, magazine accents, hearts, the ribbon and wax seal, unread and live dots, errors and "Yes, remove". Never an ordinary button.

### Secondary
- **Palm Green** (#1f5a41): ghost-button text, section labels ("Plan your visit", "Next up"), icon strokes in feature tiles.
- **Peacock Green** (#12382f) and **Peacock Two** (#1d5244): the night-sky story scenes, dark install row, focus ring on light surfaces.

### Tertiary
- **Foil Gold** (#c9971f): ornament only: the gold "&", timeline dots, sparkles, the focus ring on dark green. Never body text on cream.
- **Antique Gold** (#80600f): the readable gold, for small gold text on light surfaces.
- **Marigold** (#f2a93b): warnings and the "Tentative" tag background, petals.
- **Leaf** (#6a9a5b): success (the "You're coming" check).
- **Petal** (#f7dfdc): the soft tile behind feature icons; text selection.

### Neutral
- **Cream** (#fbf8f3): page background, with a faint gold/lotus paper grain.
- **Paper** (#fffefb): cards, list groups, inputs, the tab bar.
- **Line** (#ede3d2): card borders and row dividers. Text fields use a stronger ink edge (ink at 28%) so they read as fields.
- **Ink** (#2a1420): headings and body text. **Ink Soft** (#4a2f3b): secondary paragraphs. **Muted** (#7a6670): captions, helper text, inactive tabs.

### Team colours
- **Team Hetansh green** (#1f6b45) works as both fill and text.
- **Team Shrishti gold** (#d4a20f) is a fill colour only. Its text uses **#7d5e12**.

**The One Ink Rule.** Action green (gold on dark) is the only colour that means "tap here". Gold decorates; it never marks an action.

**The Foil Rule.** Gold-on-cream text is decoration, not information. Anything a guest must read in gold uses Antique Gold (#80600f) or darker.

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

Home leads with RSVP + Dates buttons only until the family has replied. After that the magazine comes first, with one quiet line beneath it ("You're coming, 2 guests · Change reply"); no Edit card at the top. Then then **every feature as a 3-column tile grid** (the couple's preferred way to browse). More shows the same features as grouped rows with a one-line blurb each.

## Elevation & Depth

Mostly flat, with tonal layering: paper cards and lists on a cream ground, separated by a 1px line border. One soft, green-tinted card shadow adds a little lift. Bottom sheets sit over a deep green scrim at 55%.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 18px 40px -28px rgb(18 56 47 / .55)`): standalone cards only.

**The No Box-in-Box Rule.** A card never holds another filled box. Inside a card, group with dividers and spacing.

## Shapes

Soft, generous rounding that echoes a die-cut card: 24px on cards and grouped lists, 16px on feature buttons and the Home RSVP buttons, 12px on inputs and icon tiles, and fully round pills for buttons, chips and segmented toggles. The magazine cover is the exception, with square editorial edges.

## Components

### Buttons
- **Shape:** full pill (9999px), at least 44px tall.
- **Primary:** action green fill, white 14px bold text, 12px × 20px padding. One recipe everywhere; the old gold button maps to it.
- **Ghost:** paper fill, ink border at 20%, palm green text.
- **Disabled:** line-coloured fill with muted text and a not-allowed cursor. Never just faded opacity.
- **Press:** scales to 0.95. **Focus:** 2px deep green outline with a 5px paper halo; gold outline on dark green.

### Chips
- **Style:** pills at least 44px tall. Unselected: paper with a line border and ink-soft text. Selected: action green fill with white text (deep green for secondary groups such as "Travelling from").

### Cards / Containers
- **Corner Style:** 24px.
- **Background:** paper on cream.
- **Shadow Strategy:** card lift (see Elevation).
- **Border:** 1px line.
- **Internal Padding:** 20px.

### Inputs / Fields
- **Style:** paper background, ink border at 28%, 12px radius, 12px padding, 16px text, action green caret.
- **Focus:** border turns action green, plus the deep green focus ring.
- **Error:** inline message with `role="alert"` under the field group; unanswered RSVP days get a 2px action green ring.

### Navigation
- **Tab bar:** five tabs (Home, Schedule, RSVP, Chat, More), paper at 95% with blur, top border ink at 15%. 24px line icons with a 1.8 stroke and 12px bold labels. Inactive tabs are muted; the active tab is ink with a 3px action green line that slides between tabs. Unread is a small action green dot.
- **More:** one grouped list: Plan your visit / Games & keepsakes / On the wedding days.

### Top bar
Every guest screen (not the host console or check-in) opens with a slim bar: the gold SH on the left (links to Home), "168 days to go / 29 May 2027, Mumbai" on the right, and a hairline gold rule beneath. It scrolls away with the page.

### Day switch (Schedule)
Two tiles, 28 and 29. The chosen one is peacock green with a gold numeral. Plan, outfit, venue and rituals below all follow the chosen day; never stack both days. One dress code per day, because guests don't change between events.

### Feature row (signature)
A 64px row: a 40px petal icon tile with a palm green line icon, a bold title, a muted one-line blurb, and a action green arrow. Rows sit inside one 24px-rounded paper group, separated by line dividers.

### Feature tile (Home)
A paper tile with 16px corners, line border, a 40px petal icon tile, and a 13px bold short name, at least 96px tall, three per row. Wedding-day features add a muted "from 28 May" line until wedding week.

### Comes-alive preview
Wedding-day features opened before wedding week show a card with a large icon tile, a display title, a one-line teaser and a "Comes alive on 28–29 May" pill. Never an empty screen or a padlock.

### Install sheet
An Android-style bottom sheet: cream, 28px top corners, a drag handle, the app icon, and a "Not now" plus action green primary pair. It never opens over the invite or the RSVP.

### Logo (final, Dec 2026)
- **Crest** (`src/assets/crest.webp`): gold SH in a lotus wreath with peacocks and mandapa. Ivory or paper grounds only: its white flowers and pavilion are not cut for dark. On photos or dark, seat it in an ivory, gold-ringed circle.
- **Monogram** (`monogram.webp`): the gold SH alone, for green grounds, the wax seal and the browser tab.
- **Ginkgo branch** (`ginkgo.webp`): corner ornament on the invitation only, never behind text.
- **Double gold arch**: the frame from the logo; used on the magazine reply card.

## Do's and Don'ts

### Do:
- **Do** use action green (#1f5a41) for everything tappable.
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
- **Don't** set readable text in Foil Gold (#c9971f) or Team Shrishti gold (#d4a20f) on cream.
- **Don't** show disabled controls as faded opacity alone.
- **Don't** brand anything "Shah²".
- **Don't** use the Caveat hand font for anything a guest must read to act.
