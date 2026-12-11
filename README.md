[README.md](https://github.com/user-attachments/files/34433379/README.md)
# GIG — Connect the People Behind Every Event

## Interactive App Demo

[Try our GIG App](https://www.figma.com/make/jW0nRk5hDlbpdfSqLr8xcn/GIG-APP?t=sFpDh6MmS1gjxoQv-20&fullscreen=1)

**GIG** is a multi-sided digital marketplace concept for the live-music and events industry. It connects musicians and DJs, event managers, service providers, venue operators, and private organizers in one place to **discover talent, offer services, explore venues and availability, find opportunities, and initiate inquiries**.

> **ESCP Business School · Bachelor in Management · Digital Transformation**  
> **Group assignment:** Digital Product Design — agentic coding prototype  
> **Submission deadline:** 11 December 2026 (end of day)  
> **Project status:** Application source code, project documentation and Storybook implemented. Dependency installation, application build and Storybook build successfully verified. Storybook previews manually tested in the browser.

## Table of Contents

1. [Project Overview](#project-overview)
2. [The Problem and Our Approach](#the-problem-and-our-approach)
3. [Who GIG Is For](#who-gig-is-for)
4. [MVP Scope and User Journeys](#mvp-scope-and-user-journeys)
5. [Project Documentation](#project-documentation)
6. [Technology and Architecture](#technology-and-architecture)
7. [Getting Started](#getting-started)
8. [How to Explore the Prototype](#how-to-explore-the-prototype)
9. [Design and Storybook](#design-and-storybook)
10. [Research and Validation](#research-and-validation)
11. [Project Constraints and Limitations](#project-constraints-and-limitations)
12. [Submission Checklist](#submission-checklist)

---

## Project Overview

GIG brings together the **supply and demand sides of event production**. Professionals can describe their skills, equipment, prices, operating locations, travel radius, and availability. Organizers can browse relevant people, spaces, and services using structured filters and contact potential partners.

A distinguishing part of the concept is **flexible participation**: one person can both offer and seek services. For example, a DJ may advertise performances while searching for a venue or lighting supplier for an event they organize.

The long-term concept also includes a location-based venue map and **last-minute offers**, giving venues and providers a way to promote otherwise unbooked dates. The university prototype demonstrates selected journeys with fictional, local data; it is **not** a live booking platform.

**Working positioning statement:** *One place to find the people, services, spaces, and opportunities behind every event.*

## The Problem and Our Approach

The team's **problem hypothesis** is that event professionals and private organizers may face friction when finding and assessing suppliers, venues, available dates, and suitable opportunities across different channels. On the supply side, professionals may have difficulty reaching relevant customers or filling spare capacity.

GIG's proposed response is a marketplace offering:

- Structured professional profiles and service listings.
- Discovery across event-related categories rather than a single supplier type.
- Filters for category, location, distance, date, budget, expertise, and relevant venue attributes.
- Map-based venue discovery and availability indicators.
- Last-minute offers and an inquiry workflow.

These are **product hypotheses and proposed benefits**, not claims of validated product–market fit. Research findings, assumptions, and limitations are distinguished in [`evidence.md`](evidence.md).

## Who GIG Is For

| Participant | What they may offer | What they may look for |
| --- | --- | --- |
| **Musicians and DJs** | Performances, genres, experience, available dates | Gigs, collaborations, venues, equipment |
| **Event managers** | Production and coordination services | Performers, venues, technicians, staffing |
| **Event service providers** | Sound, lighting, rentals, transport, security, catering, personnel | Clients, partners, new project opportunities |
| **Venue operators** | Event spaces, capacity, open dates, time-sensitive offers | Organizers and potential bookings |
| **Private organizers** | Event requirements or requests | Services and venues appropriate to their event and budget |

These activities can overlap within the same user profile.

## MVP Scope and User Journeys

The documentation prioritizes a **working two-sided discovery-and-inquiry experience**. The following is the specification and demonstration target; an item should only be described as *implemented and tested* after verification against the final code.

| Priority | Capability | Expected prototype behavior |
| --- | --- | --- |
| **P0** | Role and profile selection | Choose a role and edit a fictional demo profile; support multiple roles conceptually |
| **P0** | Listing creation | Publish a fictional service offering in the local demo catalog |
| **P0** | Marketplace discovery | Browse musicians, services, and venues |
| **P0** | Search and filters | Narrow results by relevant category, area/date, price, and expertise criteria |
| **P0** | Listing details and inquiries | Inspect information and submit a simulated inquiry |
| **P1** | Venue map | Explore fictional locations on a locally rendered schematic map |
| **P1** | Availability and short-notice offers | Display fictional available dates and example offers |
| **P1** | Multi-role and opportunity flows | Demonstrate how a professional can both offer and seek work |

### Representative Journey A — Find a Service

1. Select a user role, such as a private organizer or event manager.
2. Open the marketplace and search for a DJ, venue, or event service.
3. Apply location, date, category, price, and other available filters.
4. Compare results; optionally inspect the venue map and an offer.
5. Open a listing and send a **simulated inquiry**.

### Representative Journey B — Offer a Service

1. Select a professional role, such as musician, supplier, or venue operator.
2. Create or edit a profile with relevant capabilities.
3. Publish a listing with a description, location, indicative price, and availability.
4. Return to discovery and check that the listing is visible in the local dataset.

Detailed user stories, acceptance criteria, screen identifiers, and requirement traceability are defined in [`product.md`](product.md). The canonical user needs are **UN01–UN06**, and the product objectives are **PO01–PO06**.

## Project Documentation

The assignment is organized around four required Markdown deliverables, plus this README and a functional web prototype.

| File | Purpose | Assignment alignment |
| --- | --- | --- |
| [`evidence.md`](evidence.md) | Research approach, personas, competitor scan, hypotheses, key insights, problem statement | **Key Insights from User Research** |
| [`product.md`](product.md) | Product Requirements Document: Strategy, Scope, Structure, and Skeleton | **PRD — four UX layers** |
| [`architecture.md`](architecture.md) | Technology choices, system boundaries, data model, functional architecture, development/testing approach | **Technology stack** |
| [`design.md`](design.md) | Figma-derived design tokens, page specifications, UI components, accessibility, Storybook plan | **Design system including Storybook** |
| [`strategy.md`](strategy.md) *(optional working document)* | Standalone record of the initial product strategy | Incorporated into `product.md` Section 1 |
| `README.md` | Project explanation, setup, demo and submission guidance | **Instructions for running and reviewing the prototype** |

### UX Framework Applied

The structure follows the four layers shown in the ESCP course materials:

1. **Strategy** — user needs and product objectives.
2. **Scope** — functional specifications and content requirements.
3. **Structure** — interaction design and information architecture.
4. **Skeleton** — interface, navigation, and information design.

**Naming note:** The concept was initially documented under the working name **EventGrid** and was later renamed **GIG**. Some earlier sections of the research, strategy, product, and architecture documents retain the original working name because those sections were intentionally preserved. Both names refer to the **same project**; **GIG** is the current name.

## Technology and Architecture

### Figma Make Reference Implementation

The supplied Figma Make export uses:

| Layer | Technology or approach |
| --- | --- |
| UI | React 19, TypeScript |
| Build/dev tooling | Vite 8 |
| Styling | Tailwind CSS 4 and local CSS |
| Client persistence | Browser `localStorage` |
| Sample content | Local fictional records in the frontend source |
| Design reference | Figma-derived mobile-first dark interface with red accents |
| Map | Schematic/local map presentation, not live mapping services |
| Backend and authentication | No production backend or real user authentication |

The architectural specification in [`architecture.md`](architecture.md) recommends separating data access, filtering, reusable components, and screens. **The exported application and the recommended architecture are not identical**: for example, the export currently uses local React view switching rather than the proposed React Router setup. The final code should be evaluated against the documented requirements, not assumed to implement every recommendation.

### Suggested Repository Layout

Place the project documents and the frontend application's `package.json` at the repository root:

```text
GIG/
├── README.md
├── evidence.md
├── product.md
├── architecture.md
├── design.md
├── strategy.md              # optional working document
├── package.json
├── STORYBOOK.md
├── storybook-config/
├── stories/
├── pnpm-lock.yaml
├── index.html
├── vite.config.ts
├── tsconfig.json
├── public/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   └── index.css
└── .figma/                  # if retaining Figma Make export configuration
```

This is a **layout guide**, not a claim that every file is present in your final repository. If you keep the Figma export inside a subfolder instead, run the development commands from that folder.

## Getting Started

### Prerequisites

- **Node.js 22** (the version declared in the supplied `.mise.toml`).
- **pnpm 10** (the supplied toolchain specifies pnpm `10.34.3`).
- A modern desktop or mobile browser.

### Installation and Local Development

From the directory containing `package.json`:

```bash
pnpm install --no-frozen-lockfile
pnpm dev
```

The supplied Vite configuration defaults to **port 8443**. Open the local URL printed in the terminal (normally `http://localhost:8443/`).

### Production Build and Preview

```bash
pnpm build
pnpm preview
```

The build command produces a static frontend distribution (typically `dist/`). The preview command serves that build for local review; it is **not** a production hosting solution.

### Available Scripts in the Supplied Export

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm build` | Compile the frontend for distribution |
| `pnpm preview` | Preview the compiled build locally |
| `pnpm format` | Run the configured `oxfmt` formatter |

**Storybook and automated interaction examples:** The updated `package.json` adds Storybook for React/Vite. The original Figma lockfile predates this dependency update: run `pnpm install --no-frozen-lockfile` and commit the regenerated `pnpm-lock.yaml` after a successful install. No full-app automated test suite is claimed.

### Run the design system (Storybook)

From the repository root, using Node.js 22.12+ (or a newer supported LTS) and pnpm 10:

```bash
pnpm install --no-frozen-lockfile
pnpm storybook
```

Open `http://localhost:6006`. Select Foundations, Navigation, Actions, Inputs, Forms, Discovery, Map, Feedback, Profile, Events or Overlays in the sidebar. Stories show the 24 component families in `design.md`, plus foundations and the schematic map (26 groups / 84 stories). Interaction examples and accessibility checks are available in the Storybook panels. Use the viewport menu to inspect mobile and desktop layouts.

To compile a static copy:

```bash
pnpm build-storybook
```

The output is `storybook-static/`. It can be served by a static HTTP server. The Storybook config is in `storybook-config/` (explicit `-c` option in both scripts), stories in `stories/`. See [`STORYBOOK.md`](STORYBOOK.md) for coverage, implementation notes and validation steps. No browser/build test result is asserted until these commands and checks have actually completed.

## How to Explore the Prototype

The Figma-derived reference application uses a **mobile-first interface** with **Home, Explore, Events, Gigs, and Profile** tabs. This reference navigation is broader than the minimal P0 journeys documented in the PRD; the final demonstration should prioritize flows that were actually implemented and tested.

**Suggested demonstration:**

1. Open **Explore** to browse fictional artists, venues, and suppliers.
2. Test search and available filtering controls; compare list and map presentations where supported.
3. Open a profile/listing to inspect relevant details, pricing, and availability.
4. Use the profile or creation actions to add a fictional listing.
5. Demonstrate a locally stored interaction such as saving an item, publishing a listing, or submitting an inquiry, as supported by the final build.
6. Reload the app to check which demo actions are saved locally.

**Demo-data reset:** The supplied code stores demo state under browser `localStorage` keys beginning with `gig-` (for example, `gig-profile` and `gig-market-listings`). To return to a clean state, clear this site's browser storage through developer tools and reload it. This resets local demo changes; it does not affect a backend because none is used.

All event listings, profiles, prices, dates, positions, and inquiries used for demonstration should be presented as **fictional**. No message or booking made in the prototype should be interpreted as real.

## Design and Storybook

The supplied Figma Make design establishes a **mobile-first dark visual language**, with near-black surfaces, strong typography, compact cards, and red highlights. [`design.md`](design.md) documents the export-observed visual system and distinguishes it from recommendations or unresolved design decisions.

**Figma reference:** The source of visual design is the team's Figma work and its supplied exported application. A shareable native Figma frame link has not been included here, because none was supplied for verification. The repository can add a verified project/frame link later.

**Storybook requirement:** The assignment explicitly requires a design system **including Storybook**. A static component gallery or design-system screen does **not** replace a working Storybook configuration. The supplied Storybook source includes component stories, visual states and run instructions; final build and browser checks remain open. See [`design.md`](design.md#8-storybook-specification) for the required coverage.

## Research and Validation

The initial [`evidence.md`](evidence.md) contains **desk research and provisional personas/key insights**. It intentionally marks untested user pain points as hypotheses. No interviews, product–market fit, or performance outcomes should be claimed unless they have actually been conducted and documented.

Recommended validation checks include:

- Can an organizer find a suitable provider using the expected filters?
- Are location, date, price basis, and availability understandable?
- Can a supplier publish a listing and find it again?
- Can a user distinguish a simulated inquiry from a real booking?
- Is the mobile-first UI usable with keyboard navigation and at different viewport sizes?

Use requirement IDs and acceptance criteria from `product.md` when recording findings and test results.

## Project Constraints and Limitations

The ESCP prototype requirements explicitly specify **agentic coding**, **web technology**, **no APIs**, and **no real data**.

| Area | Course-compliant prototype boundary |
| --- | --- |
| Users and organizations | Fictional examples; no real account registration or customer information |
| Data and persistence | Local seed data and optional browser storage; no production database |
| Availability and pricing | Demonstration values; no real-time verification or binding quotes |
| Location and map | Locally rendered schematic display; no live maps or geocoding APIs |
| Contact and booking | Simulated inquiries only; no delivery of messages, confirmed bookings, or contracts |
| Payments | Not supported |
| AI and external integrations | No third-party API calls |
| Ratings and verification | Must not imply real, independently verified provider credibility |

### Known Items to Reconcile Before Submission

1. **Geography and currency:** The original strategy proposes a **Berlin/EUR** example market, while the Figma-derived export contains **UK/GBP** examples. Choose one fictional demonstration market and make the final screens and data consistent.
2. **Remote assets:** The supplied export references externally hosted **Unsplash images** and a **Google Fonts** stylesheet. Bundle permitted visual assets locally or replace them before presenting the application as fully offline / free of runtime third-party dependencies.
3. **Storybook:** Source, configuration and stories are supplied; install dependencies, regenerate the lockfile and verify the build and interactions.
4. **Requirements versus implementation:** Check PRD acceptance criteria against the working code. The Figma export includes extended Events/Gigs workflows that should not silently redefine the approved MVP.
5. **Research provenance:** Preserve the distinction between source-supported competitor observations and unvalidated user hypotheses.
6. **Brand consistency:** Use **GIG** in the final app and presentation; document the preserved EventGrid wording in earlier files.

Future production capabilities—such as real accounts, verified providers, live calendars, messaging, transactions, reviews, and payments—are **outside the university prototype**.

## Submission Checklist

Use this checklist **before** submitting the repository; unchecked tasks are not claimed to be completed.

- [x] `evidence.md` is present, with clear research sources and limitations.
- [x] `product.md` contains **Strategy, Scope, Structure, and Skeleton**.
- [ ] `architecture.md` documents the actual final stack and data handling.
- [x] `design.md` reflects the Figma implementation and provides Storybook specifications.
- [x] Storybook dependencies install successfully, the static build succeeds, and selected component stories have been manually tested in the browser.
- [x] The React application installs and starts using the documented commands.
- [x] `pnpm build` succeeds in the local development environment.
- [x] The core organizer discovery and supplier publishing journeys work as specified.
- [x] Mock search, map/availability, special-offer, and inquiry behavior is tested where included.
- [x] Core application functionality uses local demonstration data without external data APIs.
- [x] Marketplace listings and simulated inquiries include fictional and demonstration data labels.
- [x] Differences between the PRD and the final Figma prototype are documented in `product.md`.
- [x] README instructions reflect the **final** repository paths and package scripts.
- [x] The repository contains meaningful Git commits documenting agentic development.
- [x] Final review completed for the **11 December 2026** submission deadline.

---

### Academic Context

This repository forms part of the **Digital Transformation** group deliverable at **ESCP Business School**, based on the workshop brief dated **28 October 2026**. Its goal is to demonstrate a research-informed, documented design-to-development process and a functioning web prototype created with agentic coding—not a live commercial service.

**GIG — Connect the people behind every event.**
