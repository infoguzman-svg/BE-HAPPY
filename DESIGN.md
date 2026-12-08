---
name: Jardín Infantil Be Happy
description: The jardín's family photo album, opened. Navy pages written in gel pen, real photos held by paper corners, inside a pink cover.
colors:
  cover-pink: "#ee5fa7"
  cover-pink-deep: "#c93f86"
  page-navy: "#17213a"
  page-line: "rgba(255, 255, 255, .14)"
  ink-white: "#f4f6fb"
  ink-soft: "#c3cbe0"
  gel-yellow: "#fcd23c"
  print-white: "#fbfaf7"
  photo-corner: "#0d1426"
  stripe-red: "#ef4b4b"
  stripe-orange: "#f7a21b"
  stripe-green: "#3fb24a"
  stripe-teal: "#20b7b0"
  stripe-blue: "#2f7fd8"
  stripe-purple: "#8a4fc9"
typography:
  display:
    fontFamily: "Caveat, Segoe Print, cursive"
    fontSize: "clamp(3.4rem, 7vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "0"
  headline:
    fontFamily: "Caveat, Segoe Print, cursive"
    fontSize: "clamp(3rem, 5.6vw, 4.8rem)"
    fontWeight: 600
    lineHeight: 0.98
  title-hand:
    fontFamily: "Caveat, Segoe Print, cursive"
    fontSize: "2.2rem"
    fontWeight: 700
    lineHeight: 1.05
  caption:
    fontFamily: "Caveat, Segoe Print, cursive"
    fontSize: "1.65rem"
    fontWeight: 600
    lineHeight: 1.1
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 800
    lineHeight: 1.2
  lead:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.5vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1
rounded:
  print: "2px"
  note: "3px"
  page: "6px"
  control: "10px"
  control-lg: "12px"
  pill: "999px"
spacing:
  edge: "clamp(8px, 2vw, 28px)"
  pad: "clamp(24px, 4.5vw, 72px)"
  photo-border: "10px"
  row: "20px"
components:
  button-primary:
    backgroundColor: "{colors.gel-yellow}"
    textColor: "{colors.page-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "14px 20px"
  button-primary-large:
    backgroundColor: "{colors.gel-yellow}"
    textColor: "{colors.page-navy}"
    rounded: "{rounded.control-lg}"
    padding: "18px 26px"
  link-hand:
    textColor: "{colors.gel-yellow}"
    typography: "{typography.caption}"
  nav-link:
    textColor: "{colors.page-navy}"
    typography: "{typography.label}"
  photo-print:
    backgroundColor: "{colors.print-white}"
    rounded: "{rounded.print}"
    padding: "{spacing.photo-border}"
  album-page:
    backgroundColor: "{colors.page-navy}"
    textColor: "{colors.ink-white}"
    rounded: "{rounded.page}"
    padding: "{spacing.pad}"
  level-tab:
    rounded: "{rounded.control-lg}"
    size: "64px"
  viewer-button:
    backgroundColor: "{colors.gel-yellow}"
    textColor: "{colors.page-navy}"
    rounded: "{rounded.pill}"
    size: "52px"
---

# Design System: Jardín Infantil Be Happy

## Overview

**Creative North Star: "The Family Album, Opened"**

