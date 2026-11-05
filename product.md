# EventGrid — Product Requirements Document (PRD)

> **Document:** `product.md`  
> **Project:** EventGrid (working name)  
> **Course:** Digital Transformation — ESCP Business School  
> **Version:** 1.0 — 5 November 2026  
> **Milestone:** 11:00–12:15 — Strategy carried forward; **Scope and Structure specified**  
> **Status:** Working PRD; **Skeleton to follow** in the 12:30–13:15 phase  
> **Related:** [`evidence.md`](evidence.md) · [`strategy.md`](strategy.md) · [`architecture.md`](architecture.md) · [`design.md`](design.md) (next phase)

## Document Map

| UX layer | State at this milestone | Main purpose |
| --- | --- | --- |
| **1. Strategy** | Incorporated from existing `strategy.md` | User needs, product and business objectives |
| **2. Scope** | Defined below | User stories, functional and content requirements |
| **3. Structure** | Defined below | Interaction design and information architecture |
| **4. Skeleton** | **Not yet developed** | Next phase: interface, navigation and information design |

**Working-name notice:** EventGrid is a placeholder brand name and can be changed without altering the fundamental product model. This document uses the research hypotheses and traceability codes in [`evidence.md`](evidence.md): H01–H07, KI01–KI05, UN01–UN06. No interviews, production system, or real bookings are represented as completed.

---

## 1. Strategy — User Needs & Product Objectives

The strategy below is carried over from the team's existing [`strategy.md`](strategy.md). Its prose, requirement IDs, tables, and substantive content are preserved; only heading levels/numbers are adjusted to fit a single four-layer PRD. It remains a **proposed strategy**, subject to user research.

### 1.0 Strategic Summary

**EventGrid** is a proposed multi-sided event-industry marketplace where **musicians, DJs, event managers, service providers, venues, and private organizers** can **offer services, discover suitable partners, find opportunities, and initiate inquiries**.

Its differentiating *hypothesis* is a **cross-category, location- and availability-aware experience** with flexible professional profiles and time-sensitive offers. The first prototype should demonstrate a complete two-sided discovery-and-inquiry journey, rather than attempting to build a live booking platform or full professional network.

> **Positioning statement**  
> *One place to find the people, services, spaces, and opportunities behind every event.*

The concept is not primarily an AI event planner. AI-driven recommendations may be considered later, but are **not a requirement** for the initial product proposition.

---

### 1.1. Product Overview

#### 1.1.1 Product Concept

EventGrid connects people who **need event services or opportunities** with those who **provide them**. A user creates a profile, chooses one or more roles, and can publish an offering, search listings, or both.

The platform concept includes:

- **Role-based profiles:** Skills, services, genres, portfolio, price guidance, service radius, and experience, according to role.
- **Service and opportunity listings:** Performers, technical services, staffing, venue hire, and event-related requests.
- **Advanced matching filters:** Location, travel radius, expertise or category, price range, event date, capacity, and availability.
- **Venue and service map:** Geographic discovery of venues and other location-relevant suppliers.
- **Time-sensitive opportunities:** Open dates, short-notice availability, and optional special offers.
- **Inquiry workflow:** A clear next step to express interest or request more information.

**Multi-role principle:** A musician may also organize events; an event manager may offer management services and hire other suppliers. The **account**, **role**, and **listing** should therefore be separate concepts.

#### 1.1.2 Product Vision & Mission

**Vision:** An event ecosystem where relevant people, services, spaces, and opportunities are easy to discover and connect.

**Mission:** Reduce friction in event-industry discovery through structured profiles, meaningful search filters, transparent listing information, and usable availability signals.

**Product principles:**

1. **People and services first:** Make capabilities and fit understandable before contact.
2. **Two-sided by design:** Support offering, searching, and switching between them.
3. **Local relevance:** Prioritize distance, travel radius, and date constraints.
4. **Clarity over complexity:** Show comparable attributes without forcing misleading price precision.
5. **Availability as an opportunity:** Make open slots discoverable, including last-minute options.
6. **Trust through transparency:** Clearly label provider-supplied details and demo content; avoid unverified quality claims.

---

### 1.2. Target Market & User Segments

#### 1.2.1 Multi-Sided Marketplace Model

EventGrid has overlapping participant roles rather than a permanent distinction between buyers and sellers.

| Role | Core value received | Typical platform actions |
| --- | --- | --- |
| **Musician / DJ** | Visibility and relevant performance opportunities | Create profile, list skills and dates, find gigs, respond to requests |
| **Event manager** | Efficient access to talent, venues, and services | Publish a need, filter providers, shortlist, inquire |
| **Service provider** | Qualified inquiries and better use of business capacity | Advertise services, set travel area and availability, promote open slots |
| **Venue operator** | Discovery and demand for available dates | Publish venue, show capacity and open dates, feature a last-minute offer |
| **Private organizer** | Easier discovery of event-related services | Specify event, browse and compare, contact matching providers |

A role may participate on **both sides**. For example, a professional DJ can offer a set and also search for lighting equipment for an independently organized show.

#### 1.2.2 Primary & Secondary Target Groups

**Proposed initial demand focus:** Private organizers and small professional event managers with a specific event date, location, and service need.

**Proposed initial supply focus:** Musicians/DJs, a small set of event service categories, and venue operators willing to provide structured listings and example availability.

**Subsequent expansion:** Larger production teams, highly specialized personnel, institutional venues, complex rentals, and professional collaboration or gig-board functions.

This prioritization is a **hypothesis** to test. It is intended to limit the number of simultaneous user journeys in the first release, not to exclude other participants from the long-term concept.

#### 1.2.3 Initial Market Focus

**Proposed pilot market:** Berlin, Germany, for a concentrated local search experience. This is a practical design choice for an initial geography, **not a verified assessment** of demand or competitive attractiveness.

**Initial example categories:** DJs/live musicians, sound and lighting, venue hire, and event personnel. Extend to catering, photography, security, and other categories after the core search and inquiry workflow is usable.

**Initial transaction stage:** Discovery → evaluation → inquiry. Actual availability confirmation, contracts, and payment remain outside the prototype.

---

### 1.3. User Needs

#### 1.3.1 User Needs Derived from Research

The following needs are **provisional** and trace to hypotheses in [`evidence.md`](evidence.md). They should be reprioritized after interviews.

| ID | User need | Evidence link | Intended product response |
| --- | --- | --- | --- |
| **UN01** | Find relevant event people, services, and venues through a coherent discovery experience. | H01 / KI01 | Searchable multi-category marketplace |
| **UN02** | Narrow options by location, radius, date, expertise, price, and other relevant criteria. | H02, H03 / KI04 | Structured filters and results |
| **UN03** | Judge a provider's suitability before contacting them. | H02, H07 / KI04 | Comparable listings and detailed profiles |
| **UN04** | Advertise capabilities and discover suitable paid opportunities. | H04 / KI02 | Supplier profiles and service listings |
| **UN05** | Promote or find available short-notice dates and offers. | H05 / KI03 | Availability indicators and special-offer listings |
| **UN06** | Offer and seek services within the same account. | H06 / KI05 | Flexible account roles and listing types |

#### 1.3.2 Shared Needs Across Personas

Across user groups, the proposed common needs are:

- **Relevant discovery:** Find a suitable match without unnecessary browsing.
- **Useful information:** Understand service scope, expertise, geography, and approximate costs.
- **Time compatibility:** Know whether the provider or venue indicates availability for the required date.
- **Easy next steps:** Shortlist and initiate an inquiry without unclear navigation.
- **Role flexibility:** Participate as either party when a user's project changes.

#### 1.3.3 Prioritization of User Needs

| Priority | Needs | Rationale |
| --- | --- | --- |
| **P0 — Core** | UN01, UN02, UN03, UN04 | Together make the basic two-sided discovery experience possible. |
| **P1 — Distinctive** | UN05, UN06 | Demonstrate availability-led offers and the multi-role platform concept. |
| **P2 — Future** | Advanced reviews, verified availability, full transactions, professional networking, recommendations | Depend on product validation, trustworthy data, or integrations. |

**Scope rule:** The prototype should be functional for a **single representative end-to-end journey**, while keeping more complex capabilities illustrative.

---

### 1.4. Value Proposition & Positioning

#### 1.4.1 Core Value Proposition

> **EventGrid connects the event industry in one searchable ecosystem.**  
> People organizing events can find relevant talent, services, and venues. Professionals can showcase what they offer, discover opportunities, and surface available dates—all using structured, location-aware discovery tools.

**User outcome:** Faster identification of plausible matches and a clearer path from a need to a relevant inquiry. This is an **intended benefit**, not yet a measured performance result.

#### 1.4.2 Value Proposition by User Group

| Segment | Value proposition |
| --- | --- |
| **Musicians & DJs** | Be discoverable by the right organizers; display artistic and practical fit; find relevant gigs. |
| **Event managers** | Source multiple service types through one repeatable search process. |
| **Service providers** | Present expertise, operating area, and capacity to relevant customers. |
| **Venue operators** | Make venues and open dates visible, including short-notice promotions. |
| **Private organizers** | Discover and compare appropriate event services without professional sourcing knowledge. |

#### 1.4.3 Competitive Differentiation

