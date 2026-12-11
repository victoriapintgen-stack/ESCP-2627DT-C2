# GIG — Design System, UI/UX Guidelines & Storybook Specification

> **Document:** `design.md`  
> **Product:** GIG — Event Industry Marketplace  
> **Course:** ESCP Business School — Digital Transformation  
> **Version:** 1.0 · 5 November 2026  
> **Status:** Design specification extracted from the supplied **GIG APP Figma Make export**; accessibility and production-readiness recommendations are separately identified  
> **Related documents:** [`evidence.md`](evidence.md) · [`product.md`](product.md) · [`architecture.md`](architecture.md)  
> **Design implementation reference:** Supplied `GIG APP.zip`, notably `src/App.tsx` and `src/index.css`

## Document Contents

1. [Design Overview](#1-design-overview)
2. [Design Principles](#2-design-principles)
3. [Brand Identity & Visual Direction](#3-brand-identity--visual-direction)
4. [Design Tokens](#4-design-tokens)
5. [Information Architecture & Navigation](#5-information-architecture--navigation)
6. [Key User Flows](#6-key-user-flows)
7. [UI Component Library](#7-ui-component-library)
8. [Storybook Specification](#8-storybook-specification)
9. [Page-Level Design Specifications](#9-page-level-design-specifications)
10. [Responsive Design](#10-responsive-design)
11. [Accessibility & Usability](#11-accessibility--usability)
12. [Design Implementation Guidelines](#12-design-implementation-guidelines)
13. [Future Design Extensions](#13-future-design-extensions)
14. [Source Alignment, Risks & Acceptance Checklist](#14-source-alignment-risks--acceptance-checklist)

---

## Evidence and Decision Conventions

This document uses three explicit classifications:

- **[E] Export-observed:** Confirmed by the supplied **Figma Make code export**, the most concrete design artifact supplied. These are observed implementation/design values; no claim is made that Figma's original editable frame metadata was inspected.
- **[R] Recommended:** A design-system, accessibility, or engineering rule needed to turn the export into a documented and testable deliverable. Not yet an approved Figma design change.
- **[NS] Not specified:** Information not recoverable from the available sources; it must not be represented as a documented Figma choice.

**Source-of-truth order:** (1) Figma design export for *observed visual treatments*, (2) `product.md` for functional scope and user journeys, (3) `architecture.md` for permitted technologies and data constraints, and (4) `evidence.md` for user segments and research status. Where these conflict, the conflict is disclosed in Section 14; a UI export does not silently expand approved scope.

**Source limitation:** `GIG APP.zip` contains a Figma Make-generated **React/Vite application export**, including a built-in **GIG. SYSTEM** reference screen; it does *not* contain original Figma `.fig` frames, layer IDs, exported token variables, or frame URLs. Consequently, file/component references below are accurate, while **specific Figma frame IDs and hyperlinks are [NS]**. Exact screen visual properties are supported by the CSS and TSX files. The prototype has not been evaluated here through a comprehensive live-device or accessibility audit.

**Naming note:** **GIG** is the approved product name. Older source documents retain **EventGrid**; references such as `UN01–UN06`, `PO01–PO06`, `FR-01–FR-13`, and `SCR-01–SCR-08` refer to those documents without changing or rewriting them.

---

## 1. Design Overview

### 1.1 Purpose

This design system makes GIG's visual language, interaction patterns, reusable components, responsive rules, and Storybook expectations implementable by a human development team or agentic coding assistant. It describes a **multi-sided event-industry marketplace** where users may search for or offer music, personnel, equipment, venues, and related opportunities.

The document complements the PRD rather than replacing it. The **Strategy, Scope, and Structure** sections of `product.md` determine *what* the MVP must accomplish; this document explains the visual and interactive conventions that support those requirements. The **Skeleton** section of `product.md` should later document page composition and navigation using these same designs and identifiers.

### 1.2 Design vision and product identity

**[E]** The supplied export establishes a **dark, editorial, mobile-first music-industry aesthetic**: nearly black backgrounds, stark white headlines, muted gray informational text, vivid red calls to action, grayscale event photography, sharp card edges, uppercase labels, and prominent typography. The product wordmark is rendered as **`GIG.`**, with the period highlighted in red. The chrome calls the product an **“EVENT NETWORK · UK.”**

This identity communicates a professional network rooted in club culture and live production, rather than a conventional celebration-planning website. The visual design must nonetheless remain usable by private organizers, venues, and professional service providers.

### 1.3 Audiences and objectives

| User group | Main design task | Linked needs/objectives |
| --- | --- | --- |
| Musicians and DJs | Build professional identity; advertise capabilities; discover opportunities | UN04, UN06; PO01 |
| Event managers | Search talent, equipment, venues and event personnel | UN01–UN03; PO02–PO03 |
| Event service providers | Create service listings; communicate area, price and expertise | UN03–UN04; PO01–PO03 |
| Venue operators | Show location and date-relevant offerings; surface special offers | UN02, UN05; PO04–PO05 |
| Private event organizers | Understand offers and contact suitable professionals | UN01–UN03; PO02, PO03, PO06 |

### 1.4 Scope boundaries

**[E]** The export contains a **richer design prototype** than the approved first MVP: Home, Explore, Events, Gigs, Profile, applications, event creation/budgets, urgent requests, saved items, trending, a design-system gallery, etc. These can serve as visual references; **their presence in a design export is not approval to implement them all**.

**[R]** Prioritize the PRD's P0 user journey: choose role → create/edit profile → create listing or search → filter and inspect listing → simulated inquiry. Treat the offline map and special-offer patterns as P1, per `product.md`. Retain design examples of extra workflows only as clearly identified reference/future scope.

---

## 2. Design Principles

| Principle | Expression in the exported design | Required implementation guideline |
| --- | --- | --- |
| **Discoverability** | [E] Search entry, scrollable category chips, structured listing cards, filter sheets, map/list toggle | [R] Keep search and active filters obvious; show a result count and clear empty state (FR-04–FR-07). |
| **Fast recognition** | [E] Strong display typography, red section eyebrows, visually distinct image cards and badges | [R] Use the same listing structure and terms in every entry point (FR-08). |
| **Two-sided participation** | [E] Role selection differentiates “I organize events” and “I offer services,” with multi-select professional roles | [R] Never force separate user accounts for Find and Offer (FR-01). |
| **Transparent information** | [E] Prices, categories, location and availability appear on key cards; demo-local labels appear in parts of the UI | [R] Include price *basis*, date relevance and an explicit local-only inquiry disclaimer (AC-04, AC-07). |
| **Consistent interaction** | [E] Red action hierarchy, repeated cards, dark fields, bottom navigation and overlay sheets | [R] Implement reusable components and shared tokens; document their states in Storybook. |
| **Professional tone** | [E] Bold editorial type, neutral monochrome imagery, compact information density | [R] Keep language comprehensible to non-industry users; do not rely solely on club jargon. |
| **Accessible operation** | [E] Some labels, selected states, safe-area handling and reduced-motion styling | [R] Resolve remaining small text and interaction issues before calling the prototype accessible. |
| **Honest prototype status** | [E] Several screens label local fictional data | [R] Do not display “verified,” reviews, confirmed availability, or sent inquiries as factual claims about real businesses. |

---

## 3. Brand Identity & Visual Direction

### 3.1 Brand personality

**[E]** GIG is presented as **direct, energetic, editorial, professional, underground and utilitarian**. Large uppercase headlines orient the user; small tracked labels convey category and status. The interface is more similar to an independent music publication and professional gig directory than to a wedding marketplace.

### 3.2 Logo and wordmark

**[E]** In the app header the wordmark is text-based: `GIG` in heavy Inter and a contrasting red full stop, styled through `.wordmark` and `.wordmark span`. Font weight **900**, font size **27px**, letter spacing **−1.8px**. The small companion label reads **EVENT NETWORK · UK**.

**[NS]** The export does not establish usage rules for the previously generated standalone GIG logo images, nor a final master vector, minimum print size, exclusion zone, or alternate color lockups. Do not substitute a previously generated logo image for the exported wordmark without a design decision.

**[R]** Centralize the wordmark as a React component and define dark-background, monochrome and icon-only adaptations only after approval.

### 3.3 Color philosophy

**[E]** Use near-black for the app canvas, a slightly lighter black for cards and controls, bright red for primary actions and active selections, and white for essential text. Gray separates secondary and tertiary content. Red must retain a consistent semantic purpose and not be used to imply live verification where none exists.

### 3.4 Typography, imagery and iconography

- **Typography [E]:** Inter, bold (especially 800–900) for display/UI labels; uppercase headlines; tight negative tracking for headings; small letter-spaced section indicators. Source: CSS import and font assignments in `src/index.css`.
- **Photography [E]:** Music, crowd, venue, mixing-console and professional portraits; image treatment frequently uses `grayscale(...)` and increased contrast. Images are cropped with `object-fit: cover`.
- **Icons [E]:** A compact in-source `Icon` component draws SVG icons for the five tabs and controls (`search`, `heart`, `pin`, `clock`, `calendar`, `arrow`, `plus`, `check`, `close`, `bell`). Source: `src/App.tsx`, `Icon()`.
- **Image quality [R]:** Include descriptive alternative text for informative media; use empty `alt` only when the same nearby text already describes the image.
- **Asset constraint [R]:** The exported code references **Unsplash image URLs and Google Fonts CDN**. These runtime network dependencies conflict with the course's **no external APIs / no real data** prototype boundary documented in `architecture.md`. Replace them with locally bundled fictional images/approved placeholders and a bundled font or offline-safe fallback before the final submission.

---

## 4. Design Tokens

### 4.1 Color system

The following values are **[E] directly evidenced by the exported CSS** and reinforced by the in-app `GIG. SYSTEM → Color Tokens` screen.

| Semantic token | Value | Observed use |
| --- | --- | --- |
| `color.background` | `#101010` | App background and screen overlays |
| `color.surface` | `#1C1C1C` | Cards, input backgrounds, dark panels |
| `color.surfaceSubtle` | `#171717` | Chips, sections and wizard panels |
| `color.surfaceRaised` | `#292929` | Selected-control containers and elevated gray surfaces |
| `color.brand` | `#E53935` | Primary buttons, selected controls, labels, markers and wordmark dot |
| `color.brandPressed` | `#C62828` | Hover / pressed primary buttons and some error-style examples |
| `color.textPrimary` | `#FFFFFF` | Primary content, strong titles, key values |
| `color.textSecondary` | `#A3A3A3` | Explanatory text, inactive chips and fields |
| `color.textTertiary` | `#777777` | Descriptive metadata and inactive navigation |
| `color.textFaint` | `#555555` | Tertiary helper text; contrast must be audited |
| `color.border` | `#333333` | Cards, form controls, separators |
| `color.borderEmphasized` | `#444444` | Some buttons and highlighted panels |
| `color.mapCanvas` | `#151515` | Offline map/background |
| `color.onBrand` | `#FFFFFF` | Text/icons on red backgrounds |

**Semantic statuses:** The built-in design-system examples show **Success**, **Error**, **Loading**, **Available**, **Urgent**, **Verified**, and **Shortlisted** states. **[E]** Success-style action examples still use brand red (`#E53935`); error actions use pressed red (`#C62828`). **[NS]** The export does *not* establish a separate accessible semantic green/yellow palette or verified neutral status taxonomy. **[R]** Define those only after accessibility review; never infer that red alone communicates success or that fictional listings are truly verified.

**Recommended implementation aliases [R]** (do not change evidenced colors):

```css
:root {
  --gig-bg: #101010;
  --gig-surface: #1c1c1c;
  --gig-surface-subtle: #171717;
  --gig-surface-raised: #292929;
  --gig-red: #e53935;
  --gig-red-pressed: #c62828;
  --gig-text: #ffffff;
  --gig-text-muted: #a3a3a3;
  --gig-text-tertiary: #777777;
  --gig-border: #333333;
  --gig-border-strong: #444444;
}
```

### 4.2 Typography

**[E] Typeface:** `Inter, sans-serif`. The export currently imports Inter through Google Fonts; the final offline prototype must bundle it legally if the font is available for redistribution or fall back to installed system fonts.

| Style | Export evidence | Intended placement |
| --- | --- | --- |
| Brand wordmark | `27px`, `900`, `−1.8px` tracking | Top bar `GIG.` |
| Hero display | `clamp(37px, 10.8vw, 49px)`, `900`, line-height `.93`, tracking `−2.8px` | Home hero |
| Page heading | Around `43px`, `900`, line-height `.94`, tracking `−2.3px` | Marketplace and major pages |
| Profile title | `34px`, `900`, line-height `.95` | Profile identity |
| Section heading | Approximately `20–22px`, weight `900` | Content sections and design-system gallery |
| Card heading | Approximately `15–21px`, usually `800–900` | People, services, opportunities |
| Standard supporting copy | Around `11–14px` (varies by component) | Body descriptions and card information |
| Eyebrow / overline | `10px`, `800`, tracking `1.6px` | Red section labels |
| Compact labels/meta | Frequently `7–10px`, weight `700–900` | Dense metadata and uppercase labels |
| Form input text | Generally `12px` in component rules; forced to `16px` on screens below `600px` | Fields and mobile controls |

The **in-app design-system reference** explicitly labels specimens as **Display / 40 / 900**, **Heading / 24 / 900**, and **Body / 12 / 400**. Those are showcase specimens, not a complete universal type scale.

**[R] Accessibility typography:** Many exported `6–10px` labels are too small for general-purpose use. Retain the expressive hierarchy while increasing functional metadata, labels, status explanations and support text to a legible scale (commonly at least `12–14px` on mobile, with `16px` for primary body text). This is a **recommendation**, not a statement that the Figma design already uses these sizes.

### 4.3 Spacing, layout and breakpoints

| Attribute | Value / behavior | Evidence status |
| --- | --- | --- |
| Reference mobile artboard | `390 × 844` | **[E]** Printed in GIG. SYSTEM screen |
| Main application width | `max-width: 480px` centered `phone-shell` | **[E]** CSS `.phone-shell` |
| App canvas height | `min-height: 100dvh` | **[E]** `.viewport` / `.phone-shell` |
| Main horizontal gutters | `18px` on content sections and headers | **[E]** CSS `.content-section`, `.topbar` |
| Top bar | `64px` plus top safe area | **[E]** `.topbar` |
| Content vertical padding | Typically `27px` top / `31px` bottom by section | **[E]** `.content-section` |
| Bottom navigation clearance | At least `84px` plus bottom safe area | **[E]** `.app-scroll` and gallery note |
| Form stack gap | Typically `14–17px` | **[E]** `.wizard-form`, `.profile-form` |
| Card and filter gaps | Frequently `7–11px` | **[E]** `.chip-row`, `.horizontal-list` |
| Spacing foundation | Described as an **8px grid** in design-system view | **[E]**, although some implemented values are not multiples of 8 |
| Narrow-screen change | `@media (max-width: 350px)` simplifies hero and provider grid | **[E]** |
| Mobile form-text rule | `@media (max-width: 599px)` sets inputs/selects/textarea to `16px` | **[E]** |
| Wide viewport treatment | `@media (min-width: 600px)` frames the same mobile shell | **[E]** |
| Dedicated tablet / desktop grid | None in export | **[NS]** |

**[R]** Use the gallery's 8px principle as the canonical spacing system for *new* components (`4, 8, 12, 16, 24, 32, 40, 48`) while allowing existing measured values where matching the exported UI matters. Do not claim those aliases are already formal Figma variables.

### 4.4 Radii, borders, elevation and dimensions

| Component property | Export-observed behavior |
| --- | --- |
| Standard cards / controls | `4px` radius; some `3px` compact tags |
| Design-system recommendation shown in app | `4–6px` radius |
| Avatar and circular action buttons | `50%` radius |
| Desktop-style framed mobile shell | `10px` radius and deep shadow at widths ≥ `600px` |
| Borders | Commonly `1px solid #333333`; elevated `#444444` |
| Primary action button | At least `50px` high; `4px` radius |
| Search bar | `50px` high; `4px` radius |
| Form input fields | Typically `49–50px` high |
| Icon action touch target | Design gallery specifies `44 × 44px`; some existing controls are smaller and require audit |
| Profile cover | `235px` high; avatar `102 × 102px` in Profile view |
| Listing-card media | Hero / image-first blocks; sizes depend on card variant |
| Map marker | Approximately `42 × 42px` in map view |

**[R]** Implement these as tokens rather than scattering independent values through new screens. Use a predictable z-index system for map controls, overlay sheets, fixed header, and bottom navigation.

### 4.5 Motion

**[E]** Buttons use short transitions (e.g., `0.15s` for transform/background) and pressed scale around `.98`; some state/loading icons animate. The stylesheet contains `@media (prefers-reduced-motion: reduce)` disabling extended animations, transitions and scroll behavior.

**[R]** Respect this preference for all future motion; never use animation as the only way to communicate state. Avoid motion that interrupts filtering or map comparison.

---

## 5. Information Architecture & Navigation

### 5.1 Design-export navigation model

**[E]** GIG uses a persistent five-tab mobile bottom navigation:

| Tab | Main design function | Exported component |
| --- | --- | --- |
| **Home** | Entry point, discovery highlights, events/providers, CTAs | `Home` |
| **Explore** | Searchable service marketplace, filter sheet, list/map toggle | `Explore`, `FilterSheet`, `CityMap` |
| **Events** | Upcoming events and event project management | `Events`, `EventProjectDetail`, `CreateEventWizard` |
| **Gigs** | Opportunity discovery, applications and publishing | `Gigs`, `OpportunityDetails`, `ApplicationScreen`, `PublishOpportunityScreen` |
| **Profile** | Profile identity, editing, saved/favorites, design-system reference | `Profile`, `RoleSelection`, `EditProfile`, `FavoritesScreen`, `DesignSystemScreen` |

**[E]** The brand wordmark sits in a fixed top bar. Subviews use back/close controls; overlays include filter sheets and a multi-step event wizard. `Explore` supports **List / Map**. The Gigs section uses **Find Gigs / My Applications / Manage**. Events uses **Upcoming / My events / Saved**.

**[R]** These tab labels are the **export's visual IA**, not proof that the existing PRD's proposed paths `/explore`, `/map`, `/offers`, etc., have been implemented. The export switches views using React state; the PRD's route architecture remains the desired technical specification until expressly updated.

### 5.2 Navigation diagram

```mermaid
flowchart TD
  APP["GIG. App shell"] --> HOME["Home"]
  APP --> EXPLORE["Explore"]
  APP --> EVENTS["Events"]
  APP --> GIGS["Gigs"]
  APP --> PROFILE["Profile"]
  HOME --> EXPLORE
  HOME --> URGENT["Urgent requests · extended reference"]
  EXPLORE --> FILTER["Filters · overlay"]
  EXPLORE --> MAP["Schematic map"]
  EXPLORE --> DETAIL["Listing detail"]
  DETAIL --> INQUIRY["Simulated inquiry"]
  EXPLORE --> CREATE["Create/edit listing"]
  EVENTS --> EVENTWIZ["Event wizard · extended reference"]
  EVENTS --> EVENTDETAIL["Event project detail · extended reference"]
  GIGS --> OPPDETAIL["Gig opportunity detail · P1/reference"]
  OPPDETAIL --> APPLY["Application · extended reference"]
  GIGS --> PUBLISH["Publish opportunity · extended reference"]
  PROFILE --> ROLE["Role selection"]
  PROFILE --> EDIT["Edit profile"]
  PROFILE --> SAVED["Favorites"]
  PROFILE --> SYS["GIG. SYSTEM reference"]
```

### 5.3 PRD alignment and distinction

| `product.md` screen | Visual reference in export | Status |
| --- | --- | --- |
| SCR-01 — Landing | `Home` | **[E]** present; export uses editorial hero and mixed content |
| SCR-02 — Role/Profile | `RoleSelection`, `EditProfile`, `Profile` | **[E]** present |
| SCR-03 — Marketplace | `Explore`, `FilterSheet`, `MarketListingCard` | **[E]** present |
| SCR-04 — Map | `CityMap` within Explore | **[E]** present; standalone route [NS] |
| SCR-05 — Detail | `ListingDetails` | **[E]** present |
| SCR-06 — Create/manage listing | `CreateListingScreen` and profile shortcuts | **[E]** present; parity with PRD publication/deactivation requirements to test |
| SCR-07 — Inquiry | `InquiryScreen` | **[E]** present; required no-send confirmation to verify |
| SCR-08 — Offers | Urgent requests / badges / time-sensitive content | **[E]** partial analogous patterns; **[NS]** complete standalone, date-validated discounted-offer gallery |

**[NS]** Original Figma node/frame IDs, screen links and exact prototype transition metadata are not present in the ZIP. Use code identifiers above as actionable references, and add actual Figma URLs only if later supplied.

---

## 6. Key User Flows

### 6.1 Flow A — Organizer discovers and inquires (P0)

| Step | Exported UI | Intended interaction and feedback | PRD trace |
| --- | --- | --- | --- |
| 1 | Home / RoleSelection | Choose to organize events; optionally also offer services; selected cards show red border and check | FR-01; PO01 |
| 2 | Explore | Enter search text; select category chip; inspect result count | FR-04, FR-05; PO02 |
| 3 | FilterSheet | Refine expertise, city, radius, date, availability, price and capacity; apply or reset | FR-06, FR-07; PO02 |
| 4 | MarketListingCard | Compare title, category, area, advertised price, availability | FR-08; PO03 |
| 5 | ListingDetails | Review description, expertise, portfolio and practical suitability | FR-08; PO03 |
| 6 | InquiryScreen | Enter inquiry; receive local-only confirmation | FR-12; PO06 |

**[R]** The confirmation must explicitly state **“Inquiry saved in this browser. Nothing was sent to the provider.”** as required by `product.md`. Display a return-to-listing action and preserve appropriate search context. Avoid implying a confirmed reservation.

### 6.2 Flow B — Musician or DJ publishes a service (P0)

1. **[E]** In `RoleSelection`, select **I offer services** and an appropriate professional role; multi-selection is supported by selected styling and `aria-pressed`.
2. **[E]** In `EditProfile`, enter professional identity, biography, location, skill/genre fields and other relevant attributes.
3. **[E]** Open `CreateListingScreen`; enter category, service details, price, service area and availability.
4. **[R]** Validate mandatory fields before publication and display an unambiguous local-save confirmation; cross-check `FR-03` fields.
5. **[R]** Confirm the newly created fictional listing appears in Explore and that editing/deactivation works according to PRD acceptance criteria.

This is a **two-sided flow**: professional users should also be able to return to Explore and act as buyers without a new account (UN06).

### 6.3 Flow C — Venue operator publishes availability (P1)

1. Select a suitable provider/venue role and open a venue listing.
2. Enter a fictional address/area, capacity, prices, service descriptions, and available dates.
3. Inspect the venue card and marker in `CityMap`; selected markers reveal a bottom preview card.
4. **[R]** For true PRD-compliant last-minute offers, link an original price, discounted price, valid date, price unit and venue availability slot. This linkage is not fully established by the design-only export.
5. Make the offer inspectable from a detail view, without claiming that any venue or price is live.

### 6.4 Additional visual reference flows (beyond baseline MVP)

**[E]** The export also demonstrates event creation with **event details → requirements → budget allocation**; Gigs **opportunity discovery → application**, and urgent-request publication/response, saved listings, and events. These indicate reusable interface patterns for complex flows. **[R]** Do not expand the approved MVP solely to implement these pages; prioritize FR-01–FR-12 and the P1 elements stated in `product.md`.

---

## 7. UI Component Library

### 7.1 Component conventions

- **Names:** Use PascalCase React component names and descriptive Storybook paths (`Discovery/MarketplaceCard`, `Inputs/SearchField`).
- **Props:** Include meaningful user-visible content and control state; avoid components requiring network data.
- **State ownership:** Controlled inputs, selections and overlays receive values/callbacks; persistence remains outside presentational components.
- **Accessibility:** Use native `<button>`, `<input>`, `<label>` and `<fieldset>` where appropriate, with semantic roles and accessible names; never make a non-interactive `<div>` the only click target.
- **Content:** All demonstrations use fictional fixture data; status words describe demo semantics rather than real endorsements.

### 7.2 Component specifications

| Component | Purpose and source reference | Key props / variants | States and accessibility | PRD screens |
| --- | --- | --- | --- | --- |
| `AppHeader` | Fixed `GIG.` wordmark / descriptor (`TopBar`) | Brand text; subtitle | Static landmark `<header>`; correct logo text | All |
| `BottomNavigation` | Five-tab app navigation (`tabs`, `.tabbar`) | Active tab, tabs, onChange | Active marker, icon and text, `aria-current` recommended | All |
| `BackButton` | Return from nested page (`screen-header`, special headers) | onBack, accessible name | Focus, pressed, disabled if necessary; 44px target recommended | SCR-02, SCR-05–07 |
| `PrimaryButton` | CTA (`.button.primary`) | label, onClick, disabled, loading | Default red, hover/pressed darker red, loading, disabled, focus | All |
| `SecondaryButton` | Cancel/back alternative (`.button.secondary`) | label, onClick, disabled | Dark/outlined variants; visible focus | SCR-02, SCR-06–07 |
| `IconButton` | Add, close, favorite, map control | icon, label, selected, onClick | Selected, hover, focus; accessible name mandatory | All relevant |
| `SearchField` | Reusable controlled search (`SearchBar`) | value, onChange, placeholder | Idle, focus, query, clear; labeled beyond placeholder [R] | SCR-03–04 |
| `CategoryChip` | Horizontal category selector (`.chip`) | label, selected | Selected red; `aria-pressed` [R]; keyboard focus | SCR-03–04 |
| `FilterSheet` | Full-height filters overlay (`FilterSheet`) | filters, onApply, onReset, onClose | Open/closed, changed, error, submitted; focus management [R] | SCR-03 |
| `FormField` | Labelled text/select/date/number input | label, value, help, error, required | Default, focus, invalid, disabled; `aria-describedby` [R] | SCR-02, SCR-06–07 |
| `RoleOptionCard` | Multi-select buyer/supplier cards (`RoleSelection`) | title, description, selected | Border and check states; `aria-pressed` visible in export | SCR-02 |
| `ProfessionalRoleChip` | Specific multi-role selections | role, selected | Active red border; `aria-pressed` | SCR-02 |
| `MarketplaceCard` | Image-first listing card (`MarketListingCard`) | title, category, area, price, image, availability, saved | Clickable, favorited, availability; preserve nested-action semantics | SCR-03 |
| `ProviderCard` | Featured providers (`ProviderCard`) | title, type, location, price, badge, image | Default / saved where supported | SCR-01, SCR-03 |
| `OpportunityCard` | Compact gig/paid-work listing (`OpportunityCard`) | title, pay, date, role, urgency | Default, urgent, saved; P1/reference only | P1 |
| `VenueCard` | Venue listing information | location, capacity, price, date | Availability present/absent; list equivalent to map [R] | SCR-03–05 |
| `AvailabilityBadge` | Disclose date status (`market-availability`, badges) | status, date | Text plus style; fictional label; no automatic live assumption | SCR-04–05 |
| `OfferBadge` | Signal time-limited price/slot | date, price unit, old/new values | Valid/expired; full offer context required [R] | SCR-05, SCR-08 |
| `SaveButton` | Favoriting listings (`BookmarkButton`) | id, saved, onToggle | `aria-pressed` [R], saved/unsaved, event isolation | SCR-03–05 |
| `MapCanvas` | Local SVG schematic (`CityMap`) | points, filters, selectedId, onSelect | Marker focus/selection; list equivalent [R] | SCR-04 |
| `MapMarker` | Map point (`.map-pin`) | point, selected, onSelect | Selected red circle, accessible venue name [R] | SCR-04 |
| `MapPreviewCard` | Selected marker detail (`.map-preview`) | venue summary, onOpen, onSave | Selected/none; accessible label and action | SCR-04 |
| `ListingDetail` | Provider/venue service information (`ListingDetails`) | listing, owned, onInquiry | Owner action vs buyer action; media, price, availability | SCR-05 |
| `CreateListingForm` | Add/edit listing (`CreateListingScreen`) | draft, onChange, onSubmit | New/edit, validation error, saved, cancel | SCR-06 |
| `InquiryForm` | Simulated inquiry (`InquiryScreen`) | listing, fields, onSubmit | Default, invalid, local success, back | SCR-07 |
| `EmptyState` | Zero results/empty personal content (`EmptyState`) | title, description, action | Clear next step; semantic heading | SCR-03, others |
| `FeedbackBanner` | Error/success/loading and warnings (`ds-state-grid`) | tone, title, message | Text/icon + state; accessible live-region [R] | All |
| `Sheet` / `Modal` | Filter, edit, complex process overlays | open, title, close, children | Close, escape, focus trap, restored focus [R] | SCR-03, SCR-06–07 |
| `ProgressStepper` | Multi-step creation (`wizard-progress`) | step, total, labels | Active/done; announce progress [R] | Extended reference |
| `BudgetSummary` | Total/allocated/remaining (`ds-budget`) | amounts, overBudget | Normal / over budget; not core AI feature | Extended reference |
| `ProfileHeader` | Cover, avatar, identity (`Profile`) | photo, name, role, location, bio | Fallback images [R], alt text | SCR-02 |
| `PortfolioGallery` | Media examples (`portfolio-carousel`) | assets, titles | Horizontal scroll, media fallback, focus | SCR-02/05 as relevant |

### 7.3 Component state contract

**[E]** The in-app reference explicitly shows primary button **default**, **pressed**, **secondary**, **disabled**, **loading**, **success**, **error**; chips **selected** and **disabled**; a field with **invalid** red border and help text; **active** tabs and map pins; **empty** and **confirmation** cards. **[R]** Storybook shall additionally cover keyboard focus, `aria-pressed` correctness, error announcements, loading announcements, offline assets and responsive examples.

### 7.4 Listing information rules

**[R]** Each listing component should preserve a stable display order: **category and name → location/service area → advertised starting price with unit → date-specific availability where known → action**. The source sometimes displays generic **“FROM £350”**; the PRD's `AC-04` requires price units or “Request quote.” A visually attractive card must not override this accuracy requirement.

**[R]** Show **fictional/demo** labeling where results might otherwise be mistaken for real providers. A badge labeled **VERIFIED** or a review star count in a fictional prototype must be explicitly marked demo or removed from production-facing default stories.

---

## 8. Storybook Specification

### 8.1 Role, stack, and status

**Storybook is a required coursework deliverable.** A standalone built-in **`DesignSystemScreen` [E]** demonstrates UI patterns but is **not Storybook**. The supplied `package.json` has **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS 4** but contains **no Storybook dependency or `.storybook` configuration**. Thus **[NS] Storybook was not implemented in the original Figma export**. A separate React/Vite Storybook implementation is now supplied in `storybook-config/` and `stories/`; runtime validation is still pending. See the implementation addendum below and [`STORYBOOK.md`](STORYBOOK.md).

**[R]** Add a version-compatible **Storybook for React + Vite** installation to the final repository. Use the same locally bundled fonts, icons and CSS tokens as the prototype. Storybook runs locally as a development tool; the deployed prototype must not require any external API. Avoid assuming a particular Storybook major version without checking package compatibility when implementing.

### 8.2 Recommended folder structure

```text
GIG/
├── .storybook/
│   ├── main.ts                 # Story discovery and Vite integration
│   └── preview.ts              # Shared styles, backgrounds, viewport config
├── src/
│   ├── components/
│   │   ├── navigation/
│   │   │   ├── AppHeader.tsx
│   │   │   ├── BottomNavigation.tsx
│   │   │   └── BottomNavigation.stories.tsx
│   │   ├── inputs/
│   │   │   ├── SearchField.tsx
│   │   │   ├── SearchField.stories.tsx
│   │   │   ├── CategoryChip.tsx
│   │   │   └── CategoryChip.stories.tsx
│   │   ├── discovery/
│   │   │   ├── MarketplaceCard.tsx
│   │   │   ├── MarketplaceCard.stories.tsx
│   │   │   ├── MapMarker.tsx
│   │   │   └── MapMarker.stories.tsx
│   │   ├── feedback/
│   │   │   ├── EmptyState.tsx
│   │   │   ├── FeedbackBanner.tsx
│   │   │   └── FeedbackBanner.stories.tsx
│   │   └── actions/
│   │       ├── PrimaryButton.tsx
│   │       └── PrimaryButton.stories.tsx
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   └── fixtures/
│       └── storyFixtures.ts    # Fictional local-only story content
├── design.md
└── package.json
```

**Important:** This is a **recommended refactor path**, not the exported ZIP's current folder layout. The actual export currently concentrates many screens/components in `src/App.tsx` and global styles in `src/index.css`. Do not present the proposed folder tree as already implemented.

### 8.3 Naming conventions and authoring rules

- Story IDs follow `Category/Component`, e.g., `Discovery/MarketplaceCard`, `Navigation/BottomNavigation`, `Forms/FormField`, `Feedback/EmptyState`.
- Name story exports `Default`, `Selected`, `Disabled`, `Loading`, `Invalid`, `Empty`, `Mobile` or other meaningful variants.
- Use **typed props** and metadata (`Meta`, `StoryObj`) for stories; avoid undocumented imperative setup.
- Use deterministic, fictional fixtures; never call a live provider, map, authentication, media or data endpoint.
- Prefer one canonical component source; reference its variants rather than duplicating markup for Storybook.
- Controls can manipulate supported props; stories for interactive filters should include meaningful assertions or interaction tests when practical.
- Every story should be understandable without navigating the full application or signing in.

### 8.4 Storybook coverage matrix

Legend: **[E]** variant/visual shown in the design export; **[R]** recommended implementation/test coverage.

| Component | Required default story | Additional stories | Interaction / accessibility checks |
| --- | --- | --- | --- |
| `AppHeader` | Standard `GIG.` chrome [E] | Compact/long subtitle [R] | Brand label as text; landmark semantics [R] |
| `BottomNavigation` | Home active [E] | Explore active [E]; each tab active [R] | Current-page label, keyboard/tab sequence [R] |
| `PrimaryButton` | Default [E] | Pressed [E], Disabled [E], Loading [E], Success [E], Error [E] | Focus visible, non-color state, disabled semantics [R] |
| `SecondaryButton` | Standard [E] | Disabled and focus [R] | Contrast and keyboard handling [R] |
| `IconButton` | Default [E] | Selected Favorite [E], Disabled [R] | Accessible name, 44px target, `aria-pressed` [R] |
| `SearchField` | Empty [E] | Filled [R], Focus [R], Clear [R] | Label or accessible name beyond placeholder [R] |
| `CategoryChip` | Default [E] | Selected [E], Disabled [E], Keyboard focus [R] | Expose selection state [R] |
| `FormField` | Default input [E] | Focus [E], Error [E], Disabled [R], Date/Select [E] | Label/description linkage, `aria-invalid` [R] |
| `RoleOptionCard` | Unselected [E] | Selected [E], Multi-role [E] | `aria-pressed` selection [E], keyboard activation [R] |
| `FilterSheet` | Closed / open [E] | Applied filters [E], Reset [E], Validation [R] | Focus trapped/returned; ESC support [R] |
| `MarketplaceCard` | Provider with image [E] | Available [E], Saved [E], No image [R], Price unit [R] | Card action and bookmark separately operable [R] |
| `ProviderCard` | Featured person [E] | Venue/service version [E], No media [R] | Meaningful content/alt semantics [R] |
| `OpportunityCard` | Standard opportunity [E] | Urgent [E], Saved [E], Expired [R] | Clear time and pricing labels [R] |
| `AvailabilityBadge` | Available [E] | Unavailable / unknown [R], Date-specific [R] | Status expressed in text, not color only [R] |
| `OfferBadge` | Urgent-style label [E] | Reduced price/date [R], Expired [R] | Old and new values are comparable [R] |
| `MapMarker` | Default pin [E] | Selected [E], Focus [R] | Venue name, activation and list alternative [R] |
| `MapPreviewCard` | Selected venue [E] | No selection [R], Saved [R] | Focus order, long title truncation [R] |
| `InquiryForm` | Empty [E] | Invalid [R], Completed [R], Local confirmation [R] | No-send disclaimer; errors identified [R] |
| `EmptyState` | No results [E] | No saved items [E], CTA variant [R] | Understandable next action [R] |
| `FeedbackBanner` | Success [E] | Error [E], Loading [E], Info [R] | Accessible live announcement [R] |
| `ProfileHeader` | Professional identity [E] | Missing photo [R], Multiple roles [R] | Heading order and alt text [R] |
| `ProgressStepper` | Step 2 of 3 [E] | Step 1/3, complete/error [R] | Progress described in text [R] |
| `BudgetSummary` | Balanced [E] | Over budget [E] | Explicit amount and warning; extended scope only |
| `Sheet` / `Modal` | Filter sheet [E] | Confirmation/closing [R] | Dialog role, focus return, scrolling [R] |

### 8.5 Sample implementation-level story contract

**[R]** The following illustrates the expected Storybook authoring style; it is not evidence that this file already exists:

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { PrimaryButton } from './PrimaryButton';

const meta = {
  title: 'Actions/PrimaryButton',
  component: PrimaryButton,
  tags: ['autodocs'],
  args: { children: 'EXPLORE SERVICES' },
} satisfies Meta<typeof PrimaryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };
```

### 8.6 Storybook quality gates

**[R]** A component is considered documented when its stories: (1) render with local assets, (2) apply the documented GIG colors and typography, (3) show relevant states, (4) have readable labels and visible keyboard focus, (5) handle a reduced-motion preference where animated, and (6) have no console errors. Automated accessibility checks should be added where tooling allows; passing automated checks does not replace manual keyboard and screen-reader review.

---

### 8.7 Implementation addendum — 11 December 2026

The coursework repository now includes a React/Vite Storybook source implementation covering all 24 component families in §8.4 plus foundations and the schematic map. There are 26 story groups and 84 authored stories, including nine `play` interaction scenarios. The original application CSS is reused; existing exported components are rendered directly when possible. Patterns that were inline in the original design-system screen are isolated in `stories/patterns.tsx` for review, not represented as fully refactored production components.

The actual configuration uses `storybook-config/` and `stories/` rather than the recommended refactor tree in §8.2. Run `pnpm install --no-frozen-lockfile`, `pnpm storybook` and `pnpm build-storybook` from the repository root. See [`STORYBOOK.md`](STORYBOOK.md) for the exact coverage map and verification instructions. Storybook uses fictional fixtures, original local SVG placeholders and locally installed Inter font assets; these substitutions apply to Storybook only and do not alter the Figma application's media. Syntax parsing has been checked; package installation, browser rendering, accessibility and interaction outcomes remain unverified.

---

## 9. Page-Level Design Specifications

**Reference scheme:** `SCR-xx` identifies an approved `product.md` screen. **Export reference** names the actual `src/App.tsx` component. **Exact editable Figma frame URL: [NS].** Desktop/tablet page designs are not present in the code export; all screen composition below is **mobile-first** unless stated otherwise.

### 9.1 SCR-01 — Home / Landing (`Home`)

- **Purpose:** Introduce the service network and direct participants toward discovery or event-creation actions.
- **Primary users:** All user types, especially first-time visitors.
- **[E] Layout:** Fixed `GIG.` header, image-led grayscale hero with dark overlay, oversized typography, a red eyebrow line, two contrasting hero actions, a search section, horizontal featured-provider cards, event/gig content sections, bottom navigation.
- **[E] Components:** `AppHeader`, hero, `PrimaryButton`, `SecondaryButton`, `SearchBar`, category chips, `ProviderCard`, `ListingRow`, bottom navigation.
- **Primary action:** Begin discovery. **Secondary:** Event creation or category-specific entry where visible.
- **Information hierarchy:** Core proposition → search/CTA → featured people/services → secondary content.
- **Trace:** SCR-01; FR-01 and FR-04; UN01, UN04, UN06; PO01–PO02.
- **[R]** Make **Find** and **Offer** routes distinctly reachable; label all sample content fictional.

### 9.2 SCR-02 — Role selection (`RoleSelection`)

- **Purpose:** Establish whether a user organizes events, offers services, or both, followed by professional roles.
- **Primary users:** All new users; multi-role professionals particularly important.
- **[E] Layout:** Numbered step indicator `01 / 02`, large headline, two stacked large role cards, two-column profession selection cards, disabled Continue action until minimum selections exist, local-device note.
- **[E] States:** `aria-pressed` on selected buttons, selected red border/background, check controls, disabled Continue.
- **Primary action:** Continue to profile entry.
- **Trace:** SCR-02; FR-01; UN04, UN06; PO01.
- **[R]** Keep role labels independent from account identity and allow later edits.

### 9.3 SCR-02 — Profile editing (`EditProfile`)

- **Purpose:** Capture role-relevant public-profile data in the local prototype.
- **[E] Layout:** Back control, page title, dark stacked labeled fields, paired inputs for some attributes, role chips, red Save action.
- **[E] Styles:** Inputs approximately `49px` high with `#1C1C1C` fill; red focus border; compact uppercase field labels.
- **Primary action:** Save profile locally.
- **Trace:** FR-02; PO01.
- **[R]** Distinguish validation errors from save confirmation, preserve edits when navigating back.

### 9.4 SCR-02 — Public/professional profile (`Profile`)

- **Purpose:** Communicate identity, services, skills, background, and portfolio information.
- **[E] Layout:** Large grayscale cover, overlapping circular avatar, name and status, bio, action row, metrics/skill sections, media galleries, selected work and example reviews, bottom tabs.
- **Information hierarchy:** Identity → role/location → expertise → examples → relevant action.
- **[R]** Reviews and “verified” claims in fictional data must not imply genuine independent validation; use demo labeling or exclude them until supported by a real system.
- **Trace:** SCR-02, SCR-05 as appropriate; FR-02, FR-08.

### 9.5 SCR-03 — Explore marketplace (`Explore`)

- **Purpose:** Discover musicians, venues, and event services in one searchable list.
- **[E] Layout:** Editorial headline **EXPLORE THE SCENE.**, Create Listing icon, **List / Map** control, search, horizontally scrolling category chips, Filter action with active count, fictional listing count, image-first cards, empty-results panel.
- **Primary action:** Inspect listing. Secondary actions: filter, switch to map, save listing, create listing.
- **[E] State:** `Explore` stores list/map selection and category/search preferences locally.
- **[R]** Keep result count and cards in sync with the active filters. Clarify advertised price basis and demo status.
- **Trace:** SCR-03; FR-04–FR-07; UN01–UN03; PO02–PO03.

### 9.6 SCR-03 — Advanced filtering (`FilterSheet`)

- **Purpose:** Refine the local listing catalog.
- **[E] Layout:** Fullscreen dark overlay/sheet, top close/back control, page title, Reset action, category button grid, labeled Expertise, City, Travel Radius, Event Date, Availability, Maximum Budget and Minimum Venue Capacity, fixed Show Results footer.
- **Primary action:** Apply filters. Secondary: Reset/Close.
- **[R]** For date filtering, PRD requires explicit matching fictional availability slots; the export's current date comparison should not be treated as validated date-match logic.
- **Trace:** SCR-03; FR-05–FR-07; AC-03–AC-05.

### 9.7 SCR-04 — Schematic map (`CityMap`)

- **Purpose:** Identify geographically relevant venues/services and inspect individual points.
- **[E] Layout:** Dark SVG city diagram with drawn streets and labels, search strip, category row, List/Map control, red map markers, selected-marker highlight, bottom venue preview card and bookmark action.
- **Primary action:** Select marker → inspect venue card → open detail. Secondary: switch to List.
- **[R]** Ensure the map and result list derive from the same filtered data; accessible keyboard/list equivalent is mandatory. Do not portray the sketch as real cartographic or live availability data.
- **Trace:** SCR-04; FR-09–FR-10; UN02, UN05; PO04.

### 9.8 SCR-05 — Provider / venue listing detail (`ListingDetails`)

- **Purpose:** Help an organizer judge suitability before asking for more information.
- **[E] Layout:** Large visual header, back and save actions, listing identity, category/location, price, description, expertise and portfolio where present, inquiry CTA. Owner controls are displayed contextually for owned listings.
- **Primary action:** Send inquiry. Secondary: save, back, owner edit/delete where relevant.
- **[R]** Display service scope, price unit, date availability and any last-minute pricing in an explicit and consistent way. Do not treat “available” badges as confirmed bookings.
- **Trace:** SCR-05; FR-08–FR-09, FR-11; PO03–PO05.

### 9.9 SCR-06 — Create/edit listing (`CreateListingScreen`)

- **Purpose:** Publish a fictional service or venue that appears in the local marketplace.
- **[E] Layout:** Form with title/category/service attributes, location and pricing data, availability, save/back controls; edited listings reuse the same screen.
- **Primary action:** Save or publish a local listing.
- **[R]** Validate essential fields, preserve data types, identify fictional price units, and test published/deactivated states according to `FR-03` and `AC-02`.
- **Trace:** SCR-06; FR-03; UN04, UN06; PO01.

### 9.10 SCR-07 — Inquiry screen (`InquiryScreen`)

- **Purpose:** Provide a visible next step after evaluating a listing.
- **[E] Layout:** Dedicated inquiry view with listing context, entry form, back action and completion handling.
- **Primary action:** Submit a simulated inquiry.
- **[R]** Provide field validation and the exact PRD-appropriate success message: **“Inquiry saved in this browser. Nothing was sent to the provider.”**; make the local-only nature of the action unmistakable.
- **Trace:** SCR-07; FR-12; PO06.

### 9.11 SCR-08 — Last-minute offers (partial reference only)

- **[E]** Time sensitivity is visible through **URGENT** badges, urgent-request screens and other deadline treatments.
- **[NS]** A complete standalone **discounted venue-date offers** screen, consistently showing original price, reduced price, applicable unit, linked date and slot validation, cannot be established from the export alone.
- **[R]** When implemented as P1, reuse the marketplace card and detail visual language; show expiry, available date, original and discounted amounts, and clear demo context.
- **Trace:** SCR-08; FR-11; PO05.

### 9.12 Extended/reference views in the Figma export

These screens provide useful patterns but **must not silently expand the initial PRD scope**:

| Export component | Observed layout/purpose | MVP status |
| --- | --- | --- |
| `Events` | Upcoming/My Events/Saved tabs; event/project cards | Extended reference |
| `EventProjectDetail` | Event requirements, budget and related items | Extended reference |
| `CreateEventWizard` | Three-step event details, requirements and budget allocation with progress, validation and completion | Extended reference |
| `Gigs` | Find Gigs/My Applications/Manage tabs, opportunity search and cards | P1 opportunities plus extended application lifecycle |
| `OpportunityDetails` | Gig brief/requirements and application entry | Extended reference |
| `ApplicationScreen` | Gig application form and confirmation | Extended reference |
| `PublishOpportunityScreen` | Create opportunity posting | Extended reference |
| `UrgentRequestsHub` | Last-minute personnel help requests, responses and selection | Extended reference; not equivalent to discounted venue inventory |
| `UrgentRequestForm`, `UrgentResponseScreen` | Request and response forms | Extended reference |
| `FavoritesScreen` | Saved content list | Extended reference |
| `TrendingScreen` | Trending listing groups | Extended reference |
| `DesignSystemScreen` | Color, type, chrome, search, button, cards, portfolio, wizard, map, states and accessibility reference | Visual guide, not Storybook |

### 9.13 Cross-screen feedback and responsive notes

**[E]** All views share the same fixed header and persistent tab bar, with nested view-specific back controls. The entire app sits in a phone-width shell, even on larger viewports. Forms and maps use dedicated scroll/overlay regions. **[R]** Ensure overlays do not obscure controls and that preserving user input works across close/back transitions. No independent desktop information architecture has been supplied.

---

## 10. Responsive Design

### 10.1 Observed behavior

**[E]** The export is explicitly **mobile-first**, designed around a **390 × 844 reference** and capped at **480px width**:

| Viewport | Observed behavior |
| --- | --- |
| `≤350px` | Hero headline shrinks; hero actions and provider grid can collapse to a single column |
| `≤599px` | Form controls are forced to `16px` to prevent small-text mobile input issues |
| `≥600px` | The mobile application remains centered as a framed `max-width: 480px` panel, with shadow and border; this is not a desktop redesign |
| Device with notches/home indicators | Header and bottom spacing reference `env(safe-area-inset-top/bottom)` |

**[NS]** No distinct tablet or wide desktop composition, desktop sidebar, desktop navigation bar, or responsive Figma layer variants were provided.

### 10.2 Recommended adaptation rules

- **[R] Mobile:** Keep bottom navigation; show filters as a full-screen sheet; horizontally scroll category chips and portfolio cards; preserve explicit list alternative for map.
- **[R] Tablet:** Until a specific approved tablet design exists, preserve the mobile shell rather than improvising new layouts. If full-width tablet design is required, define it in Figma first.
- **[R] Desktop:** Same rule: a centered mobile-shell demonstration is the documented export behavior. Do not invent a desktop dashboard or new navigation model in implementation without revising the visual source and Skeleton specification.
- **[R] Reduced motion:** Keep transitions optional and short; respect `prefers-reduced-motion`.
- **[R] Data density:** Preserve readable text and touch targets even where exported compacts are visually dense.

---

## 11. Accessibility & Usability

### 11.1 Observed provisions

**[E]** The export includes several accessibility-oriented decisions: visible field labels on major forms, `aria-label` on some icon buttons, `aria-pressed` in role selection, red selected/focus control borders, safe-area clearance, keyboard handling on some clickable cards, a list alternative to map, and `prefers-reduced-motion` styles. The **GIG. SYSTEM** reference explicitly lists **44 × 44px minimum touch targets**, visible labels, high-contrast controls, persistent focus/selected states and safe-area handling as quality goals.

### 11.2 Gaps and recommended corrections

| Issue | Evidence/status | Required recommendation |
| --- | --- | --- |
| Very small body/meta text | **[E]** Many components use `6–10px` | **[R]** Raise functional text sizes, check zoom/reflow and readability. |
| Insufficient subdued-text contrast possible | **[E]** `#555`, `#666`, `#777` on near-black backgrounds | **[R]** Test WCAG contrast for each text size/weight; adjust only with approved token updates. |
| Input identification | **[E]** Placeholder-only search fields in some screens | **[R]** Add an accessible name or visible label independent of placeholder. |
| Custom clickable card | **[E]** Marketplace card uses `role="link"` and keyboard handlers | **[R]** Prefer semantic link/button for main action, keeping favorite action separate and preventing nested interactive conflicts. |
| Overlay focus behavior | **[NS]** Focus trapping/restoration not established | **[R]** Apply dialog semantics, Escape close and focus restoration. |
| State not conveyed by color alone | **[E]** Active-red backgrounds supplemented by text in some patterns | **[R]** Require selected labels, check icons, `aria-pressed` or visible explanatory status. |
| Status truthfulness | **[E]** “VERIFIED” badges and example reviews exist | **[R]** Remove or clearly mark as fictional; never simulate verified real credentials. |
| Map and non-visual parity | **[E]** List/Map toggle exists | **[R]** Every pin should have a named keyboard-operable equivalent and same filtered items as list. |
| Form error feedback | **[E]** Red invalid border/helper sample in gallery | **[R]** Tie messages to fields via `aria-describedby`; focus first invalid field on submit. |
| Inquiry meaning | **[E]** Inquiry view exists | **[R]** Announce local-only success; never imply delivery, payment or confirmed booking. |
| Color and imagery loading | **[E]** Remote images/font are currently used | **[R]** Bundle locally; show stable placeholders on missing media; preserve layout. |
| Icon-only controls | **[E]** Many controls include accessible labels | **[R]** Audit every icon button; minimum 44px pointer target where possible. |

### 11.3 Usability validation tasks

**[R]** In a small qualitative test, ask representative users to complete these tasks without hints: select dual roles, locate a fictional DJ in a specified area, filter a venue by date and maximum price, inspect a selected map marker, create a fictional listing, and submit an inquiry while correctly understanding that it has **not** been sent. Record completion, errors, observed confusion and participant quotes in `evidence.md` without inventing findings.

---

## 12. Design Implementation Guidelines

### 12.1 Architecture consistency

`architecture.md` recommends React, TypeScript, Vite, Tailwind, typed local data, localStorage, a local SVG map, and Storybook. **[E]** The exported source already contains React 19, TypeScript, Vite 8, Tailwind CSS 4 integration, CSS styles and localStorage helpers. **[NS]** Storybook, React Router, Vitest and a modular component folder structure are not shown as installed in the ZIP.

**[R]** Respect the product-approved architecture when converting the Figma Make export into the assignment prototype. The export's monolithic `src/App.tsx` and in-memory view switching may be retained temporarily for fidelity but should not be mistaken for the final architecture described in the PRD.

### 12.2 Token and component workflow

1. **Inventory [E]:** Collect the actual classes, CSS values, exported components, and states from `src/App.tsx` and `src/index.css`.
2. **Define tokens [R]:** Move the authoritative visual values into `src/styles/tokens.css`, preserving the observed palette, and have both application and Storybook import it.
3. **Extract components [R]:** Start with `PrimaryButton`, `SearchField`, `CategoryChip`, `MarketplaceCard`, `BottomNavigation`, `FilterSheet`, `MapMarker`, `EmptyState` and `RoleOptionCard`.
4. **Document states [R]:** Write colocated `.stories.tsx` for each extracted component; use local fictional fixtures.
5. **Implement P0 first [R]:** Role/profile, listing creation, marketplace, filters, detail, local inquiry. Map/offers follow if feasible.
6. **Validate [R]:** Compare component output with the exported UI and ensure PRD acceptance criteria remain satisfied.
7. **Review changes [R]:** When visual changes are approved, update Figma, tokens, stories, the design specification and Skeleton mapping together.

### 12.3 Screen-to-component handoff

| UI reference | Recommended reusable component(s) | Core PRD requirement |
| --- | --- | --- |
| `Home` | `AppHeader`, `PrimaryButton`, `ProviderCard`, `SearchField` | FR-01, FR-04 |
| `RoleSelection` / `EditProfile` | `RoleOptionCard`, `FormField`, `PrimaryButton` | FR-01, FR-02 |
| `Explore` | `SearchField`, `CategoryChip`, `FilterSheet`, `MarketplaceCard` | FR-04–FR-07 |
| `CityMap` | `MapCanvas`, `MapMarker`, `MapPreviewCard` | FR-09–FR-10 |
| `ListingDetails` | `ListingDetail`, `AvailabilityBadge`, `OfferBadge`, `SaveButton` | FR-08–FR-11 |
| `CreateListingScreen` | `CreateListingForm`, `FormField`, `FeedbackBanner` | FR-03 |
| `InquiryScreen` | `InquiryForm`, `FormField`, `FeedbackBanner` | FR-12 |
| `DesignSystemScreen` | Storybook stories for individual components | `design.md` assignment requirement |

### 12.4 Figma references and traceability

For each screen/component, retain a mapping between **GIG name**, **exported code component**, **PRD screen ID**, **functional requirement**, **Storybook story** and eventually **actual Figma URL**. The supplied ZIP currently supports the first five fields but **not editable Figma layer URLs**. Do not invent them. When the actual Figma file is available, append frame links without replacing existing PRD text.

### 12.5 Data/content standards

- Use only fictional, locally stored sample listings, offers, availability, opportunities, and inquiries.
- Avoid real provider names, real reviews, external user accounts, or claims of actual verification.
- Keep price currencies and units consistent within the final approved pilot dataset. The export is UK/GBP-focused; the existing strategy proposed Berlin/Germany. This is an **unresolved product choice**, not a visual token.
- Reference source assets from `public/` or other local bundled paths. Do not rely on remote photos or Google-hosted fonts during prototype runtime.
- Make the **local-only / not sent** nature of inquiries visible and explicit.

---

## 13. Future Design Extensions

These are **[R] future possibilities**, not implemented or approved first-MVP requirements:

| Extension | Possible design needs | Why deferred |
| --- | --- | --- |
| Verified supplier profiles | Verification workflow, document states, trust marks | Requires real verification and data integrity |
| Real messaging | Inbox, read states, abuse prevention and notifications | Requires service infrastructure/API |
| Booking and payments | Quote acceptance, contracts, deposits, receipts | Requires authenticated transactions |
| Real-time calendar availability | Calendar sync, conflict resolution, timezone handling | Requires live data and integration |
| Ratings and reviews | Review creation, moderation, provenance | Cannot honestly populate with fictional testimonials as real proof |
| Richer gig applications | Applicant status, employer review, notifications | Export has a visual prototype; out of P0 scope |
| Full event dashboards/budget tools | Project collaboration and multi-user permissions | Export has reference patterns; outside focused marketplace P0 |
| Promoted last-minute inventory | Expiry rules, pricing comparison, disclosure | Needs validated marketplace economics and live availability |
| Full tablet/desktop interface | New responsive frames, navigation adaptations, grids | Not defined by the current mobile-first export |

---

## 14. Source Alignment, Risks & Acceptance Checklist

### 14.1 Document-to-design reconciliation

| Topic | Approved source | Observed export | Required treatment |
| --- | --- | --- | --- |
| **Brand name** | Team approved **GIG** | `GIG.` wordmark | Use **GIG** in new documents; do not silently rewrite older files. |
| **Pilot geography/currency** | `strategy.md` / `product.md` propose **Berlin/EUR** | **UK / GBP** sample data and header | **Conflict; decision required before final dataset**, not a design-system correction. |
| **Platforms** | Functional **web technology** prototype | Mobile-first web shell, max `480px` | Valid web implementation style; no independent desktop design supplied. |
| **Navigation** | PRD proposes Explore, Map, Offers, My Listings/Profile and distinct Find/Offer | Five tabs: Home, Explore, Events, Gigs, Profile | Maintain visual reference, but do not claim full PRD sitemap and app navigation are identical. |
| **Routes** | `architecture.md` recommends React Router and URLs | `App.tsx` uses React state view switching | Architectural difference; implementation decision pending. |
| **Map** | Offline SVG with synchronized filtered listings | Local SVG city map and map markers | Visual match; data consistency and filter linkage still need validation. |
| **Offers** | Discounted date-specific availability (P1) | Urgency/last-minute request patterns | Related but not equivalent; fully linked price/date discount remains unconfirmed. |
| **Opportunities** | Optional limited fictional opportunity briefs (P1) | Full apply/manage lifecycle in Gigs | Treat as extended visual reference, not approved P0. |
| **Reviews / Verified** | Fictional data only, no real reputation | Demo review cards and VERFIED-style badges | Label clearly as demo or omit unsupported credibility claims. |
| **External services** | No APIs / no real data | Unsplash photos and Google-hosted Inter font URLs | **Must replace remote asset/font dependencies** for offline/API-free runtime. |
| **Storybook** | Mandatory in `design.md` assignment | Original built-in design-system screen; separate Storybook source now supplied | Verify installation, build and browser interaction results. |
| **User research** | `evidence.md` labels insights as hypotheses | Design presents assumed use cases | Do not represent design examples as interview evidence or measured outcomes. |

### 14.2 Final acceptance checklist

Use this checklist during design-to-development handoff; unchecked items should not be reported as completed:

- [x] GIG design-export reference identified (`src/App.tsx`, `src/index.css` and GIG. SYSTEM screen).
- [x] Observed color values, typography, mobile shell, tabs, search/filter, cards, profile and map patterns documented.
- [x] Product traceability mapped to UN/PO/FR/SCR identifiers from existing documents.
- [x] Source conflicts and unvalidated extensions documented explicitly.
- [ ] Team has approved final pilot location/currency (Berlin/EUR versus UK/GBP).
- [ ] Final prototype bundles all image and font assets locally and uses fictional data only.
- [ ] A working **Storybook** installation and requisite stories are present in the repository.
- [ ] Accessibility fixes for text size, focus, labels, overlays and map keyboard access are tested.
- [ ] P0 user journeys pass their acceptance criteria without external APIs or live transactions.
- [ ] The existing `product.md` receives its Skeleton section based on this design **without modifying Strategy, Scope, or Structure**.
- [ ] Team has inspected the final UI against the original Figma design and confirmed any missing frame links.

### 14.3 Implementation priority

1. **Documentation complete:** this `design.md` specifies the export-observed design and needed Storybook coverage.
2. **Required code work:** validate the supplied Storybook stories; remove remaining remote assets from the application and continue modularizing presentational components as needed.
3. **Required PRD work:** append Skeleton to the existing `product.md`, based on actual mobile screen structure, preserving preceding content exactly.
4. **Required validation:** test accessibility, fictional date/currency clarity, local-only inquiries, filter/map coherence and no-API compliance.

---

*Documentation provenance: GIG APP Figma Make export and supplied ESCP project documents, reviewed 5 November 2026. Export-based descriptions are identified as such; proposed design-system changes remain recommendations until accepted by the team. No original Figma frame IDs or native design-token exports were available in the supplied archive.*