The site is a family photo album lying open. The pink cover (the logo's own pink) is the body background and frames everything; each section is a navy double page set on that cover, written on in white and yellow gel pen. Real photos are printed with white borders, held by dark paper photo corners, and turned a few degrees off square as a hand would mount them. The logo's eight stripes hang down the gutter as a bookmark ribbon.

Two voices share every page: a monoline pen hand (Caveat) for headings, captions, labels and anything a teacher would write in the album, and a rounded grotesque (Figtree) for reading and for the facts a parent needs (levels, hours, address). Yellow gel is both the pen's highlight colour and the only action colour.

Depth is physical and small: prints lift off the page, sticky notes carry tape, a celebration with several photos shows a pile of prints underneath. Motion is limited to photos settling onto the page once on load and prints straightening on hover.

**Key Characteristics:**
- Pink cover outside, navy page inside; the page is always the reading surface.
- Pen hand for what is written in the album, grotesque for what is read.
- Photos are physical prints: white border, photo corners, small rotation, drop shadow.
- One action colour: gel yellow.
- The logo's eight stripes appear as a ribbon and as per-item accents, never as a background wash.

## Colors

A saturated logo pink wrapping deep navy pages, with white ink, one yellow pen and the logo's stripe set as accents.

### Primary
- **Gel Pen Yellow** (gel-yellow): every button and CTA, the hand-drawn link, focus rings, selection, the hero scribble underline, hand-written labels on the page (dt, ages, counts, captions in the viewer). Text on it is always page navy.

### Secondary
- **Album Cover Pink** (cover-pink): body background, sticky nav, footer, and the hero's sticky note. Text on it is page navy, never white. **Deep Cover Pink** (cover-pink-deep) is used only for the scrollbar thumb.

### Tertiary
- **Logo Stripes** (stripe-red, stripe-orange, gel-yellow, stripe-green, stripe-teal, stripe-blue, stripe-purple, cover-pink): the gutter ribbon in fixed order, the underline under each highlight heading, the quote mark of each testimonial, and level-tab fills. On the page they are checked for at least 3:1 against navy, falling back to gel yellow; level tabs pick navy or white text at 4.5:1, darkening the fill if needed.

### Neutral
- **Album Page Navy** (page-navy): every spread, the mobile menu sheet, the viewer page; also the text colour on yellow and pink.
- **Page Rule** (page-line): dashed dividers between rows (levels, contact data, mobile menu).
- **White Ink** (ink-white): headings and primary text on the page.
- **Soft Ink** (ink-soft): secondary reading text on the page (descriptions, hours, counts).
- **Print White** (print-white): the white border of every printed photo and the edge of the print beneath a pile.
- **Photo Corner** (photo-corner): the paper photo corners.

### Named Rules
**The One Pen Rule.** Gel yellow is the only action colour. A tappable thing is yellow or written in yellow; no other hue becomes a button. Exception: the top nav links are white pills with a thick border in one logo stripe each (Nosotros red, Niveles orange, Celebraciones green, Familias teal, Contacto purple), filling with that colour on hover; on the mobile sheet they are outlined in the same colours. The CTA stays yellow.

**The Cover Frames, the Page Speaks Rule.** Pink is the cover around the pages, not a page colour. Reading text never sits on pink except the nav, footer and the short sticky note, all in navy.

## Typography

**Display Font:** Caveat (self-hosted, with Segoe Print, cursive)
**Body Font:** Figtree (self-hosted, with system-ui, sans-serif)

**Character:** A quick monoline pen hand written into the album, against a friendly rounded grotesque that carries every fact. The hand is set large and tight (line-height under 1); the grotesque is set generous and calm.

### Hierarchy
- **Display** (Caveat 600, clamp(3.4rem, 7vw, 6rem), 0.98): the hero slogan only, max 9ch, balanced.
- **Headline** (Caveat 600, clamp(3rem, 5.6vw, 4.8rem), 0.98): section titles on each spread.
- **Title Hand** (Caveat 700, 2.2rem, 1.05): highlight headings with a 3px stripe-colour underline; viewer title and testimonials use the same hand at 1.9 to 3.4rem.
- **Caption** (Caveat 600, 1.65rem, 1.1): photo captions (rotated -1.5deg, centred), ages, contact labels, the hand link (700, 1.7rem).
- **Title** (Figtree 800, 1.45rem, 1.2): level names.
- **Lead** (Figtree 400, clamp(1.15rem, 1.5vw, 1.3rem), 1.55): the opening paragraph of a spread, max 34ch.
- **Body** (Figtree 400, 1.125rem, 1.6; 1.0625rem under 520px): reading text, 36 to 40ch.
- **Label** (Figtree 800, 1rem, 1): buttons; nav links at 700 1.02rem; hours use tabular numerals.

### Named Rules
**The Written vs Read Rule.** If a teacher would write it into the album (titles, captions, names, ages, labels), it is Caveat. If a parent needs to read and act on it (paragraphs, hours, addresses, buttons), it is Figtree.

## Layout

The page is a stack of spreads on the cover, separated and inset by the edge gap (edge). Each spread is max 1440px, centred, two equal pages with an inner padding (pad) plus 24px extra on the gutter side, and a soft dark gutter shadow 46px either side of centre. Full-width spreads (gallery, testimonials) drop the gutter. The hero spread fills the first viewport (min(820px, 100svh minus nav)).

Lists inside pages are rows divided by 2px dashed page rules, not boxes. The gallery is a 3-column grid with tall row gaps (64px) so rotated prints breathe; 2 columns at 960px and below.

At 960px and below a spread becomes a single page, the ribbon moves to the top right (40 x 110px), and hero photos switch from absolute collage to a 2-column grid. At 820px the nav collapses to a navy menu sheet with hand-written links and a floating WhatsApp pill appears. At 520px the large button goes full width.

## Elevation & Depth

Depth is paper on paper: the page sits on the cover with a soft pink-tinted shadow, prints and notes sit on the page with short, dark, diffuse shadows. No hard offset shadows and no glows.

### Shadow Vocabulary
- **Spread on cover** (`box-shadow: 0 1px 0 rgba(255,255,255,.06) inset, 0 18px 40px -22px rgba(70,10,40,.7)`): every spread.
- **Mounted print** (`box-shadow: 0 2px 3px rgba(0,0,0,.25), 0 16px 28px -14px rgba(0,0,0,.7)`): every photo and the map.
- **Lifted object** (`box-shadow: 0 12px 20px -10px rgba(0,0,0,.7)`): sticky note; level tabs use `0 8px 14px -8px rgba(0,0,0,.6)`.
- **Button rest / hover** (`0 8px 18px -6px rgba(0,0,0,.45)` to `0 14px 26px -10px rgba(0,0,0,.55)`): yellow buttons.
- **Nav scrolled** (`0 6px 18px -10px rgba(80,10,50,.55)`): pink-tinted, appears only after scroll.

### Named Rules
**The Paper Only Rule.** Every shadow belongs to a physical object (page, print, note, tab, button). Shadows on cover pink are tinted pink-brown, shadows on navy are black.

## Shapes

Small, physical corners: prints 2px, sticky note 3px, pages 6px, buttons and tabs 10 to 12px, floating and viewer buttons fully round, logo circular. Rotation is part of the form language: prints and captions sit between -4deg and +6deg, levels tabs step by 3deg, highlights alternate around 1deg; hover straightens a print to 0deg. Photo corners are 28px triangles (20px on phones) clipped from the print's four corners. The ribbon is eight equal vertical stripes with a swallow-tail notch at the bottom. Dividers are dashed, never solid.

## Components

### Buttons
- **Shape:** gently rounded (10px; 12px for the large variant).
- **Primary (gel button):** gel yellow, navy text, Figtree 800, icon leading, 14px 20px (large: 18px 26px, 1.15rem).
- **Hover / Focus:** lifts 2px and tilts -1deg with a deeper shadow over 0.4s on the shared ease; active returns to rest; focus is a 3px yellow outline offset 3px.
- **Hand link:** yellow Caveat 700 with an arrow, a 2px dashed yellow underline appears on hover.
- **Floating WhatsApp (phones):** the gel button as a pill, fixed bottom right, slides up once the hero CTA scrolls away.

### Album Page (spread)
- **Corner Style:** 6px. **Background:** page navy with the gutter shadow. **Internal Padding:** pad. Holds headline, lead and either a list or prints; never nested cards.

### Mounted Photo (signature)
- White 10px print border (7px on phones), photo corners at all four corners, mounted-print shadow, turned a few degrees, hand-written caption below. A celebration with several photos shows a second print underneath (offset and rotated 6deg) that fans further out on hover. Tapping opens the viewer.

### Sticky Note
- Cover pink paper, navy Figtree 800 text, 3px corners, turned -3deg, with a translucent yellow tape strip across the top. Used for a short hero notice only.

### Level Row
- A 64px rounded tab in the level's colour with its initial in Caveat, tilted; level name (Title), age in yellow Caveat, hours right-aligned in soft ink; rows divided by dashed page rules.

### Navigation
- Sticky on cover pink: circular logo, navy Figtree 700 links with a 2px navy underline on hover, gel button at the end. Under 820px: a navy menu toggle opens a navy sheet hanging from the nav with Caveat 1.9rem links divided by dashed rules.

### Viewer
- A full-screen pink-tinted scrim (rgba(150,30,90,.82)) holding one navy page: Caveat title, horizontally snapping prints (two per spread on desktop, one on phones), a yellow Caveat count, and 52px round yellow prev/next/close buttons.

## Do's and Don'ts

### Do:
- **Do** set every reading surface on page navy and wrap it in the cover pink with the edge gap.
- **Do** mount every real photo as a print: white border, photo corners, small rotation, hand caption.
- **Do** keep gel yellow as the only colour for actions, links and focus.
- **Do** write titles, captions and labels in Caveat and keep paragraphs, hours and buttons in Figtree.
- **Do** divide rows with 2px dashed page rules instead of boxing them.
- **Do** take accent colours from the logo stripes and check them against navy (3:1 for marks, 4.5:1 for text).
- **Do** limit motion to photos settling on load and prints straightening on hover, all off under reduced motion.

### Don't:
- **Don't** put reading text on a white page or on pink cover beyond the nav, footer and sticky note.
- **Don't** add a second action colour; stripe colours are accents, never buttons.
- **Don't** show a photo unmounted (no border, square, edge to edge).
- **Don't** use hard offset shadows, glows or coloured shadows on navy.
- **Don't** replace the self-hosted Caveat with a system script face, or set paragraphs in it.
- **Don't** add small uppercase kickers above headings; the hand headline opens the page.
