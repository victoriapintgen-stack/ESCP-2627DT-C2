# EventGrid — Technology Stack & System Architecture

> **Document:** `architecture.md`  
> **Project:** EventGrid (working name)  
> **Course:** Digital Transformation — ESCP Business School  
> **Version:** 1.0 — 5 November 2026  
> **Status:** Proposed implementation architecture for the 11:00–12:15 workshop milestone; no implementation is claimed  
> **Related:** [`evidence.md`](evidence.md) · [`strategy.md`](strategy.md) · [`product.md`](product.md) · [`design.md`](design.md) (next design milestone)

## Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Technology Stack](#2-technology-stack)
3. [System Architecture](#3-system-architecture)
4. [User Roles & Permissions](#4-user-roles--permissions)
5. [Data Model](#5-data-model)
6. [Core Functional Architecture](#6-core-functional-architecture)
7. [Data Management](#7-data-management)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [Project Folder Structure](#9-project-folder-structure)
10. [Development & Testing](#10-development--testing)
11. [Constraints, Risks & Future Scalability](#11-constraints-risks--future-scalability)
12. [Decision Log & Traceability](#12-decision-log--traceability)

---

## 1. Architecture Overview

### 1.1 Purpose and scope

This document specifies an implementable architecture for an **API-free, browser-based EventGrid prototype**. It describes how a fictional multi-sided event-industry marketplace can support users who offer and search for event services. The scope derives from [`strategy.md`](strategy.md), especially user needs **UN01–UN06** and product objectives **PO01–PO06**. The functional contract and interaction flows are defined in [`product.md`](product.md).

The prototype demonstrates **discovery → evaluation → simulated inquiry** and a complementary **create profile → publish listing → become discoverable** supplier journey. It is not a real booking system, a working social network, or a production marketplace.

### 1.2 Architectural goals

- Deliver a functioning web application that can be developed and demonstrated through agentic coding.
- Support **musicians/DJs, event managers, service providers, venue operators, and private organizers** in overlapping roles.
- Provide understandable search results using **category, city/area, indicative radius, date, expertise, price, and venue capacity**.
- Present a synchronized **list and locally rendered schematic map** without an external mapping API.
- Support fictional availability and genuinely interactive last-minute-offer scenarios.
- Keep the implementation small, testable, transparent, and suitable for a GitHub repository.
- Exclude external APIs, live third-party services, real customer profiles, real availability, payment, and real authentication, as required by the course brief.

### 1.3 Architectural principles

| Principle | Application to EventGrid |
| --- | --- |
| **Static-first** | A frontend-only React application; no required server or database. |
| **Local, fictional data** | Deterministic seed records, never scraped or fetched user/provider data. |
| **Separated concerns** | Components render UI; services implement filtering; repositories manage browser persistence. |
| **Explicit data types** | TypeScript models distinguish user, profile, role, listing, slot, offer, and inquiry. |
| **Transparent simulation** | Display a persistent **“Demo — fictional listings and availability”** notice. |
| **Single source of truth** | Search and map use the same selector output; offers reference real seed listing and slot IDs. |
| **Progressive scope** | Complete P0 discovery and inquiry before P1 map, offers, and role-switching polish. |
| **Accessibility by design** | Semantic HTML, keyboard support, labeled controls, list equivalent for all map pins. |

### 1.4 Assumptions and decision status

This is a **recommended stack**, not evidence of what has already been installed. The team has not confirmed a coding environment or final visual identity. The architecture therefore proposes a coherent option that the team can accept or revise before implementation. The city **Berlin** is a demonstration setting from the proposed strategy, **not a validated target market**. All example organizations, dates, prices, and positions are fictional.

---

## 2. Technology Stack

### 2.1 Recommended stack

| Layer / concern | Recommended technology | Why it fits the assignment | Status |
| --- | --- | --- | --- |
| Frontend | **React** | Reusable components across profiles, cards, filters, forms, and map/list views | Proposed |
| Language | **TypeScript** | Typed multi-role and listing relationships; fewer inconsistent mock-data fields | Proposed |
| Build & local server | **Vite** | Lightweight frontend tooling and static production build | Proposed |
| Styling | **Tailwind CSS** plus a small token stylesheet | Responsive layouts and centralized design tokens; no design service required | Proposed |
| Routing | **React Router** | Navigable URLs for marketplace, profiles, listings, map, and forms | Proposed |
| UI components | **First-party React components** (accessible primitives; optional local icon package) | Avoids dependency on remote component services and makes Storybook ownership clear | Proposed |
| State management | React Context + hooks for demo session; derived selectors for filters | Sufficient for a small prototype without a server cache | Proposed |
| Persistence | Versioned **localStorage** wrapper | Demonstrates changes across refreshes without an API or database | Proposed |
| Seed data | Typed local fixtures (`.ts` / `.json`) | Guarantees fictional, repeatable examples | Proposed |
| Search | Pure TypeScript selector functions | Testable filtering without hosted search or geocoding | Proposed |
| Map | **Locally rendered interactive SVG** and synthetic location coordinates | Marker interactivity without map tiles, geolocation, or external APIs | Proposed |
| Components documentation | **Storybook for React + Vite** | Meets the required component-library deliverable in `design.md` | Proposed |
| Unit/component testing | **Vitest + React Testing Library** | Fast testing of matching logic and interactive component behavior | Proposed |
| Browser-flow testing | Manual test scripts; optional **Playwright** if time permits | Covers complete flows without excessive infrastructure | Proposed |
| Version control | **Git + GitHub** | Requirement for tracked source and document commits | Required |
| Coding workflow | AI coding agent under human review | Meets the agentic coding requirement; changes reviewed through Git diffs | Required method |

**No runtime external services:** NPM packages may be installed during development, but the running app must not call external map, identity, payment, messaging, AI, or data APIs. Do not reference CDN-hosted fonts, tile servers, remote images, or analytics scripts. Bundle or locally store any visual assets used in the demo.

### 2.2 Deliberately excluded infrastructure

| Not included | Reason |
| --- | --- |
| Supabase, Firebase, PostgreSQL, serverless functions | Not needed for fictional, single-browser prototype state; creates an unnecessary backend or API dependency |
| OAuth, email/password login, real identity | Would require real accounts, credentials, or authentication infrastructure |
| Google Maps, Mapbox, OpenStreetMap tile requests | External runtime APIs/tiles conflict with the course constraint |
| Stripe and booking engines | No real transactions or confirmed availability in MVP |
| Real-time chat, email delivery, calendar sync | Requires messaging infrastructure and/or external integrations |
| AI recommendations / LLM inference | Not essential to the approved marketplace proposition; external AI APIs are excluded |

---

## 3. System Architecture

### 3.1 High-level architecture

```mermaid
flowchart TB
    U[Demo user in browser] --> V[React routes and UI components]
    V --> S[Application state: roles, filters, forms]
    V --> M[Local SVG venue map]
    S --> L[Pure domain logic and selectors]
    M --> L
    L --> R[Local repository / storage adapter]
    R --> F[Bundled fictional seed fixtures]
    R --> B[Versioned browser localStorage]
    L --> V
```

**System boundary:** Everything in the diagram runs in the browser. There is **no network API**, no production database, and no cross-user synchronization. The development/build tools operate locally; the deployed output is static site files.

### 3.2 Layers and responsibilities

| Layer | Responsibility | Example modules |
| --- | --- | --- |
| Presentation | Screen layout, cards, accessible controls, responsive feedback | `pages/ExplorePage.tsx`, `components/ListingCard.tsx` |
| Application state | Active demo profile/role, draft event criteria, filters, form state | `context/DemoSessionContext.tsx`, `hooks/useMarketplaceFilters.ts` |
| Domain services | Search, radius calculations, availability checks, offer eligibility, input validation | `domain/filterListings.ts`, `domain/availability.ts` |
| Repository | Load merged dataset, apply mutations, persist and reset demo records | `data/demoRepository.ts`, `data/storage.ts` |
| Seed data | Fictional accounts, venues, performers, slots, event briefs, and offers | `data/fixtures/*` |
| Map visualization | Render local synthetic points and expose the same result selection as list view | `components/map/SchematicVenueMap.tsx` |

### 3.3 Interaction/data flow

```mermaid
sequenceDiagram
    actor O as Organizer
    participant UI as React UI
    participant Q as Filter selectors
    participant Repo as Demo repository
    participant Store as localStorage
    O->>UI: Select date, category, radius and price
    UI->>Q: Query current merged listings
    Q->>Repo: Read local fixtures plus saved edits
    Repo-->>Q: Fictional listings, slots and offers
    Q-->>UI: Matching listings and venue marker IDs
    UI-->>O: Synchronized list and schematic map
    O->>UI: Open listing and submit inquiry
    UI->>Repo: Validate and save local inquiry
    Repo->>Store: Persist demo inquiry
    Repo-->>UI: Local confirmation and reference
    UI-->>O: “Inquiry saved locally — not sent”
```

**Consistency rule:** Updating the date, radius, or category triggers one search selector that supplies **both** the result cards and the visible map markers. A marker must never represent a venue excluded by the active filters.

### 3.4 Routes

| Route | Main purpose | Product screen ID |
| --- | --- | --- |
| `/` | Platform introduction and primary actions | SCR-01 |
| `/start` | Role selection and demo onboarding | SCR-02 |
| `/profile` | View/edit current fictional profile | SCR-02 |
| `/explore` | Multi-category searchable marketplace | SCR-03 |
| `/map` | Venue discovery with synchronized filters | SCR-04 |
| `/listings/:listingId` | Listing detail, availability and inquiry entry | SCR-05 |
| `/listings/new` | Create a supplier or venue listing | SCR-06 |
| `/my-listings` | Edit or deactivate locally created listings | SCR-06 |
| `/inquiries/new/:listingId` | Simulated inquiry form and confirmation | SCR-07 |
| `/offers` | Time-sensitive offers from the same listing dataset | SCR-08 |

Route changes must not erase unsaved form edits unexpectedly. If a route references an unknown listing, show a clear **Not found** state and a link back to `/explore`.

---

## 4. User Roles & Permissions

### 4.1 Roles are attributes, not separate account systems

A demo **User** has one profile and one or more **RoleAssignments**. Roles describe what the user does; they do not create different authentication systems. A user can switch between **Find services** and **Offer services**.

| Role | Search/inquire | Publish listing | Publish venue | Publish offer | Find opportunities |
| --- | --- | --- | --- | --- | --- |
| Musician / DJ | Yes | Yes: performance | No unless also venue operator | Yes: available date, P1 | Yes: seeded event requests, P1 |
| Event manager | Yes | Yes: management services | No unless also venue operator | Yes, if listing owner, P1 | Yes |
| Service provider | Yes | Yes: equipment/personnel | No unless also venue operator | Yes, if listing owner, P1 | Yes |
| Venue operator | Yes | Yes: ancillary services if also supplier | Yes | Yes: venue date, P1 | Yes |
| Private organizer | Yes | No by default; can add a supplier role | No by default | No by default | May create a local event brief |

The client can apply **UI-level role checks** to prevent confusing actions (for example, offer a role switch before publishing a venue). These are **not security permissions**: without a backend, a browser user could modify the local data. The product must not suggest otherwise.

### 4.2 Ownership and editing rules

- Each listing references exactly one **owner profile**; a profile can own multiple listings.
- Only listings owned by the current demo profile are shown in **My Listings**.
- Editing is a local demonstration controlled by UI checks; no data is shared between devices or users.
- Inquiries reference the requesting profile and target listing; **sending** means *saving an example inquiry in this browser only*.
- A musician who also organizes events can use one account profile to both create service listings and inquire about another provider.

---

## 5. Data Model

### 5.1 Core entities

| Entity | Key fields (TypeScript-level intent) | Relationships / notes |
| --- | --- | --- |
| **User** | `id: string`, `displayName: string`, `createdAt: ISODate` | Fictional local identity; no email/password required |
| **Profile** | `id`, `userId`, `headline`, `bio`, `baseAreaId`, `skills: string[]`, `portfolioAssets: string[]` | Exactly one per demo user; can offer and seek |
| **RoleAssignment** | `id`, `userId`, `role: RoleType` | Multiple roles per user; no separate login |
| **Listing** | `id`, `ownerProfileId`, `kind`, `category`, `title`, `description`, `areaId`, `priceCents?: number`, `priceUnit`, `status` | Shared metadata for service/venue; listing type is a discriminant |
| **ServiceListing** | `listingId`, `expertiseTags[]`, `genres[]`, `serviceRadiusKm`, `portfolioAssets[]` | Service-specific extension of Listing |
| **VenueListing** | `listingId`, `capacity`, `amenities[]`, `positionId` | Venue-specific extension of Listing |
| **LocalPosition** | `id`, `label`, `xKm: number`, `yKm: number` | **Synthetic** demo location point; not real geocoding |
| **AvailabilitySlot** | `id`, `listingId`, `date: ISODate`, `status`, `note?` | Date-specific provider-reported fictional availability |
| **SpecialOffer** | `id`, `listingId`, `slotId`, `originalPriceCents`, `offerPriceCents`, `priceUnit`, `expiresOn`, `status` | Applies to one listing and compatible available slot |
| **EventRequest** | `id`, `organizerProfileId`, `eventType`, `date`, `areaId`, `budgetCents?`, `requestedCategories[]`, `status` | Local search brief, not a real marketplace contract |
| **Inquiry** | `id`, `requesterProfileId`, `listingId`, `eventRequestId?`, `message`, `createdAt`, `status` | Local simulated inquiry; no delivery or receipt |

**Suggested enums:** `RoleType = 'musician' | 'event_manager' | 'service_provider' | 'venue_operator' | 'private_organizer'`; `ListingKind = 'service' | 'venue'`; `PriceUnit = 'per_event' | 'per_hour' | 'per_day' | 'request_quote'`; `ListingStatus = 'draft' | 'published' | 'inactive'`; `AvailabilityStatus = 'available' | 'unavailable'`.

**Money:** Store monetary amounts as **integer euro cents** and format them in the UI. Do not perform calculations on formatted strings. The prototype uses EUR throughout; international currency conversion is out of scope.

### 5.2 Entity relationships

```mermaid
erDiagram
    USER ||--|| PROFILE : has
    USER ||--o{ ROLE_ASSIGNMENT : holds
    PROFILE ||--o{ LISTING : owns
    LISTING ||--o| SERVICE_LISTING : specializes
    LISTING ||--o| VENUE_LISTING : specializes
    LISTING ||--o{ AVAILABILITY_SLOT : has
    LISTING ||--o{ SPECIAL_OFFER : advertises
    AVAILABILITY_SLOT ||--o{ SPECIAL_OFFER : supports
    PROFILE ||--o{ EVENT_REQUEST : drafts
    PROFILE ||--o{ INQUIRY : submits
    LISTING ||--o{ INQUIRY : receives
    EVENT_REQUEST o|--o{ INQUIRY : contextualizes
    LOCAL_POSITION ||--o{ VENUE_LISTING : locates
```

`Listing.kind` determines which subtype is present: a published `venue` listing requires `VenueListing`, and a published `service` listing requires `ServiceListing`. The two subtypes must not be populated simultaneously.

### 5.3 TypeScript domain contract (illustrative)

```ts
type ISODate = string; // YYYY-MM-DD in the demo calendar

type PriceUnit = "per_event" | "per_hour" | "per_day" | "request_quote";
type RoleType =
  | "musician"
  | "event_manager"
  | "service_provider"
  | "venue_operator"
  | "private_organizer";

interface ListingBase {
  id: string;
  ownerProfileId: string;
  kind: "service" | "venue";
  category: string;
  title: string;
  description: string;
  areaId: string;
  priceCents: number | null;
  priceUnit: PriceUnit;
  status: "draft" | "published" | "inactive";
}

interface ServiceListing extends ListingBase {
  kind: "service";
  expertiseTags: string[];
  genres: string[];
  serviceRadiusKm: number;
}

interface VenueListing extends ListingBase {
  kind: "venue";
  capacity: number;
  amenities: string[];
  positionId: string;
}

type Listing = ServiceListing | VenueListing;
```

Additional tables in §5.1 are modeled as separate typed collections keyed by stable IDs. This is a **proposed contract**, not code already implemented.

### 5.4 Referential-integrity rules

1. All `ownerProfileId`, `listingId`, `slotId`, and `positionId` references must point to existing records.
2. `SpecialOffer.slotId` must refer to an **available** slot belonging to the **same listing** as the offer.
3. For comparable price units, `offerPriceCents` must be **positive and lower** than `originalPriceCents`.
4. Every venue used on the map must have a valid synthetic `LocalPosition`.
5. Deactivated listings must not appear in public search; related historical local inquiries may remain visible in the demo session.
6. Dates are stored in ISO format and compared consistently in the same demo date domain.
7. Seed records must be fictional, including names, images, descriptions, prices, and contact-like fields. Avoid usable real personal contact details.

---

## 6. Core Functional Architecture

### 6.1 Profile creation and role selection

`DemoSessionContext` stores the active fictional `userId`, active role for interface wording, and selected “Find / Offer” mode. An onboarding form creates or updates the `Profile` and `RoleAssignment` records through the repository. Role switching **does not destroy existing listings**. Use basic required-field validation and persist only the demo state.

### 6.2 Supplier listing creation

A shared `ListingEditor` handles title, category, description, base area, price or “Request quote,” and date slots. Specialized fields appear based on `kind`: performer genre / travel radius, equipment expertise, or venue capacity / amenities / synthetic map location. A valid publication updates the local repository and makes the listing searchable immediately. Editing and deactivation use the same repository methods.

### 6.3 Client-side search and filtering

Proposed query model:

```ts
interface ListingFilters {
  kind?: "service" | "venue";
  category?: string;
  text?: string;
  areaId?: string;
  radiusKm?: number;
  date?: string;
  maxAdvertisedPriceCents?: number;
  includeQuoteOnly?: boolean;
  expertiseTags?: string[];
  minVenueCapacity?: number;
  offersOnly?: boolean;
}
```

Apply consistent, testable steps: (1) only published listings, (2) kind/category, (3) text and expertise, (4) area/radius, (5) date availability, (6) price and capacity, (7) offer eligibility, (8) stable sort. A **date filter** shows only listings with a matching `available` slot; without a date, listings may show **“Check date”** rather than imply live availability.

**Price semantics:** `maxAdvertisedPriceCents` filters the displayed starting/advertised amount—not a guaranteed all-in event price. Always display `priceUnit`; do not silently compare hourly rates with per-event totals. When users filter by price, either restrict to a selected price basis or clearly explain the basis used and allow “Request quote” listings to be included explicitly.

**Text search:** Case-insensitive local matching against title, category, and tags. No semantic or AI search is needed.

### 6.4 Radius and location logic

- The demo offers **predefined fictional location anchors** within a Berlin-themed schematic.
- Each location has **synthetic coordinates measured in illustrative kilometers**, not verified longitude/latitude.
- The radius filter uses `distanceKm = sqrt((x1 - x2)^2 + (y1 - y2)^2)`.
- For a service provider, a match may also require its configured service radius to cover the selected search anchor.
- Display **“Illustrative distances — not navigation estimates”** near the filter/map.
- Do **not** request device location, geocoding, or routing services.

This implements a usable matching rule while respecting the absence of real location data. It is a **simulation**, not a geographic accuracy claim.

### 6.5 Map and list synchronization

`SchematicVenueMap` renders a locally defined SVG background and marker buttons positioned from `LocalPosition`. All visible markers come from `selectListings(filters)` and carry accessible labels (e.g., “Open Sample Venue details”). Selecting a marker highlights its matching list card; selecting a card can highlight its marker. The venue map must offer a fully usable text list and keyboard access. It does not use map tiles, live search, or geolocation.

### 6.6 Availability and special-offer logic

- Only a `published` listing with a matching `available` slot may be labeled as available for the chosen demo date.
- A published offer has one listing, one compatible slot, a comparable original price, a lower offer price, and a non-expired end date.
- **“Last-minute”** is defined for the prototype as an offered availability date within **14 calendar days** of the demo clock; this threshold is a **design assumption**, not a validated industry standard.
- To keep the demo repeatable, seed dates can be generated relative to an injectable `demoToday` clock; tests use a fixed date.
- Offer cards show date, original and reduced price **with unit**, and a prominent **“Demo offer”** label. Avoid any “guaranteed” availability language.

### 6.7 Inquiry workflow

The inquiry form captures a chosen listing, name/role from the current demo profile, event date (optional if not given), and a short message. Validation checks required fields and length limits. Submission adds a new `Inquiry` record and displays **“Inquiry saved in this browser. Nothing was sent to the provider.”** A reset control removes local inquiries. No emails, chat, or remote notifications are generated.

### 6.8 Event briefs and opportunities

`EventRequest` stores an organizer's search context. **P0:** a draft brief drives filters and may be attached to a simulated inquiry. **P1:** seeded event-opportunity cards can be discoverable to musicians and suppliers to represent the reverse marketplace. A full application, negotiation, and gig-booking workflow is beyond the course MVP.

---

## 7. Data Management

### 7.1 Fictional fixtures

Use an explicitly labeled, compact seed catalog sufficient for meaningful comparison:

| Seed collection | Suggested quantity | Design purpose |
| --- | --- | --- |
| Users/profiles and role assignments | 8–12 | Cover all roles and at least one multi-role participant |
| Musician / DJ listings | 4–5 | Compare genre, rate, radius, and date |
| Equipment / event-staff listings | 4–5 | Demonstrate cross-category filtering |
| Venue listings | 3–4 | Populate map, capacity, and date filters |
| Availability slots | 2–4 per relevant listing | Create matching and non-matching dates |
| Special offers | 2–3 | Show original vs discounted prices and expiries |
| Event requests | 1–2 | Support a local organizer brief and optional gig opportunity |

The exact counts are **recommendations**. Use non-real names and locally available generic illustrations or SVGs. Do not use public personalities, scraped contact details, or real provider credentials.

### 7.2 Repository behavior and persistence

At startup, `demoRepository` loads seed fixtures, then applies any valid localStorage changes (profile edits, locally created listings, inquiry records). Use a namespaced, versioned key such as `eventgrid-demo-v1`. Any unexpected or malformed stored value should be handled gracefully by returning to default fixtures and reporting a non-blocking notice.

**LocalStorage boundaries:** No secrets, real personal data, credentials, payment details, or production customer information are permitted. In private browsing or restricted browsers, persistence may not be available; provide an in-memory fallback for that session.

### 7.3 State ownership

| State | Location | Persistence |
| --- | --- | --- |
| Selected demo profile and role | React Context / repository | Optional localStorage |
| Filters and sorting | URL search parameters or component state | URL for shareable demo routes; no server |
| Listing catalog and edits | Repository | Seed fixtures + localStorage mutations |
| Draft inquiry | Form state | Not required until submitted |
| Submitted demo inquiries | Repository | LocalStorage only |
| Highlighted map marker | Page/component state | None |

### 7.4 Reset and reproducibility

Provide **Reset demo data** in the demo UI. The operation clears only EventGrid's namespaced localStorage keys, restores the original fictional records, and returns the user to a stable route. Test filtering and offers against a fixed mock clock. For live demos, seed relative future dates so the prototype does not become stale before the submission date.

---

## 8. Non-Functional Requirements

The following are **target requirements**, not measured results or claims of WCAG certification.

| ID | Requirement | Verification |
| --- | --- | --- |
| **NFR01 — Responsive** | Core flows work at mobile, tablet, and desktop widths; no horizontal scrolling for primary content | Manual tests at 375, 768, 1280 px |
| **NFR02 — Accessible controls** | Every input has a label; actions are keyboard accessible; focus is visible | Keyboard walkthrough and Testing Library checks |
| **NFR03 — Legible & inclusive** | Aim for WCAG 2.2 AA contrast; error text is not color-only | Contrast and manual visual review |
| **NFR04 — Performance** | Search responds promptly on the small local dataset; no runtime network dependency | Run with DevTools offline; verify immediate filter feedback |
| **NFR05 — Predictable state** | Map and list agree; refresh retains valid saved demo edits when storage works | Cross-route functional test |
| **NFR06 — Data safety** | No real customer data, payments, passwords, or actual message delivery | Fixture audit and browser Network inspection |
| **NFR07 — Maintainable** | Types, reusable components, and pure domain logic; coherent naming | Code review; lint/typecheck/tests |
| **NFR08 — Error handling** | Invalid forms, missing listings, empty results, and unavailable storage have usable states | Negative-path tests |
| **NFR09 — Browser support** | Current Chrome, Firefox, and Safari desktop/mobile browsers where available | Manual smoke test |
| **NFR10 — Transparent simulation** | Demo notice appears on marketplace, map, offers, and inquiry completion | Screen checklist |

---

## 9. Project Folder Structure

```text
EventGrid/
├── README.md
├── evidence.md
├── strategy.md                   # Working strategy; incorporated into product.md
├── product.md                    # Strategy, Scope, Structure; Skeleton next milestone
├── architecture.md
├── design.md                     # Created in the 12:30 design milestone
├── package.json
├── vite.config.ts
├── tsconfig.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── routes/
│   │   └── AppRoutes.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── StartPage.tsx
│   │   ├── ExplorePage.tsx
│   │   ├── MapPage.tsx
│   │   ├── ListingDetailPage.tsx
│   │   ├── ListingEditorPage.tsx
│   │   ├── OffersPage.tsx
│   │   └── InquiryPage.tsx
│   ├── components/
│   │   ├── ui/                   # Buttons, fields, badges, dialogs
│   │   ├── marketplace/          # Search, filters, cards, availability
│   │   └── map/                  # Local schematic SVG and markers
│   ├── context/
│   │   └── DemoSessionContext.tsx
│   ├── hooks/
│   ├── domain/
│   │   ├── types.ts
│   │   ├── filterListings.ts
│   │   ├── availability.ts
│   │   ├── location.ts
│   │   └── validation.ts
│   ├── data/
│   │   ├── fixtures/
│   │   ├── demoRepository.ts
│   │   └── storage.ts
│   ├── styles/
│   │   └── tokens.css
│   └── test/
│       └── setup.ts
├── public/
│   └── assets/                   # Only bundled fictional/local assets
├── .storybook/
│   ├── main.ts
│   └── preview.ts
└── tests/
    └── flows/                    # Optional browser-flow tests
```

This is the **target directory structure**, not confirmation that the files already exist. Storybook stories should be colocated with UI components as `ComponentName.stories.tsx`, as specified later in [`design.md`](design.md).

---

## 10. Development & Testing

### 10.1 Suggested implementation order

1. **Foundation:** Initialize Git, Vite, React, TypeScript, routing, CSS tokens; establish a working build.
2. **Data contract:** Implement typed fixtures, repository methods, validation, and reset behavior.
3. **P0 supplier flow:** Role selection, demo profile editing, and create/publish listing.
4. **P0 organizer flow:** Marketplace results, filters, listing details, and local inquiry confirmation.
5. **P1 experience:** Schematic map, availability-based markers, and last-minute-offer cards.
6. **Component documentation:** Implement Storybook stories for common controls and listing components.
7. **Quality gate:** Run typecheck, lint, tests, accessibility and offline manual walkthroughs; commit all deliverables.

### 10.2 Agentic coding workflow

For each implementation task, give the agent a **specific product objective (POxx), functional requirement (FRxx), target screen (SCR-xx), acceptance criteria, and file scope**. Review generated code for API calls, real data, broken type contracts, and divergence from the design system. Commit logical increments with descriptive messages; do not make unsupported claims that code has been tested without running the tests.

**Example agent briefing:** “Implement `FR-07` local date/radius filtering for `SCR-03` using `domain/filterListings.ts`. Use fictional fixtures only. Add tests for matching, non-matching, and missing-availability cases. Do not add APIs or geolocation.”

### 10.3 Test plan

| Level | Test cases | Expected result |
| --- | --- | --- |
| Unit | Price formatting, radius math, date availability, offer eligibility | Deterministic and consistent |
| Unit | Filtering by category, date, city/radius, maximum advertised price, role | Correct ordered subset, no false available flags |
| Repository | Create, edit, deactivate, reset fictional listings | UI catalog reflects local changes |
| Component | Search field, filters, listing card, inquiry validation | Accessible and correct feedback |
| Integration | Filter updates both result list and map | No marker for filtered-out venue |
| User flow | Organizer finds venue/DJ and submits local inquiry | Confirmation clearly states **not sent** |
| User flow | Supplier adds listing and finds it in explore | Newly published listing appears immediately |
| Negative cases | Unknown listing route, zero results, invalid date, unsupported storage | Recoverable UI, no crash |
| Offline | Browser Network tab, offline reload after static app loads | No external runtime requests needed |

**Suggested commands once the stack is initialized:** `npm install`, `npm run dev`, `npm run build`, `npm run typecheck`, `npm run test`, `npm run storybook`. The exact scripts must be defined in `package.json` and documented in `README.md`; these commands are not claimed to work before setup.

### 10.4 Definition of done for the 12:15 documentation milestone

- `architecture.md` records a coherent, API-free technical direction.
- `product.md` contains the previously defined Strategy plus detailed **Scope** and **Structure**.
- Important features trace to **UN01–UN06**, **PO01–PO06**, and testable **FR** items.
- Prototype architecture explicitly separates fictional data from any future real system.
- **Skeleton** details and Storybook component specifications are reserved for the subsequent **12:30–13:15 design milestone**.

---

## 11. Constraints, Risks & Future Scalability

### 11.1 Hard course constraints

The ESCP assignment requires a working web prototype developed by agentic coding, with **no APIs and no real data**, together with `evidence.md`, `product.md`, `design.md` including Storybook, `architecture.md`, and a README. Delivery is through GitHub repository commits by **11 December 2026 (end of day)**. See the uploaded course slides, especially pages 2–3 and 6–8.

### 11.2 MVP limitations

- A browser session is not a real user account; local data can be edited or deleted by the user.
- A green availability indicator is based on fictional local slots, not a live calendar.
- Synthetic map positions and radius calculations are illustrative, not precise geographic results.
- A saved inquiry is not a delivered message, reservation, or contract.
- No public hosting, real concurrent users, payment, moderation, or security model is implied by the prototype.

### 11.3 Production evolution (future, not part of assignment)

A real implementation would require secure identity and authorization, a database with relational constraints, server-side listing/search endpoints, provider verification, geocoding and licensed maps, calendar integrations, transactional messaging, and compliance/privacy reviews. Payment and booking features would require additional contract, cancellation, and dispute-management models. An AI recommendation layer would require validated demand and suitable data. **Do not implement these for the assignment.**

---

## 12. Decision Log & Traceability

### 12.1 Architecture decision records

| ADR | Proposed decision | Justification | Revisit if |
| --- | --- | --- | --- |
| ADR-01 | React + TypeScript + Vite | Manageable UI and typed local models | Team tool requirements differ |
| ADR-02 | No backend or external API | Direct course constraint | Production phase begins |
| ADR-03 | localStorage + fictional fixtures | Interactive, persistable single-browser demo | Multi-user data becomes necessary |
| ADR-04 | Synthetic SVG map | Supports map interaction with no live tiles | Real maps become permitted |
| ADR-05 | Unified User/Profile/Role model | Required by dual-sided participation | Formal identity design begins |
| ADR-06 | Listing type union and separate slots/offers | Prevents incoherent venue/service/offer data | Domain model is validated with users |
| ADR-07 | Storybook for locally owned components | Required documentation and consistent visual system | Alternative tooling is formally chosen |

### 12.2 Product traceability

| Product objective | Architectural support | Related product requirements |
| --- | --- | --- |
| **PO01** Role and offering | User/Role/Profile/Listing entities; repository editing | FR-01, FR-02, FR-03 |
| **PO02** Constraint-based discovery | Pure local selectors, area and date data | FR-04, FR-05, FR-06, FR-07 |
| **PO03** Informed comparison | Typed price units, detail pages, consistent cards | FR-08 |
| **PO04** Availability and geography | Slot records and synthetic SVG venue map | FR-09, FR-10 |
| **PO05** Short-notice opportunities | Offer/slot consistency and date threshold | FR-11 |
| **PO06** Inquiry next step | Local inquiry entity and confirmation | FR-12 |

**Evidence status:** The research basis remains provisional, as marked in [`evidence.md`](evidence.md). Architecture decisions are recommendations for a functional demonstration, not claims of validated user demand or completed implementation.

## 13. Final Implementation Update — 11 December 2026

The final GIG prototype uses the following technology stack:

- Frontend: React 19 and TypeScript
- Styling: Tailwind CSS and custom CSS
- Build tool: Vite
- Navigation: React state-based navigation
- Data persistence: Browser localStorage
- Component documentation: Storybook 10.4
- Package manager: pnpm
- Development environment: Node.js 22
- External visual assets: Unsplash images and Google Fonts

The core prototype functionality operates without a production backend or external data APIs.

Both the application and Storybook have been successfully built and manually tested in the browser.