**Existing market evidence:** Broad event marketplaces such as GigSalad and The Bash already support many service categories. gigmit supports artist–promoter matching. Event Inc and Tagvenue offer substantial venue-discovery capabilities. See the documented comparison in [`evidence.md`](evidence.md#23-competitor-landscape).

**Potential positioning to test:**

1. **Cross-role participation:** Users can seek and offer event-related services within a unified account.
2. **Cross-category discovery:** Talent, technical support, venues, and personnel appear in related searches.
3. **Availability-first discovery:** Date and radius are first-class filters, not merely follow-up questions.
4. **Short-notice inventory:** Optional discounted offers help surface unbooked capacity.

**Important limitation:** These are potential points of emphasis—not claims of features unavailable elsewhere. Differentiation will require competitor walkthroughs and user testing before it can be asserted as proven.

---

### 1.5. Product & Business Objectives

#### 1.5.1 Product Objectives

| ID | Product objective | Linked needs | MVP demonstration |
| --- | --- | --- | --- |
| **PO01** | Allow users to establish an appropriate role and offering. | UN04, UN06 | Choose role(s); create/edit a demo profile or listing |
| **PO02** | Enable users to locate relevant services using their event constraints. | UN01, UN02 | Search by category, location/radius, date, and budget |
| **PO03** | Support informed comparison before contact. | UN03 | Results cards and profiles show consistent key fields |
| **PO04** | Make geographic and time-based availability visible. | UN02, UN05 | Map/list of example venues with available date indicators |
| **PO05** | Highlight urgent opportunities without confusing them with confirmed bookings. | UN05 | Short-notice offer badge and original/offer example prices |
| **PO06** | Give users a complete next step after finding a match. | UN01, UN03 | Working simulated inquiry or saved-interest confirmation |

#### 1.5.2 Business Objectives

**Prototype phase (course project):**

- Demonstrate the value of a multi-sided event-industry marketplace through a usable web prototype.
- Validate the platform's main workflow and terminology with representative users.
- Identify which segment and service category provide the clearest initial adoption proposition.

**Long-term business hypotheses:**

- Create recurring demand and supply participation in selected local categories.
- Increase qualified leads for professionals and reduce avoidable sourcing effort for organizers.
- Establish monetizable services after demonstrating engagement and matching value.

#### 1.5.3 Success Metrics & KPIs

These are **proposed evaluation metrics and targets**, not measured results.

| Metric | Proposed way to test | Illustrative target for early prototype testing |
| --- | --- | --- |
| **Task completion** | Users find a provider that meets a specified brief | At least 4 of 5 moderated test participants succeed |
| **Filter comprehension** | Users correctly apply date, price, and area filters | At least 4 of 5 participants complete without prompting |
| **Information clarity** | Users explain why a listing does or does not fit | At least 4 of 5 give a correct explanation |
| **Inquiry completion** | Users initiate a simulated inquiry from a selected listing | At least 4 of 5 complete the flow |
| **Role comprehension** | Users identify how to offer versus find services | At least 4 of 5 correctly navigate to their task |

After launch with real data and transactions, additional measures might include qualified-inquiry rate, response rate, listings with maintained availability, repeat usage, booking conversion, and take rate. **These are not measurable from the assignment prototype.**

---

### 1.6. Business Model & Platform Strategy

#### 1.6.1 Marketplace Value Creation

EventGrid's model depends on participation from both sides:

1. Providers publish useful, credible, and current listings.
2. Organizers find options matching their needs.
3. Relevant inquiries make the platform valuable to suppliers.
4. Better supply and improved search quality may attract additional demand.

This is the intended **network-effect mechanism**, not evidence that network effects have already occurred.

**Cold-start challenge:** Without enough suitable listings in a specific place and category, even an attractive interface may fail. A geographically focused initial launch and deliberate onboarding of providers are therefore more defensible than an unfocused, nationwide launch.

#### 1.6.2 Revenue Model

The following are **commercial options to validate**, not implemented monetization:

| Model | Potential payer | Value exchanged | Key question |
| --- | --- | --- | --- |
| **Booking / lead commission** | Provider or transaction participant | Access to completed business | Is conversion trackable and attributable? |
| **Premium provider profile** | Professional supplier | Enhanced discoverability and profile tools | Does additional visibility create sufficient value? |
| **Professional subscription** | Event managers / agencies | Advanced sourcing, saved searches, organizational tools | Do repeat buyers experience enough time savings? |
| **Promoted last-minute offer** | Venue / provider | Additional visibility for a time-sensitive slot | Does promotion generate incremental qualified demand? |

No payment integration or monetization is required for the coursework prototype.

#### 1.6.3 Network Effects & Growth Strategy

**Proposed sequence:**

1. **Concentrate liquidity:** Start in one city and a small set of commonly paired categories.
2. **Onboard credible supply:** Seek complete profiles with clear service attributes and current example availability.
3. **Create useful demand journeys:** Prioritize high-intent searches tied to a real date and category.
4. **Increase matching quality:** Use learnings from inquiries and usability tests to improve structured data and filters.
5. **Expand deliberately:** Add categories or markets only after the core matching experience works.

**Key strategic risks and safeguards:**

| Risk | Why it matters | Proposed response |
| --- | --- | --- |
| Marketplace cold start | Too few local results make search unhelpful | Pilot by category and geography |
| Unreliable availability | Open slots may be outdated | Show last-updated indicators in a future live product; label demo data clearly |
| Trust and safety | Unverified listings can be misleading | Plan moderation, reporting, and verification for production |
| Price inconsistency | Services may be quoted per hour, event, or package | Show price basis and allow “request quote” |
| Multi-role complexity | Too many paths can confuse new users | Use simple onboarding and explicit “Offer” / “Find” actions |
| Competitor overlap | Similar features exist on established platforms | Validate an underserved workflow rather than relying on feature novelty |

---

### 1.7. Strategic Priorities & MVP Direction

#### 1.7.1 Core Product Experience

The proposed demonstration should show **both marketplace sides** through one connected scenario:

**Scenario:** A private organizer needs a venue and a DJ for a party in Berlin on a specific date. They select their role, provide basic event criteria, filter relevant listings, view available venues on a map, compare a short-notice offer, open a DJ profile, and send an inquiry. In a complementary supplier flow, a DJ or venue operator creates a listing that becomes discoverable.

**End-to-end steps:**

1. **Select role and create profile** — organizer, artist, event manager, supplier, or venue operator; demonstrate that roles can overlap.
2. **Publish a listing (supplier flow)** — category, description, expertise, location/service radius, price basis, and available dates.
3. **Search and filter (organizer flow)** — location, radius, category, budget/price, date, and relevant role-specific criteria.
4. **Explore results and venue map** — view listings and availability indicators, including one time-sensitive offer.
5. **View detail and inquire** — see a detailed profile and submit a local, simulated inquiry.

#### 1.7.2 MVP Priorities & Boundaries

| Priority | Included in prototype | Implementation constraint |
| --- | --- | --- |
| **P0** | Role selection and editable demo profile | Local state only; no real authentication |
| **P0** | Seeded provider, musician, and venue listings | Fictional names, data, and prices |
| **P0** | Functional category, date, location/radius, and price filters | Filter local sample data; no external search API |
| **P0** | Profile/detail pages and simulated inquiry | No actual messages, bookings, or financial transactions |
| **P1** | Venue map with availability indicators | Local/offline schematic or static map; no live tiles, geocoding, or APIs |
| **P1** | Last-minute discount example | Local fictional offer with transparent date and pricing |
| **P1** | Dual-role account demonstration | Show how the same user can offer and seek |
| **Out of scope** | Real payments, confirmed reservations, external messaging, live calendars, real user data, public reputation scores, AI API integrations | Reserved for a future production product |

**Data design principle:** Treat a user profile, its roles, a service listing, a venue listing, and an availability slot as related but distinct entities. Detailed definitions belong in `architecture.md`, not this Strategy section.

**Course constraints:** The required prototype must be a **functional web-technology-based application built with agentic coding**, with **no external APIs and no real data**. It must be accompanied by `evidence.md`, `product.md`, `design.md` (including Storybook), `architecture.md`, and a README, and submitted through GitHub repository commits. The assignment deadline is **11 December 2026 (end of day)**. See course source [C1] in `evidence.md`.

#### 1.7.3 Future Development Opportunities

The following belong **after** validation and are **not required for the MVP**:

- Real registration, authentication, profiles, and supplier verification.
- Integrated inquiry messaging, scheduling, quotation management, and bookings.
- Live venue calendars, dynamic offers, and calendar integrations.
- Reviews, moderation, dispute management, and trust controls.
- Provider dashboards, lead tracking, and professional account subscriptions.
- Optional recommendation or AI-assisted matching based on genuine user requirements and trustworthy data.
- Additional countries, languages, and event categories.

---

### 1.8 Strategy-to-Scope Handoff

The Strategy layer establishes the following design inputs for `product.md`:

| Input | Decision / direction | Next artifact |
| --- | --- | --- |
| **Primary product job** | Connect event needs with suitable people, spaces, and services | Scope: user stories and functional requirements |
| **Initial users** | Organizers searching; professionals publishing listings | Scope: role-specific journeys |
| **Core data** | Roles, profiles, listings, locations, dates, prices, availability | `architecture.md` and Scope |
| **Core screens** | Onboarding, marketplace, map, listing detail, inquiry | Structure and Skeleton |
| **Interaction priorities** | Discover, filter, inspect, inquire | Scope and Structure |
| **Validation** | Test findability, clarity, and workflow completion | `evidence.md` updates |

**Traceability rule:** Every high-priority feature in the future Scope section should identify a user need (`UNxx`) and product objective (`POxx`). Unsupported additions should be labeled as speculative or deferred.

---

### 1.9 Strategy Document Governance

- **Evidence owner:** `evidence.md` records sources, observed results, hypotheses, and open questions.
- **Strategy owner:** `strategy.md` records deliberate product and business choices made in response to that evidence.
- **Formal submission:** Copy or adapt this document into **Section 1 — Strategy** of the required `product.md`, which must also contain Scope, Structure, and Skeleton.
- **Revision trigger:** Revisit priority and differentiation claims after user interviews and competitor walkthroughs. Do not present untested targets as achieved results.

*Prepared as a working product strategy based on the team's stated concept and initial external desk research, not as a claim of validated product–market fit.*

---

## 2. Scope — Feature & Content Requirements

### 2.1 Scope purpose and approach

The Scope layer translates the **user needs (UN01–UN06)** and **product objectives (PO01–PO06)** in Section 1 into implementable requirements. It answers **what the prototype must do and what information it must contain**, without prescribing final screen arrangements or visual styling. Implementation decisions belong to [`architecture.md`](architecture.md); detailed presentation and reusable component rules will belong to [`design.md`](design.md).

**Milestone scope:** The 11:00–12:15 block covers **Scope and Structure**, alongside technical architecture. **Skeleton is not represented as completed here**; it follows in the 12:30–13:15 design block.

**Scope baseline:** A fictional, two-sided Berlin-themed event marketplace with a complete **search → evaluate → inquire** journey and a complementary **create profile → publish listing** journey. The prototype is browser-local, contains no real users or live provider information, and makes no real booking or communication request.

### 2.2 In-scope and out-of-scope boundary

| Priority | Experience | Explanation |
| --- | --- | --- |
| **P0: Must demonstrate** | Role selection and demo profile | Supports buyers, suppliers, and the marketplace identity model |
| **P0: Must demonstrate** | Publish and edit a service/venue listing | Enables the supply side, not merely a static catalog |
| **P0: Must demonstrate** | Search and filter fictional listings | Category, location/illustrative radius, date, advertised price and expertise |
| **P0: Must demonstrate** | Listing cards and detail pages | Clear service scope, relevant qualifications, location and price basis |
| **P0: Must demonstrate** | Simulated inquiry | Shows a meaningful post-discovery action with local-only confirmation |
| **P1: Distinctive if core works** | Schematic map + availability | Venue pins, date indicators, synchronized list/map results |
| **P1: Distinctive if core works** | Last-minute offers | Fictional discounted slots with date and comparable price units |
| **P1: Distinctive if core works** | Multiple active roles | One profile can find and offer services without a second login |
| **P1: Illustrative** | Searchable opportunity briefs | A musician can discover a fictional request for talent |
| **Excluded** | Real registration, user verification, payments, confirmed bookings, messaging, real-time calendars, reviews and AI matching | Requires real data, external systems, or substantial unvalidated development |

**Implementation order:** Finish every P0 requirement end to end before adding P1 polish. P1 examples should use the **same typed data and search logic**, not hard-coded screenshots unrelated to the functional flow.

### 2.3 Representative user stories

The stories follow the course's **User Story → Functional Requirements → Non-Functional Requirements → Screens** convention illustrated on slide 12. Personas are provisional, as explained in [`evidence.md`](evidence.md).

| Story ID | User story | User needs | Product objectives |
| --- | --- | --- | --- |
| **US-01** | As a musician, I want to present my skills and service area so that organizers can determine whether I am suitable for a gig. | UN03, UN04 | PO01, PO03 |
| **US-02** | As a venue operator, I want to publish a venue and its available dates so that organizers can discover open capacity. | UN04, UN05 | PO01, PO04 |
| **US-03** | As an event manager, I want to filter professionals by event location, expertise, availability, and price so that I can shortlist relevant suppliers. | UN01, UN02 | PO02 |
| **US-04** | As a private organizer, I want comparable listing information so that I can judge whether a DJ or venue fits my event. | UN03 | PO03 |
| **US-05** | As a private organizer, I want to view matching venues on a map so that I can see location and availability together. | UN02, UN05 | PO04 |
| **US-06** | As a venue operator, I want to advertise a discounted short-notice date so that interested organizers can notice an open slot. | UN05 | PO05 |
| **US-07** | As an organizer, I want to submit an inquiry after finding a match so that I can express interest in a specific service. | UN01, UN03 | PO06 |
| **US-08** | As a DJ who also organizes events, I want to offer and find services with the same profile so that I do not need multiple accounts. | UN06 | PO01 |
| **US-09** | As a musician, I want to discover event briefs seeking talent so that I can identify possible gigs. | UN04 | PO01, PO02 |

### 2.4 Functional requirements

A **functional requirement** is testable behavior. The priority, input, system response, and user-facing acceptance condition are specified below. IDs are also referenced in [`architecture.md`](architecture.md).

| ID | Priority | Functional requirement | Primary screens | Linked stories |
| --- | --- | --- | --- | --- |
| **FR-01** | P0 | Allow a user to select one or more role labels and select **Find** or **Offer** mode; roles must not force separate accounts. | SCR-01, SCR-02 | US-01, US-08 |
| **FR-02** | P0 | Create/edit a **fictional local profile** with role-relevant text fields such as headline, skills, base area and experience. | SCR-02 | US-01, US-08 |
| **FR-03** | P0 | Create, edit, publish and deactivate a local **service or venue listing**, requiring core category, description, location, price basis and role-specific attributes. | SCR-06 | US-01, US-02 |
| **FR-04** | P0 | Show a multi-category marketplace of published, fictional service and venue listings with consistent summary cards. | SCR-03 | US-03, US-04 |
| **FR-05** | P0 | Filter results through local text, category and expertise/tag controls. | SCR-03 | US-03 |
| **FR-06** | P0 | Filter by **maximum advertised price**, with explicit price units and quote-only handling, and by minimum capacity for venues. | SCR-03, SCR-04 | US-03, US-04 |
| **FR-07** | P0 | Filter by selected location/illustrative radius and event date using local fixture data; available-date matches must be coherent. | SCR-03, SCR-04 | US-03, US-05 |
| **FR-08** | P0 | Open a detail view with description, expertise, indicative price basis, location/service area and fictional availability information. | SCR-05 | US-01, US-04 |
| **FR-09** | P1 | Show date-specific venue/provider availability based on explicit matching local slots, not inferred live availability. | SCR-04, SCR-05 | US-02, US-05 |
| **FR-10** | P1 | Show an interactive, **offline SVG schematic map** of matching venues; list selection and map selection must correspond. | SCR-04 | US-05 |
| **FR-11** | P1 | Display eligible short-notice offers with available date and valid, comparable original/discounted prices. | SCR-08, SCR-05 | US-06 |
| **FR-12** | P0 | Validate and save a simulated local inquiry for a selected listing; explicitly confirm that nothing was sent or reserved. | SCR-07 | US-07 |
| **FR-13** | P1 | Show a small set of fictional organizer event requests/opportunities, searchable by category/date; no application or booking lifecycle. | SCR-03 | US-09 |

**Acceptance criteria — critical P0 path**

- **AC-01 (FR-01/02):** Selecting *Musician* and entering the required demo profile details creates an editable profile. Switching to *Find* retains the profile and its role labels.
- **AC-02 (FR-03):** A published fictional DJ listing appears in marketplace results; after deactivation, it does not appear in public results. Validation prevents publication without a title, category or location.
- **AC-03 (FR-04/05):** Changing category or expertise produces only matching published listings; clearing filters restores the original eligible set.
- **AC-04 (FR-06):** A maximum-price filter is labeled **“Advertised starting price”**. Each result shows `€/event`, `€/hour`, `€/day`, or **Request quote**; non-comparable price bases are not silently combined into a total cost.
- **AC-05 (FR-07):** Choosing a specific date excludes listings lacking a matching fictional `available` slot. Changing the selected area or illustrative radius updates the result count.
- **AC-06 (FR-08):** Opening a listing shows the same service category, price unit, location and owner reference as its marketplace card.
- **AC-07 (FR-12):** Submitting a valid inquiry displays **“Inquiry saved in this browser. Nothing was sent to the provider.”**; the application does not send a request or generate a confirmed booking.

**Acceptance criteria — distinctive P1 path**

- **AC-08 (FR-09/10):** With a date and category applied, every visible venue map marker corresponds to a venue in the filtered list; activating a marker identifies that same listing. A list remains available for non-map users.
- **AC-09 (FR-11):** A valid offer appears only when its linked venue/service slot is available and the offer is not expired. It visibly shows the original price, reduced price, unit and date, without implying a guaranteed reservation.
- **AC-10 (FR-13):** A fictional request can be found from a musician-oriented discovery path but does not imply a live contract, application process or paid booking.

### 2.5 Functional requirements / story / screen matrix

The matrix makes the product traceable in the format requested by the workshop.

| Requirement | User story | Non-functional requirements | Screens | Objective |
| --- | --- | --- | --- | --- |
| FR-01, FR-02 | US-01, US-08 | NFR02, NFR08 | SCR-01, SCR-02 | PO01 |
| FR-03 | US-01, US-02 | NFR05, NFR07, NFR08 | SCR-06 | PO01 |
| FR-04, FR-05 | US-03 | NFR01, NFR04, NFR08 | SCR-03 | PO02 |
| FR-06, FR-07 | US-03, US-05 | NFR03, NFR05, NFR10 | SCR-03, SCR-04 | PO02, PO04 |
| FR-08 | US-04 | NFR02, NFR03, NFR10 | SCR-05 | PO03 |
| FR-09, FR-10 | US-02, US-05 | NFR01, NFR02, NFR05 | SCR-04, SCR-05 | PO04 |
| FR-11 | US-06 | NFR03, NFR05, NFR10 | SCR-05, SCR-08 | PO05 |
| FR-12 | US-07 | NFR02, NFR06, NFR08, NFR10 | SCR-07 | PO06 |
| FR-13 | US-09 | NFR05, NFR10 | SCR-03 | PO01, PO02 |

### 2.6 Non-functional requirements

These are **targets to verify**, not measured accomplishments. The full technical interpretation and suggested tests appear in [`architecture.md`](architecture.md#8-non-functional-requirements).

| ID | Requirement | User-facing expectation |
| --- | --- | --- |
| **NFR01** | Responsive layout | Works on mobile, tablet and desktop without losing core tasks |
| **NFR02** | Keyboard and semantic accessibility | Forms, dialogs, filters, map controls and links work without a mouse |
| **NFR03** | Visual legibility | Readable contrast and clarity; price/availability not conveyed solely by color |
| **NFR04** | Local performance | Filters give immediate feedback over the small fictional dataset |
| **NFR05** | Consistent application state | Cards, list results, map and detail information remain coherent |
| **NFR06** | Privacy by design | No real accounts, sensitive data, delivered messages or external APIs |
| **NFR07** | Maintainability | Reusable typed components and domain logic for agentic development |
| **NFR08** | Error recovery | Clear validation, empty-result states and safe handling of invalid routes |
| **NFR09** | Browser compatibility | Works in current mainstream browsers where tested |
| **NFR10** | Honest demo labeling | Fictional listings, availability and inquiries are clearly identified as demonstrations |

### 2.7 Content requirements

The product must define **what information is displayed**, not merely what components exist. All content is fictional for the assignment.

| Content ID | Content object | Required information | Owner / source |
| --- | --- | --- | --- |
| **CR-01** | Demo user/profile | Display name, role(s), headline, base area, skills or specialization, descriptive bio | Local fictional profile fixture or demo entry |
| **CR-02** | Service listing | Category, title, description, owner, expertise tags, base location, radius, indicative price with unit | Local service record |
| **CR-03** | Venue listing | Title, fictional venue details, area/illustrative map position, capacity, price with unit, amenities | Local venue record |
| **CR-04** | Availability | Date, explicit local available/unavailable state, appropriately labeled source | Local availability slot |
| **CR-05** | Special offer | Associated listing and date, original price, offer price, matching price unit, expiration, “demo” tag | Local offer record |
| **CR-06** | Search results | Relevant preview, applied filters, result count, accessible empty state | Derived from local catalog |
| **CR-07** | Organizer event brief | Event type, date, selected area, budget or advertised price limit, requested categories | Local draft/EventRequest |
| **CR-08** | Simulated inquiry | Target listing, requester display name, message, optional event date, status “saved locally” | Local inquiry record |
| **CR-09** | Trust/disclaimer copy | Persistent “Fictional demo data”; illustrative distances; no sent inquiries or confirmed bookings | Shared UI copy |

**Copy discipline:** Use words such as **“sample,” “indicative,” “demo availability,” and “inquiry saved locally.”** Avoid **“verified,” “available now,” “booked,” “confirmed,”** or **“provider contacted”** when the action has not occurred.

### 2.8 Data coverage for the demo

A useful demonstration set should cover each role, at least two different price bases, positive and negative date matches, different fictional locations, one multi-role user, venue capacity differences, and valid/expired offer examples. A recommended starting range is **8–12 fictional profiles, 11–14 listings, and 2–3 offers**; these are planning targets, not collected market data. The fixtures and referential-integrity rules are specified in [`architecture.md`](architecture.md#5-data-model).

---

## 3. Structure — Interaction Design & Information Architecture

### 3.1 Structure objectives

The Structure layer defines **how users move through the product, how the information is organized, and how the same data supports different roles**. EventGrid must make two directions equally understandable:

- **Find:** Search, narrow results, inspect details and submit a local inquiry.
- **Offer:** Create a profile, publish a listing, manage dates and become discoverable.

A role influences recommended shortcuts and fields but must **not lock a user into one marketplace side**. This supports **UN06** and avoids building isolated apps for musicians, organizers and venues.

### 3.2 Primary navigation and sitemap

Recommended top-level navigation: **Explore**, **Map**, **Offers**, **My Listings / Profile**. The landing page has distinct actions **Find Services** and **Offer a Service**. `Map` and `Offers` are P1 navigation entries and should only be prominent when implemented.

```mermaid
flowchart TD
    H[Home / Landing SCR-01] --> A[Choose role / Profile SCR-02]
    H --> E[Explore marketplace SCR-03]
    A --> E
    A --> L[Create or edit listing SCR-06]
    E --> D[Listing detail SCR-05]
    E --> M[Venue map SCR-04]
    E --> O[Special offers SCR-08]
    E --> R[Fictional opportunity briefs P1]
    M --> D
    O --> D
    R --> D
    D --> I[Simulated inquiry SCR-07]
    L --> ML[My listings SCR-06]
    ML --> E
    I --> E
```

**Information architecture principle:** Users should understand the difference between a **profile** (who offers it), a **listing** (what is being offered), an **event request** (what an organizer needs), an **availability slot** (a specific date), and a **special offer** (a discounted listing/date). These are distinct content types even when displayed together.

### 3.3 Screen inventory and responsibility

| Screen ID | Screen / route | Primary question answered | Main content | Primary action |
| --- | --- | --- | --- | --- |
| **SCR-01** | Home `/` | What can I do here? | Value proposition, audience examples, clear Find/Offer choices, demo disclaimer | Start discovering or offering |
| **SCR-02** | Role/Profile `/start`, `/profile` | Who am I and what can I provide or seek? | Selected roles, headline, skills, base area, edit controls | Save demo profile |
| **SCR-03** | Explore `/explore` | Which listings fit my criteria? | Search, filters, result count, cards, empty state | Open listing / refine search |
| **SCR-04** | Map `/map` (P1) | Where are suitable venues and which dates match? | Schematic markers plus synchronized listing results | Inspect venue |
| **SCR-05** | Listing detail `/listings/:listingId` | Is this a suitable match? | Scope, expertise, price basis, area, date, owner, offer if applicable | Inquire |
| **SCR-06** | Create/manage listing `/listings/new`, `/my-listings` | What can I offer? | Role-specific form, publication state and listing list | Publish/edit/deactivate |
| **SCR-07** | Inquiry `/inquiries/new/:listingId` | How do I express interest? | Selected listing summary, message fields, local-only confirmation | Save demo inquiry |
| **SCR-08** | Offers `/offers` (P1) | Which dates have sample short-notice offers? | Offer cards, original/reduced rate, date and category | View listing |

`SCR-03` may also show **seeded event opportunity briefs** (P1) in an explicit tab or content category. It must not mix requests for talent with providers advertising talent without clearly labeling their type.

### 3.4 Interaction flow A — organizer finds and inquires

**Primary user:** Private organizer or event manager. **Required:** P0; map/offer branches are P1.

```mermaid
flowchart TD
    A[Select Find Services] --> B[Optional demo role / profile]
    B --> C[Set event date, area, radius, category and budget]
    C --> D[Explore results]
    D --> E{Suitable listing found?}
    E -- No --> F[Adjust filters / clear constraints]
    F --> D
    E -- Yes --> G[Open listing details]
    G --> H{Want to inquire?}
    H -- No --> D
    H -- Yes --> I[Complete local inquiry]
    I --> J[Confirmation: saved locally, not sent]
```

- If no results match, show the applied filters and direct actions **Clear filters** or **Change date**.
- If a selected listing is missing or inactive, return to a safe **Not found** state without displaying stale details.
- If the chosen date is unavailable, the detail page must not suggest the provider is bookable on that date.
- An optional **Map** action applies the **same filters**, and returns to the corresponding listing detail.
- An optional **Offer** card opens the **same listing detail** with the discount and date visible.

### 3.5 Interaction flow B — musician or supplier publishes a service

**Primary user:** Musician/DJ, event manager offering services, or equipment/personnel supplier. **Required:** P0.

1. From Home, choose **Offer a Service**.
2. Select an appropriate supplier role (a previous organizer role may remain selected).
3. Complete the fictional profile fields relevant to the role.
4. Open **Create Listing** and select a service category.
5. Enter title, summary, expertise/genres, illustrative area/radius, price and price unit, and optional available dates.
6. Review validation messages, then **Publish demo listing**.
7. See the listing under **My Listings**; opening **Explore** with compatible filters shows it in the same local catalog.
8. Edit or deactivate the listing; the Explore view updates accordingly.

**Failure handling:** Show inline field guidance rather than generic errors. If storage is unavailable, edits may remain available only for the active session and the user should be informed.

### 3.6 Interaction flow C — venue operator surfaces availability and an offer

**Primary user:** Fictional venue operator. **Required:** Venue listing P0; map and offer P1.

1. Select **Venue Operator** as a role and create or edit a local venue listing.
2. Provide a fictional area, synthetic marker position, capacity, amenities, starting price and unit.
3. Add an available demo date; do not auto-claim availability for other dates.
4. If P1 offers are implemented, create a discount linked to that specific available slot.
5. The published venue appears in the marketplace; with the matching date selected it also appears on the local map.
6. The offer appears in **Offers** only when it meets eligibility rules; it links back to the venue detail page.

**Failure handling:** Prevent invalid offers when the slot is missing, unavailable, expired, or uses incompatible price units. Never imply the slot is reserved through an inquiry.

### 3.7 Interaction flow D — professional switches sides

**Primary user:** A multi-role DJ/event organizer. **P1 demonstration of UN06.**

- After publishing a DJ listing, the user chooses **Find Services**.
- Their profile and DJ listing remain intact.
- The user searches for a venue or sound provider, views details and submits a local inquiry.
- Returning to **My Listings** shows the original DJ listing, demonstrating one account and two marketplace behaviors.

This is a **single-session role/mode switch**, not multi-account authentication.

### 3.8 Search-result and filtering behavior

**Filter groups:** What (category/keywords/expertise), Where (selected demo location + illustrative radius), When (date), Price (advertised amount and price unit), Venue-specific (minimum capacity), and **Offers only** (P1).

**Application rules:**

1. Results are drawn from locally published fictional listings.
2. Filters use **AND** across groups; selections within a tag group may use **OR** if clearly indicated.
3. The date constraint requires a matching local **available** slot.
4. With no date selected, present **“Select a date to check demo availability”** rather than green live-availability claims.
5. Prices show a unit; a quote-only entry is not treated as zero euros.
6. A consistent result count and empty state are visible after each change.
7. Search and map use the same data selector; no asynchronous remote fetch is required.
8. The reset action clears search criteria without erasing the fictional user profile or published demo listings.

### 3.9 Information hierarchy within a listing

| Priority | Service listing | Venue listing | Rationale |
| --- | --- | --- | --- |
| **First** | Service title, category, performer/provider | Venue title, area, type | Establish what is available |
| **Second** | Genres/expertise, service radius | Capacity, amenities, synthetic map area | Establish suitability |
| **Third** | Advertised price **and unit** | Advertised price **and unit** | Establish basic cost context |
| **Fourth** | Explicit availability/date status | Explicit availability/date status | Establish demo time fit |
| **Fifth** | Description, portfolio examples | Description, venue details | Support consideration |
| **Action** | View details → Inquire | View details → Inquire | Support the next step without simulating booking |

For valid P1 offers, show the **offer date, original price, new price and unit** next to the related listing, not as an isolated price with missing context.

### 3.10 Empty, error, success and offline states

| State | Required response |
| --- | --- |
| Zero matching results | Explain that no fictional listings match; show **Clear filters** and selected criteria |
| Profile incomplete | Show field-specific validation and preserve entered data |
| Listing creation failed | Highlight relevant fields; do not silently publish incomplete content |
| Invalid route/listing ID | Display **Listing not found** with an Explore navigation action |
| Selected date not available | Say **No demo availability shown for this date** |
| Expired or inconsistent offer | Hide from active offers and omit discounted price from normal display |
| No browser storage access | Keep app usable in memory where possible; show a brief persistence notice |
| Inquiry saved | Show **Saved locally — not sent** with a way back to the listing or Explore |
| Demo reset | Confirm that only local EventGrid demo data was reset |
| Map inaccessible or not displayed | Provide the same venue details and navigation through the list view |

### 3.11 Requirements-to-screen mapping

| Screen | Main requirements | Key user needs | Main product objective |
| --- | --- | --- | --- |
| SCR-01 | FR-01 | UN01, UN04, UN06 | PO01 |
| SCR-02 | FR-01, FR-02 | UN04, UN06 | PO01 |
| SCR-03 | FR-04, FR-05, FR-06, FR-07, FR-13 | UN01, UN02 | PO02 |
| SCR-04 | FR-06, FR-07, FR-09, FR-10 | UN02, UN05 | PO04 |
| SCR-05 | FR-08, FR-09, FR-11 | UN03, UN05 | PO03, PO05 |
| SCR-06 | FR-02, FR-03 | UN04, UN06 | PO01 |
| SCR-07 | FR-12 | UN01, UN03 | PO06 |
| SCR-08 | FR-11 | UN05 | PO05 |

### 3.12 Scope-to-Skeleton handoff (next workshop phase)

The following are the **defined inputs**, not a completed Skeleton specification:

- **Screens and routes:** SCR-01–SCR-08 as defined above.
- **Information priorities:** first identify the provider or venue, then suitability, advertised price unit, fictional availability and inquiry action.
- **Navigation model:** prominent **Find / Offer** choice, shared top-level Explore, optional Map and Offers, clear Profile/My Listings access.
- **Interaction states:** defaults, filters applied, selected marker, validation errors, empty search, local confirmation, and explicit demo limitations.
- **Reusable UI candidates:** site navigation, role chip, profile form, search field, filter bar, service card, venue card, availability badge, offer badge, schematic map marker, detail panel, inquiry form, empty state, feedback banner.

In the **12:30–13:15** design block, these inputs should be developed into **Skeleton: Interface Design, Navigation Design, and Information Design**, along with the design system and actual Storybook component stories in `design.md`.

---

## Milestone Review & Outstanding Work

### Completed as proposed documentation in this file

- Strategy is incorporated from the existing working [`strategy.md`](strategy.md), with its source wording preserved and heading depth adjusted for the PRD.
- Scope identifies user stories, functional requirements, non-functional targets, fictional content, and acceptance criteria.
- Structure describes the primary navigation, page inventory, role-based interactions, information architecture and state behavior.

### Still required for final course submission

- **Section 4 — Skeleton:** Develop actual interface/navigation/information design in the next workshop phase; this is **not yet a completed section**.
- **`design.md` including Storybook:** Specify and implement the design system and its component stories.
- **Prototype, tests, and README:** Build the working web app with agentic coding and provide instructions.
- **Evidence updates:** Validate the hypotheses in [`evidence.md`](evidence.md) through actual user research where feasible.

**Status caution:** This is a specification, not proof that a prototype, user interviews, or validation tests have been completed. The assignment ultimately requires **one** `product.md` with Strategy, Scope, Structure and Skeleton.


---

## 4. Skeleton — Interface Design, Navigation Design & Information Design

The **Skeleton** layer translates the previously defined **Structure** (screen responsibilities, interaction flows, information architecture and requirements) into concrete decisions about **where controls and information appear**, **how users move among views**, and **what they see at each decision point**. It does not introduce new business functionality or override Strategy, Scope or Structure.

**Product name and preservation:** The approved product name is **GIG**. Sections 1–3 above retain the earlier working name **EventGrid** because they are intentionally preserved, including their original headings and milestone notes. These names refer to the **same product**. Updating older branding in those sections, if desired, is a separate editorial decision and is **not part of this Skeleton-only change**.

**Source and status convention:**

- **[E] Export-observed:** Evidenced in the supplied **GIG APP** Figma Make export (`src/App.tsx` / `src/index.css`) and documented in [`design.md`](design.md). This is a code export of the design, **not** a claim that native Figma frame IDs or variable definitions were inspected.
- **[PRD] Specified:** Already required by **FR-01–FR-13**, **AC-01–AC-10**, **SCR-01–SCR-08**, or the preceding Structure layer. The export may not yet fulfill it fully.
- **[R] Recommended:** A necessary implementation, usability or accessibility refinement consistent with the existing requirements; **not** a claim about an approved Figma screen.
- **[NS] Not specified:** Not demonstrable from supplied sources. Do not invent a Figma link, a frame/node identifier or a completed interaction.

**Priority boundary:** **P0** covers role selection, editable local profiles, local listing publication, discovery/filtering, details and a simulated local inquiry. **P1** covers schematic map, explicit date availability, last-minute discounted offers, dual-role demonstration and optional opportunity briefs. The extra Events, Gigs/application, budgeting and urgent-request flows in the visual export are **reference material, not automatic additions to MVP scope**.

**Design reference:** [`design.md`](design.md) documents the exported visual system and component inventory. The design is **mobile-first**, using a `390 × 844` reference, a centered shell with `max-width: 480px`, near-black surfaces, high-contrast typography and red accents. **Actual Figma frame IDs and public frame URLs are [NS]**; references in this section identify export components instead of fabricated frame addresses.

### 4.1 Interface Design

#### 4.1.0 Application shell and shared composition

| Interface region | Skeleton specification | Source / status |
| --- | --- | --- |
| **Global frame** | A vertically scrolling, narrow application shell; dark canvas, light text, red primary emphasis; content arranged in bounded sections rather than a wide desktop dashboard. | **[E]** `phone-shell`, `viewport`, `app-scroll` |
| **Top bar** | Persistent brand header containing `GIG.` and a brief network descriptor; placed above the current content view. | **[E]** `TopBar`, `.topbar` |
| **Main viewport** | Approximately **18px** horizontal content gutters with clear hierarchy between screen title, filters, cards and actions; content must clear both fixed bars. | **[E]** `.content-section`, app CSS |
| **Bottom navigation** | Persistent **Home / Explore / Events / Gigs / Profile** tabs, with icon and label; the active tab has a visible selected state. | **[E]** exported tab model; *Events/Gigs are not required P0 flows* |
| **Sub-view header** | Contextual back/close action plus title; used when entering profile editing, listing details, create listing and inquiry. | **[E]** screen headers / back controls |
| **Primary actions** | Strongly contrasted red buttons; secondary/cancel actions remain distinguishable; action wording describes the effect (`Show Results`, `Publish Demo Listing`, `Save Inquiry`). | **[E]** visual button hierarchy; **[R]** PRD-specific labels |
| **Discovery cards** | Image-first card followed by category/title, city or service area, price with **unit**, date/availability and action. Media must not displace essential comparable data. | **[E]** `MarketListingCard`; **[PRD]** FR-04, FR-08, AC-04 |
| **Search/filter controls** | Search field, horizontal category chips, dedicated **Filter** trigger and a full-height filter sheet; show active filters and result count near the listing area. | **[E]** `Explore`, `FilterSheet` |
| **Map** | Local schematic/SVG city canvas with selectable pins, a result-list alternative, map/list toggle and selected-place preview. | **[E]** `CityMap`; **[PRD]** FR-10 |
| **Forms** | Stacked, visibly labeled inputs with context-specific choices for role, expertise, location, radius, price unit, availability and inquiry message; error message placed beside the relevant field. | **[E]** `RoleSelection`, `EditProfile`, `CreateListingScreen`, `InquiryScreen`; **[R]** consistent error association |
| **Feedback** | Empty results, validation errors, locally saved success and no-storage notices appear in context, using understandable text rather than color alone. | **[E]** some `EmptyState`/feedback patterns; **[PRD]** §3.10 |

**Layout rule:** The supplied export **does not** define a separate widescreen desktop information architecture or a desktop filter sidebar. Do not replace the approved mobile shell with a newly invented desktop dashboard in this specification. Responsive refinements are described in §4.4.

#### 4.1.1 Screen Inventory

The **SCR** identifiers are inherited unchanged from §3.3. The last column identifies a real **export component or screen name**, **not** a native Figma frame ID. P1 screens may be only partially represented in the design export.

| Screen ID | Screen / PRD destination | Primary users | Purpose and primary action | Linked requirements | Figma Make export reference / fidelity |
| --- | --- | --- | --- | --- | --- |
| **SCR-01** | Home `/` | All roles | Explain GIG and direct the user to **Find** or **Offer** | FR-01 | `Home`, `TopBar` **[E]**; exact Find/Offer wording **[PRD]** |
| **SCR-02** | Role selection `/start`; profile `/profile` | All roles, including multi-role | Choose role(s), create/edit a fictional profile and save locally | FR-01, FR-02 | `RoleSelection`, `EditProfile`, `Profile` **[E]** |
| **SCR-03** | Marketplace `/explore` | Organizers, musicians, suppliers | Search, apply filters, inspect matching listings | FR-04–FR-07; FR-13 (P1) | `Explore`, `FilterSheet`, `MarketListingCard` **[E]** |
| **SCR-04** | Map `/map` (P1) | Venue seekers and organizers | Select a marker or list item to inspect a venue | FR-06, FR-07, FR-09, FR-10 | `CityMap` inside Explore **[E]**; dedicated route **[NS]** |
| **SCR-05** | Listing detail `/listings/:listingId` | All search users; owner context | Assess a listing and choose **Send Inquiry** | FR-08, FR-09, FR-11 | `ListingDetails` **[E]** |
| **SCR-06** | Create/manage `/listings/new`, `/my-listings` | Musicians, providers, venue operators | Enter a listing and **Publish Demo Listing**; edit/deactivate as owner | FR-02, FR-03 | `CreateListingScreen` **[E]**; full deactivation behavior to verify |
| **SCR-07** | Inquiry `/inquiries/new/:listingId` | Organizers and other service seekers | Complete and **Save Demo Inquiry**; show no-send confirmation | FR-12 | `InquiryScreen` **[E]**; exact success statement required by PRD |
| **SCR-08** | Offers `/offers` (P1) | Organizers, venue operators, suppliers | Inspect eligible discounted date offers; open underlying listing | FR-11 | Urgency badges/requests **[E]**, but complete venue-discount screen **[NS]** |

**Reference-only views:** `Events`, `EventProjectDetail`, `CreateEventWizard`, `Gigs`, `ApplicationScreen`, `UrgentRequestsHub`, `FavoritesScreen`, `TrendingScreen`, and `DesignSystemScreen` appear in the export. They are **not additional numbered MVP screens**; their visual patterns may be reused where already relevant. The built-in `DesignSystemScreen` is **not a substitute for Storybook**.

#### 4.1.2 Screen-Level Interface Specifications

##### SCR-01 — Home / Landing (P0)

- **Purpose and audience:** Explain GIG's two-sided marketplace to newcomers, whether they want to find services or offer them; support **UN01, UN04 and UN06**.
- **[E] Layout:** Fixed `GIG.` top bar; large editorial hero/headline; photography or media panel; featured provider, opportunity and event content; persistent five-tab navigation. The hero and content occupy stacked mobile sections.
- **Information priority:** Product promise → immediate **Find Services / Offer a Service** choice → recognizable service categories → representative fictional content → explanation of demo data.
- **[PRD] Inputs/actions:** No required form fields at this stage. **Find Services** leads to SCR-03, with role selection optional; **Offer a Service** leads to SCR-02 and subsequently SCR-06. The user can use bottom Explore navigation directly.
- **[R] Feedback:** Use active focus/pressed feedback for calls to action and an explicit small label such as **“Demo — fictional providers and availability.”** Do not suggest featured listings are verified real businesses.
- **[E] Responsive:** Retain the compact mobile shell and vertical stacking; the hero title compresses at the narrow-screen CSS breakpoint. Wider screens show the centered mobile shell, not a separate desktop page.
- **Trace:** FR-01; SCR-01; PO01. Additional feed tiles in the export remain reference content unless linked to approved requirements.

##### SCR-02 — Role Selection, Profile View and Edit (P0)

- **Purpose and audience:** Support musicians, DJs, suppliers, venues, event managers and private organizers; let one person **offer and find services** without duplicating an account.
- **[E] Layout:** Role-selection cards with selected styling; an edit profile form with stacked fields; a profile page with cover/avatar, name, role and supplementary information; back/navigation affordances.
- **[PRD] Inputs:** Role labels (multiple where useful); Find/Offer intention; profile name or headline; profile description; base area; role-appropriate skills, genre, expertise, service radius and indicative price information where relevant. Store only fictional data.
- **[E] Components:** `RoleOptionCard`, `ProfessionalRoleChip`, `ProfileHeader`, `FormField`, `PrimaryButton`, contextual back action.
- **Primary action:** **Save Demo Profile**; secondary action **Back** / change role. Previously selected roles and an existing service listing must survive switching to Find mode (**AC-01**).
- **[PRD/R] Validation and feedback:** Required-field guidance appears inline; invalid submissions do not overwrite a valid existing demo profile. Show **“Profile saved locally”** rather than implying a registered account.
- **Navigation:** Role selection → edit or view profile; profile → SCR-06 to offer, or SCR-03 to search; bottom Profile returns to profile context.
- **Responsive:** Stack role cards and fields vertically; keep selected states readable without relying only on the red border; avoid clipped action buttons above the bottom tab bar.
- **Trace:** FR-01, FR-02; AC-01; UN04, UN06; PO01.

##### SCR-03 — Explore Marketplace and Advanced Filters (P0)

- **Purpose and audience:** Allow organizers and other users to discover performers, technical services, personnel and venues through comparable results.
- **[E] Layout:** Title and search bar → horizontal category-chip row → a **Filter / Refine Results** trigger → visible result count → vertical image-first listing cards. Filters open in a dark full-height sheet with a header, **Reset**, labeled criteria and fixed **Show Results** footer.
- **[E] Inputs:** Search text; category and expertise; city; illustrative radius; event date; availability choice; maximum budget; minimum venue capacity. The export uses UK-oriented locations and GBP labels; **this is an observed reference, not a decision to change the Berlin/EUR PRD pilot**.
- **[PRD] Result model:** Display only eligible local published listings. Combine filter groups consistently, preserve a coherent result count, and allow clear/reset without clearing profile/listing data. Maximum price refers to **advertised starting price** with explicit unit, not a total guaranteed price (**AC-03–AC-05**).
- **Primary actions:** Apply filters, clear filters, open card detail (SCR-05); **List / Map** opens the shared-filter map (SCR-04, P1). **Offer a Service** or create action opens SCR-06 in the supplier flow.
- **[E/R] Feedback:** Selected chips, active filter count and empty state. **[R]** On zero results, include **Clear Filters / Change Date**, not only decorative empty copy. Date selections must use actual fictional availability slots, not string similarity or invented live status.
- **[E] Responsive:** A scrollable chip row and overlay filter sheet replace a permanent sidebar. Keep search and filter affordances accessible within the mobile shell and above safe-area overlays.
- **Trace:** FR-04–FR-07, FR-13 (P1); AC-03–AC-05; UN01, UN02; PO02.

##### SCR-04 — Schematic Venue Map (P1)

- **Purpose and audience:** Help users evaluate relevant venues by synthetic proximity and date availability without external mapping services.
- **[E] Layout:** `CityMap` displays a dark local SVG street illustration; map/list toggle; search and category controls; selectable red map pins; selected-pin preview card near the bottom.
- **[PRD] Information:** Venue or supplier name, area, service type, capacity if relevant, price with price unit and **date-specific demo availability** where a matching slot is present. Mark the geographic illustration as schematic; **do not claim real coordinates or travel times**.
- **Input/action:** Use the same category, date, area/radius, price and capacity filters as SCR-03; select a marker or its list counterpart; preview and open SCR-05; switch back to list without discarding filter context.
- **[R] Synchronization:** Visible markers and visible venue results must be produced by the **same filtered selector**. Selecting one identifies the matching card; all map content must have keyboard-operable list equivalents (**AC-08**).
- **[R] Feedback:** Selected marker state, empty filtered map with explanatory text and an option to return to list; the map never replaces the only path to a listing. No geolocation prompt or map tile loading.
- **[E] Responsive:** Pins and preview card remain operable inside the mobile width; reserve space for fixed header/tab bar, avoid covering key map controls with overlays.
- **Trace:** FR-06, FR-07, FR-09, FR-10; AC-08; UN02, UN05; PO04.

##### SCR-05 — Listing Detail (P0; availability and offers P1)

- **Purpose and audience:** Enable comparison of a selected musician, service provider or venue before an inquiry; allow owners to access editing actions when viewing their own listing.
- **[E] Layout:** Large visual header/hero; visible back and save actions; listing heading; category and location; price; description; expertise, portfolio or venue attributes; a prominent inquiry CTA; contextual owner controls.
- **Information hierarchy:** Identity/what is offered → suitability (skills, genres, service area, capacity) → advertised price **and basis** → selected-date status → examples/details → action. A P1 offer is attached to the same listing and date rather than presented as detached discount text.
- **Primary actions:** **Send Inquiry** → SCR-07. Secondary: return to filtered SCR-03/SCR-04, save as a demo preference if enabled, owner **Edit / Deactivate** through SCR-06.
- **[PRD] Consistency:** Display the same listing ID, category, owner, locale, and pricing metadata shown by its card (**AC-06**). Unknown availability must be described as unknown; an inquiry does not reserve the date.
- **[R] Error handling:** An invalid/inactive listing ID shows a **Listing Not Found** state and Explore CTA. If an example image is missing, display a stable local placeholder with no loss of primary information.
- **[E] Responsive:** Vertically stack media, detail text and CTA; keep back and save actions keyboard accessible and clearly labeled.
- **Trace:** FR-08, FR-09, FR-11; AC-06, AC-09; UN03, UN05; PO03, PO05.

##### SCR-06 — Create, Edit and Manage Listing (P0)

- **Purpose and audience:** Let musicians, venues, event managers offering services and other providers publish a discoverable **fictional local listing**.
- **[E] Layout:** Dedicated `CreateListingScreen` with screen header/back action and labeled form fields; primary save/publish button; editing reuses the same screen. Related profile shortcuts provide access from supply-side context.
- **[PRD] Required inputs:** Listing title, category, description, owner/profile reference, fictional service area, price amount and **unit** or “Request quote”; role-specific expertise/genre or venue capacity/amenities and optional available dates. A local published/deactivated state is required.
- **Primary actions:** **Publish Demo Listing** or **Save Changes**. Secondary: Cancel, open My Listings, Edit, Deactivate. Owner controls must not appear for unrelated fictional listings.
- **[PRD] Validation and feedback:** Stop publication without required title/category/location; retain the draft and highlight individual invalid fields. Confirm **“Demo listing saved locally”**. The result becomes searchable immediately; deactivation removes it from public results (**AC-02**).
- **[R] Field states:** Preserve user input when switching subtype only where coherent; present price basis explicitly; prevent invalid price/date values and duplicated/conflicting sample availability slots.
- **[E] Responsive:** One-column form, large tap targets, visible labels and safe-area clearance; avoid the keyboard covering the publish control.
- **Trace:** FR-02, FR-03; AC-02; UN04, UN06; PO01.

##### SCR-07 — Inquiry and Local-Only Confirmation (P0)

- **Purpose and audience:** Complete the discover → evaluate → inquire journey without implying a real booking or sent message.
- **[E] Layout:** Dedicated `InquiryScreen` with listing context, back control, labeled inquiry form and submission action. A confirmation state is part of the intended flow.
- **[PRD] Input:** Selected listing ID; fictional organizer name or active demo profile; relevant event date, request text and any fields already established in the earlier inquiry requirement. Do not ask for or transmit actual contact information.
- **Primary action:** **Save Demo Inquiry**. Secondary: Back to SCR-05 and then to the preserved filtered discovery view.
- **[PRD] Validation:** Required message and listing context; invalid input remains editable with field-specific help. A valid submission writes only to local demo state; no email, chat, reservation or provider notification is generated.
- **Required success copy (AC-07):** **“Inquiry saved in this browser. Nothing was sent to the provider.”** Display a clear **Return to Listing** or **Explore More** action.
- **[R] Accessible feedback:** Status announced in text (and accessible live region where appropriate); storage failures show a neutral notice if the action cannot be persisted beyond the session.
- **[E] Responsive:** Stacked form controls and contextual listing summary; usable keyboard focus and a visible CTA above the fixed navigation area.
- **Trace:** FR-12; AC-07; UN01, UN03; PO06.

##### SCR-08 — Last-Minute Offers (P1; not fully evidenced as a standalone screen)

- **Purpose and audience:** Expose valid time-limited discounts on previously unbooked fictional venue/service availability slots, without treating an urgent personnel request as a discounted inventory offer.
- **[E] Visual reference:** The export uses urgency badges and cards in some opportunity/urgent-request views. **[NS]** It does not prove a complete **discounted venue-date offer page** with the PRD's linked slots and comparable original/reduced pricing.
- **[R] Proposed composition consistent with existing cards:** Offers heading, optional date/category selectors, list of `MarketplaceCard`/`VenueCard` variants with `OfferBadge`, original price, lower offer price, price unit, valid event date, area and owner; each card opens SCR-05.
- **[PRD] Eligibility:** The offer is linked to a published listing, a matching `available` slot, comparable price units, and an unexpired validity period; invalid/expired offers do not appear as active (**AC-09**). Where the architecture uses a fourteen-day “last-minute” window, identify it as a prototype assumption rather than an industry fact.
- **Feedback:** Empty offers view explains that no fictional discounted dates match; clear criteria rather than imply unavailable real inventory. No **Book Now**, guarantee or payment action.
- **Responsive:** Reuse narrow listing-card layout; do not create a new multi-column page lacking Figma approval.
- **Trace:** FR-11; AC-09; UN05; PO05.

#### 4.1.3 Interface States, Validation and Feedback

| Screen/component | Observed design [E] | Required behavior from PRD [PRD] or recommendation [R] |
| --- | --- | --- |
| **Primary/secondary actions** | Default, pressed, disabled, loading, success and error samples in `DesignSystemScreen`. | **[R]** All actionable buttons have a visible keyboard focus state; disabled submit explains what is missing. |
| **Role cards** | Selected/unselected borders and check marks in `RoleSelection`. | **[PRD]** Multi-selection persists on changing to Find mode; expose state by text/icon and `aria-pressed`. |
| **Category chips** | Active red vs inactive dark state in Explore. | **[R]** Expose active status programmatically, not red alone; clear selection when resetting filters. |
| **Search results** | Count and empty-state pattern in Explore. | **[PRD]** Show no-results explanation, selected criteria, **Clear Filters** and optional **Change Date**. |
| **Filter sheet** | Open/closed, Reset and Show Results. | **[R]** Treat as an accessible modal: focus on open, Escape/Close, restore focus, prevent scrolling behind the sheet. |
| **Inputs/forms** | Labels and sample invalid field style in the export. | **[PRD/R]** Inline error text, `aria-invalid`, error-to-field association, focus first invalid control on submit. |
| **Date availability** | Status text/badges and date selectors. | **[PRD]** No selected date → invite checking; selected date → report only matching available fixture slots; unavailable/unknown is not “Available now.” |
| **Map marker** | Red selected marker and bottom preview in `CityMap`. | **[PRD]** Selected marker maps to filtered list item; show named keyboard target and list alternative. |
| **Last-minute offer** | Urgent-style visual labels. | **[PRD]** Date, original/reduced amounts, basis, validity and associated available slot must all match; expired offers are hidden. |
| **Inquiry submission** | Inquiry screen and completion treatment. | **[PRD]** Local-only success copy exactly as **AC-07**; no sent/reserved implication. |
| **Invalid listing / missing media** | Empty/fallback patterns appear elsewhere. | **[PRD/R]** “Listing not found” → Explore; missing image → local placeholder; never render an empty page. |
| **Storage access failure** | Not established by visual export **[NS]**. | **[PRD]** Continue in memory when possible; explain that changes may not persist; offer reset/retry as appropriate. |
| **Active navigation** | Five-tab bar has selected state. | **[R]** Mark active destination programmatically; preserve return context across nested detail/inquiry flows. |

**Interaction criterion:** A state may be called **implemented** only after the agentic prototype is tested. A drawn variant or code-export component is a **design reference**, not proof that the final coursework application meets the acceptance criteria.

### 4.2 Navigation Design

#### 4.2.1 Navigation Structure

The Figma export and the existing PRD express **different levels of navigation detail**; neither is silently replaced:

1. **[E] Visible app navigation:** Five persistent tabs — **Home, Explore, Events, Gigs, Profile** — plus nested back/close controls and Explore's **List / Map** toggle.
2. **[PRD] Core functional paths:** Home (`SCR-01`), Role/Profile (`SCR-02`), Explore (`SCR-03`), Map (`SCR-04`, P1), Listing Detail (`SCR-05`), Create/Manage (`SCR-06`), Inquiry (`SCR-07`), Offers (`SCR-08`, P1).
3. **[R] Alignment without scope expansion:** Keep the export's visual tab styling. The app may render Events and Gigs as design references, but these tabs must not be treated as completed marketplace functionality unless the relevant existing requirements are implemented. Map remains a **List / Map sub-view** in Explore; Offers may be entered via an existing contextual action if P1 is built, without inventing a sixth tab.
4. **[NS] Route implementation:** The Figma Make export uses internal React view state. It does not establish that the proposed browser paths (`/map`, `/offers`, `/listings/:listingId`) have been implemented. The architecture's route plan remains a specification until a router is actually integrated.

```mermaid
flowchart TD
    SHELL["GIG mobile app shell"] --> HOME["Home · SCR-01"]
    SHELL --> EXPLORE["Explore · SCR-03"]
    SHELL --> EVENTS["Events tab · export-only extended reference"]
    SHELL --> GIGS["Gigs tab · P1/extended reference"]
    SHELL --> PROFILE["Profile · SCR-02"]
    HOME --> START["Choose role / edit profile · SCR-02"]
    HOME --> EXPLORE
    START --> CREATE["Create / manage listing · SCR-06"]
    PROFILE --> CREATE
    PROFILE --> EXPLORE
    EXPLORE --> FILTERS["Filter sheet · SCR-03 overlay"]
    EXPLORE --> MAP["List / Map · SCR-04 P1"]
    EXPLORE --> DETAIL["Listing detail · SCR-05"]
    MAP --> DETAIL
    EXPLORE --> OFFERS["Offers · SCR-08 P1 proposed"]
    OFFERS --> DETAIL
    DETAIL --> INQUIRY["Simulated inquiry · SCR-07"]
    INQUIRY --> DETAIL
    CREATE --> EXPLORE
```

**Navigation semantics:** Changes in selected role can affect copy or listing fields, but must not remove access to the Find and Offer workflows. An interactive tab or card must navigate to a meaningful destination; if a non-MVP view is retained as a prototype reference, its status must be transparent.

#### 4.2.2 Screen Transitions

| Starting view | User action | Destination / state | Expected result | Requirement |
| --- | --- | --- | --- | --- |
| Home (SCR-01) | Choose **Find Services** | Explore (SCR-03); role selection optional | Marketplace opens with local sample listings | FR-01, FR-04 |
| Home (SCR-01) | Choose **Offer a Service** | Role/Profile (SCR-02), then Create Listing | Supplier flow without real registration | FR-01–FR-03 |
| Role Selection (SCR-02) | Toggle one or more roles | Same view, selected state | Multiple roles remain selected and editable | FR-01 |
| Profile Edit (SCR-02) | Save valid demo profile | Profile (SCR-02) | Local state updates; no real account created | FR-02 |
| Profile (SCR-02) | Choose Find or bottom **Explore** | Explore (SCR-03) | Profile/listings preserved; search is available | FR-01, FR-04 |
| Profile (SCR-02) | Choose **Create Listing** | Create/Manage (SCR-06) | Owner-linked draft form opens | FR-03 |
| Create Listing (SCR-06) | Publish valid listing | My Listings / Explore (SCR-06/03) | Record is locally stored and included in eligible search | FR-03, FR-04; AC-02 |
| My Listings (SCR-06) | Edit or Deactivate owned listing | Listing form / updated list | Public results reflect publication state | FR-03; AC-02 |
| Explore (SCR-03) | Enter search / select category | Refined results on same screen | Count and cards derive from current filters | FR-04, FR-05 |
| Explore (SCR-03) | Open **Filter** | Full-height `FilterSheet` overlay | Draft filters become editable; underlying view preserved | FR-05–FR-07 |
| Filter Sheet | Choose **Show Results** / **Reset** | Explore (SCR-03) | Applied criteria affect results; Reset clears criteria only | FR-05–FR-07 |
| Explore (SCR-03) | Choose **Map** (P1) | Map (SCR-04) | Same filters and listings; schematic pins shown | FR-09, FR-10; AC-08 |
| Map (SCR-04) | Select marker | Selected marker preview | Matching listing summary appears and pin is highlighted | FR-10 |
| Map (SCR-04) | Open selected venue | Listing Detail (SCR-05) | Correct local venue record shown | FR-08, FR-10 |
| Explore (SCR-03) | Select listing card | Listing Detail (SCR-05) | Details consistent with search result | FR-08; AC-06 |
| Listing Detail (SCR-05) | Choose **Send Inquiry** | Inquiry (SCR-07) | Form inherits the selected listing context | FR-12 |
| Inquiry (SCR-07) | Submit valid fictional message | Local success state | Exact no-send confirmation; no booking or notification | FR-12; AC-07 |
| Inquiry/Detail (SCR-07/05) | Back | Detail / prior Explore or Map state | Preserve category/date/area filters where practical **[R]** | FR-08, FR-12 |
| Explore (SCR-03) | Open eligible offer (P1) | Offers or Detail (SCR-08/05) | Original, reduced price, price unit and date remain consistent | FR-11; AC-09 |
| Invalid listing ID | Open detail | Safe **Listing Not Found** state | Provide a clear return to Explore | FR-08; NFR08 |

**[R] Return-context recommendation:** Store the active filters and display mode in application state, not solely within a listing card component. Back from a detail or inquiry should restore the user's previous results instead of silently resetting the search. This implements the existing Structure flow without adding a new feature category.

#### 4.2.3 Navigation States

- **Active tab [E]:** Bottom navigation shows the current destination with contrasting icon/text/indicator; **[R]** add `aria-current="page"` to the active tab or equivalent semantic navigation state.
- **Selected category/map mode [E]:** Active chips and List/Map controls use the red/neutral state system; **[R]** expose this status in accessible labels or `aria-pressed`.
- **Back behavior [E/R]:** Use screen-header Back in subviews, Close in modal sheets. Back returns to the immediately relevant context; Escape closes the filter overlay and restores focus where supported. A browser Back path is only guaranteed if routing is added.
- **Breadcrumbs [NS]:** The export has no established breadcrumb hierarchy; do not invent breadcrumbs for the mobile interface.
- **Menu expansion [NS]:** No separate desktop megamenu or drawer navigation is defined. Do not require one without a new approved design.
- **Mobile clearance [E]:** Fixed tab bar remains visible; content and overlay actions account for safe-area insets and the virtual keyboard.
- **Role switching [PRD]:** Offering and finding are user actions/modes, not mutually exclusive account classes. Neither switching mode nor opening another tab should erase the current fictional profile.

### 4.3 Information Design

#### 4.3.1 Information Hierarchy by Screen

The visual hierarchy follows the established interface's strong headlines and compact metadata, while the **content ordering** follows the functional requirements in §3.9 even where an export card displays fewer attributes.

| Screen | Primary information (first) | Secondary information | Supporting information | Primary call to action |
| --- | --- | --- | --- | --- |
| SCR-01 Home | What GIG enables; Find/Offer choice | Core service categories | Featured fictional profiles/events, demo explanation | Find Services / Offer a Service |
| SCR-02 Role/Profile | Selected role(s) and user identity | Expertise, base area, supplier fields | Portfolio, biography, optional details | Save Demo Profile |
| SCR-03 Explore | Search context and matching results | Category, price **with unit**, location, relevant availability | Expertise tags, images, result count/active filters | Open Listing / Show Results |
| SCR-04 Map | Matched synthetic venue locations | Chosen pin/list item, date status | Capacity, offer badge, schematic disclaimer | Open Venue Detail |
| SCR-05 Detail | Listing name, type and owner | Expertise/fit, area, price unit, selected-date status | Description, portfolio, amenities, terms | Send Inquiry |
| SCR-06 Create/Manage | What the user is offering | Mandatory category, area, price basis, description | Optional portfolio, tags, date slots | Publish Demo Listing / Save Changes |
| SCR-07 Inquiry | Which listing receives the demo inquiry | Event date and message content | Local-only/no-send explanation | Save Demo Inquiry |
| SCR-08 Offers (P1) | Offer title and linked available date | Original and reduced price **with same unit** | Validity, category, owner and location | View Listing |

**Reading-order requirement [R]:** The semantic DOM and keyboard order should follow the logical visual priority, including when CSS repositions floating action buttons or map previews. Headings must not skip levels arbitrarily solely to achieve a large visual title.

#### 4.3.2 Listing Information Standards

| Content type | Minimum identification | Suitability and geographic information | Price and availability presentation | Appropriate action |
| --- | --- | --- | --- | --- |
| **Musician/DJ listing** | Artist/stage name, performer category, genres/expertise | Base area, travel radius, performance format, sample portfolio if supplied | **From €X / event** (or correct unit) / **Request quote**; explicitly checked demo date | View Detail → Inquiry |
| **Event service listing** | Provider name, specific service and category | Equipment/personnel capability, service area, relevant prerequisites | Advertised amount + `/hour`, `/day` or `/event`; date-specific local status | View Detail → Inquiry |
| **Venue listing** | Venue name/type and fictional area | Capacity, amenities, synthetic map position | Starting amount + price basis; selected-date `available`/not shown | View Venue → Inquiry |
| **Event opportunity brief** (P1) | Organizer/request title and category | Required expertise, illustrative venue/area, expected date | Compensation/price basis when specified; clearly labeled **Request**, not supplier offer | View Fictional Brief; no real application promised |
| **Last-minute offer** (P1) | Linked listing identity and exact eligible date | Same venue/service attributes as underlying listing | Original price → lower offer price **using identical unit**, offer expiry and **Demo Offer** label | View Linked Listing → Inquiry |

**Pricing rules [PRD]:**

1. A price **must identify its unit** (`€/event`, `€/hour`, `€/day`) or display **Request quote**. A quote-only listing does not have a zero price.
2. The **maximum advertised starting price** filter is not an event-package budget calculator and must not imply that €/hour and €/event totals are comparable without a selected basis or an explanation.
3. A discount must show the **date**, **price unit**, **original amount** and **reduced amount**. A lower amount is not a confirmed reservation price.
4. Sample copy and currency should follow the existing **Berlin/EUR pilot in the unchanged PRD** unless the team explicitly approves a market switch. The Figma export's **UK/GBP examples are design reference content**, not an implicit change to scope.
5. Do not label fictional providers **Verified** or display fabricated reviews as real endorsements. Where the export shows these styles, use them only as labeled demonstration examples or replace with neutral fictional status text.

**Availability rules [PRD]:**

- Show **“Select a date to check demo availability”** before an event date is chosen.
- After date selection, derive availability from the matching locally stored `AvailabilitySlot`. Never infer availability from general “available now” styling or the absence of a booked slot.
- Display **“No demo availability shown for this date”** when no matching available slot exists.
- Keep **event requests**, **service listings**, **availability slots** and **special offers** distinct in both labeling and underlying IDs (see [`architecture.md`](architecture.md#5-data-model)).
- The map can communicate *schematic proximity* only; no live address, verified distance, route or travel-time claim is supported.

#### 4.3.3 Content and Feedback Guidelines

| Situation | Required or recommended user-facing copy | Status |
| --- | --- | --- |
| Demo content context | **“Fictional profiles, example prices and availability — no real bookings.”** | **[R]** Short disclaimer based on course scope |
| Listing price missing by design | **“Request quote”** | **[PRD]** Existing price semantics |
| Search yields no matches | **“No demo listings match these filters. Clear filters or change your date.”** | **[R]** Concrete wording for §3.10 |
| Date not chosen | **“Select a date to check demo availability.”** | **[PRD]** Existing §3.8 requirement |
| Chosen date not available | **“No demo availability shown for this date.”** | **[PRD]** Existing §3.10 requirement |
| Required listing field missing | **“Enter a listing title to publish this demo listing.”** | **[R]** Field-specific example |
| Local profile saved | **“Profile saved locally.”** | **[R]** Reflects simulated profile state |
| Local listing saved | **“Demo listing saved locally.”** | **[R]** Reflects simulated publication |
| Inquiry submitted successfully | **“Inquiry saved in this browser. Nothing was sent to the provider.”** | **[PRD]** Exact AC-07 message |
| Storage blocked | **“Browser storage is unavailable. Changes may last only until this page is closed.”** | **[R]** Local-persistence explanation |
| Invalid listing link | **“Listing not found. Return to Explore.”** | **[PRD/R]** §3.10 safe route behavior |
| Empty active offers | **“No fictional last-minute offers match the selected date.”** | **[R]** P1-only message |

**Terminology:** Use **listing** for an offered service/venue; **profile** for a person or business; **event request / opportunity** for an organizer's need; **inquiry** for the locally saved expression of interest; **offer** for a discounted published slot. Avoid substituting **booking**, **paid**, **delivered**, **verified**, **confirmed available** or **reserved** where the prototype cannot substantiate them.

**Accessibility/content [R]:** Visible labels should be meaningful without placeholders; icon buttons need accessible names; input errors must be linked to fields; status text and focus indication cannot depend on red alone. Follow `design.md` §11 and `architecture.md` §8 for implementation and testing.

### 4.4 Responsive Skeleton

The current Figma Make export provides a **mobile application shell** rather than separate independent desktop and tablet compositions. The following differentiates its **observed** behavior from additional **recommendations**, and does not assert missing Figma work is complete.

| Viewport/context | Documented Figma export [E] | Specified adaptation / recommendation [R] |
| --- | --- | --- |
| **Reference mobile (`390 × 844`)** | Main composition reference; fixed top bar and bottom tabs; vertical screen scroll; cards and forms stacked. | Validate all P0 interactions at this size, especially filter sheet, listing actions and inquiry form. |
| **Very narrow (`≤350px`)** | Hero heading adjusts; provider card layout can collapse. | Avoid horizontal overflow; keep readable labels and 44px target goals; retain search access. |
| **Small/mobile (`≤599px`)** | Input/select/textarea text set to 16px in source CSS. | Avoid screen zoom on focus; keep labels visible; accommodate on-screen keyboard and safe area. |
| **Tablet** | No separately designed tablet frame; at widths `≥600px`, a centered `max-width: 480px` shell is displayed. | Keep existing shell unless approved Figma tablet variants are later supplied. Do not create a new navigation sidebar by assumption. |
| **Desktop** | Same centered mobile shell with optional border/shadow; no desktop dashboard/grid defined. | Test within a desktop browser for keyboard behavior; preserve visual source rather than inventing a different wide-screen product. |
| **Device safe areas** | Uses `env(safe-area-inset-top/bottom)` and bottom content clearance. | Ensure fixed actions, filters, map previews and confirmation notices are not hidden behind browser chrome or the app tabs. |
| **Reduced motion** | CSS includes `prefers-reduced-motion` handling. | Keep essential state changes readable without motion; avoid auto-animated interactions. |

**Component-specific responsive details:**

- **Navigation:** Bottom tab bar persists on mobile and within the centered wider-screen shell; active label and indicator remain legible. No hamburger menu is required by the supplied design.
- **Filters:** Full-height `FilterSheet` overlays Explore, with a reachable Show Results action and scrollable fields; a permanent desktop sidebar is **[NS]**.
- **Listing cards:** Use a vertical content order; preserve name, location, price unit and actionable entry even when media is cropped or unavailable.
- **Map:** Map canvas stays local/offline; marker preview and list toggle must not obscure each other; selected venue remains findable via non-map list controls.
- **Forms:** Single-column fields, readable inline help and error text, 16px mobile input text where specified; save/inquiry buttons remain reachable when the keyboard opens.
- **Typography:** Retain expressive display type, but do not copy visually tiny decorative metadata into essential functional labels without contrast/legibility checks.

### 4.5 Skeleton-to-Design and Development Handoff

The Skeleton specifies **screen composition and information order**. [`design.md`](design.md) defines actual observed design tokens, reusable components, Storybook coverage and accessibility recommendations. [`architecture.md`](architecture.md) defines React/TypeScript, local domain entities, simulated map coordinates and repository behavior. The **GIG APP Figma Make export** provides implementation-like component references; it does **not** provide native Figma frame URLs. None of the references below means a final component or Storybook story has been implemented.

| Screen / component | Functional requirement | Figma Make export reference (not frame ID) | Design component (`design.md` §7) | Technical realization / owner |
| --- | --- | --- | --- | --- |
| SCR-01 / app shell | FR-01 | `TopBar`, `Home`, tab bar | `AppHeader`, `BottomNavigation`, `PrimaryButton` | React shell and navigation state; architecture presentation layer |
| SCR-02 / roles | FR-01 | `RoleSelection` | `RoleOptionCard`, `ProfessionalRoleChip` | Demo role/session state and form controls |
| SCR-02 / profile | FR-02 | `EditProfile`, `Profile` | `ProfileHeader`, `FormField`, `PrimaryButton` | Profile form + local `DemoSessionContext` / repository |
| SCR-03 / search | FR-04, FR-05 | `Explore`, `SearchBar` | `SearchField`, `CategoryChip`, `MarketplaceCard` | Pure `filterListings` selector and React results |
| SCR-03 / filters | FR-06, FR-07 | `FilterSheet` | `FilterSheet`, `FormField`, `Sheet` | Typed filter state + date/radius/price selectors |
| SCR-04 / map | FR-09, FR-10 | `CityMap`, local SVG pin markup | `MapCanvas`, `MapMarker`, `MapPreviewCard` | Local `SchematicVenueMap`, shared filtered-list IDs |
| SCR-05 / listing detail | FR-08 | `ListingDetails` | `ListingDetail`, `SaveButton`, `AvailabilityBadge` | Detail view over same listing repository record |
| SCR-05 / offer variant | FR-11 | Urgency badges / details (partial) | `OfferBadge`, `VenueCard` | Offer-slot selector and price-unit eligibility validation |
| SCR-06 / publication | FR-03 | `CreateListingScreen` | `CreateListingForm`, `FormField`, `PrimaryButton` | Local listing editor, validator and repository mutation |
| SCR-07 / inquiry | FR-12 | `InquiryScreen` | `InquiryForm`, `FeedbackBanner` | Validate + persist local inquiry; no network call |
| SCR-08 / offers (P1) | FR-11 | Urgent-style cards (partial reference) | `OfferBadge`, `MarketplaceCard`, `EmptyState` | Eligible-offer selector; linked local slot and listing |
| All screens / feedback | NFR02, NFR08 | `EmptyState`, `DesignSystemScreen` states | `EmptyState`, `FeedbackBanner`, `IconButton` | Semantic/keyboard controls, error and success renderers |

#### 4.5.1 Storybook and interface-state handoff

**[PRD]** The ESCP assignment requires a **design system including Storybook**. The supplied design export has an in-app `DesignSystemScreen` but **no established `.storybook` configuration or Storybook stories**. Accordingly, treat **Storybook as an implementation requirement**, not as work already completed.

**[R]** Build stories for at least the main components required for the P0 journey: `PrimaryButton`, `FormField`, `RoleOptionCard`, `SearchField`, `CategoryChip`, `FilterSheet`, `MarketplaceCard`, `ListingDetail`, `CreateListingForm`, `InquiryForm`, `EmptyState`, and `FeedbackBanner`. Add `MapMarker`, `MapPreviewCard` and `OfferBadge` with P1 functionality. Each should document meaningful default, active/focus, disabled, error, loading or empty states as applicable, using **local fictional fixture content**. See [`design.md`](design.md#8-storybook-specification).

#### 4.5.2 Skeleton validation and acceptance handoff

| Validation scenario | Required check | Source requirement |
| --- | --- | --- |
| Role/profile | Select musician and an additional organizer role; save, switch Find/Offer and return without loss | AC-01; FR-01–FR-02 |
| Listing publication | Publish complete fictional listing; find it in Explore; edit and deactivate, then confirm it disappears publicly | AC-02; FR-03–FR-04 |
| Filters | Apply category/expertise/date/radius/price and confirm correct cards/count; clear filters without losing listing data | AC-03–AC-05; FR-05–FR-07 |
| Comparison | Open a card and verify category, owner, area, price and unit match between card/detail | AC-04, AC-06; FR-08 |
| Map/list parity (P1) | Change filter and date, compare venue markers to venue list; select marker and open matching detail | AC-08; FR-09–FR-10 |
| Offer correctness (P1) | Confirm offer date/slot, original/reduced amount, identical unit and expiry; reject expired/invalid offer | AC-09; FR-11 |
| Inquiry | Submit a fictional inquiry and receive the exact local-only confirmation without transmission or reservation | AC-07; FR-12 |
| Negative states | Check no results, missing listing, field errors, storage blocked, no date and keyboard-only completion | NFR02, NFR06, NFR08; §3.10 |
| Visual and Storybook | Compare shell, colors, typography and component variants to Figma export; inspect required stories | [`design.md`](design.md) §§4, 7–11 |

**Known source differences, disclosed rather than silently corrected:**

1. **Brand:** The unmodified preceding PRD sections still use **EventGrid**; the approved current brand and supplied Figma design use **GIG**.
2. **Example market:** The PRD proposes a **Berlin/EUR** pilot, while the visual export contains **UK/GBP** examples. This Skeleton preserves the approved PRD market assumption and treats the export's examples as visual references pending an explicit product decision.
3. **Navigation:** The export shows five tabs and in-memory view switching; the PRD specifies routes and an Explore/Map/Offers structure. This section documents both without claiming route integration is complete.
4. **MVP scope:** The export contains event budgeting, gig applications, urgent requests, saved content and related reference screens beyond the agreed P0/P1 set. Their existence in the export does **not** expand functional requirements.
5. **External assets:** The export references remotely hosted images and fonts. The submitted prototype must use **fictional data and no external APIs**, with local assets or offline-safe fallbacks, as described in [`design.md`](design.md) and [`architecture.md`](architecture.md).
6. **Validation:** Design export states are **not** evidence of completed Storybook, user research, accessible navigation, booking, or functional acceptance tests.

**Completion status:** This added Section 4 is a **Skeleton specification** aligned with the supplied GIG design export and the previously approved requirements. It completes the **four-layer PRD documentation structure** while leaving proof of code implementation, Storybook completion, usability validation and final submission checks as separate deliverables.
