# EventGrid — Product Strategy

> **Document:** `strategy.md`  
> **Project:** EventGrid (working name)  
> **Course:** Digital Transformation — ESCP Business School  
> **Version:** 1.0 — 5 November 2026  
> **Status:** Proposed strategy; subject to validation  
> **Research foundation:** [`evidence.md`](evidence.md)  
> **Assignment mapping:** This document supplies the **Strategy** section of the required `product.md` (Strategy, Scope, Structure, Skeleton).

## Contents

1. [Product Overview](#1-product-overview)
2. [Target Market & User Segments](#2-target-market--user-segments)
3. [User Needs](#3-user-needs)
4. [Value Proposition & Positioning](#4-value-proposition--positioning)
5. [Product & Business Objectives](#5-product--business-objectives)
6. [Business Model & Platform Strategy](#6-business-model--platform-strategy)
7. [Strategic Priorities & MVP Direction](#7-strategic-priorities--mvp-direction)
8. [Strategy-to-Scope Handoff](#strategy-to-scope-handoff)
9. [Document Governance](#document-governance)

---

## Strategic Summary

**EventGrid** is a proposed multi-sided event-industry marketplace where **musicians, DJs, event managers, service providers, venues, and private organizers** can **offer services, discover suitable partners, find opportunities, and initiate inquiries**.

Its differentiating *hypothesis* is a **cross-category, location- and availability-aware experience** with flexible professional profiles and time-sensitive offers. The first prototype should demonstrate a complete two-sided discovery-and-inquiry journey, rather than attempting to build a live booking platform or full professional network.

> **Positioning statement**  
> *One place to find the people, services, spaces, and opportunities behind every event.*

The concept is not primarily an AI event planner. AI-driven recommendations may be considered later, but are **not a requirement** for the initial product proposition.

---

## 1. Product Overview

### 1.1 Product Concept

EventGrid connects people who **need event services or opportunities** with those who **provide them**. A user creates a profile, chooses one or more roles, and can publish an offering, search listings, or both.

The platform concept includes:

- **Role-based profiles:** Skills, services, genres, portfolio, price guidance, service radius, and experience, according to role.
- **Service and opportunity listings:** Performers, technical services, staffing, venue hire, and event-related requests.
- **Advanced matching filters:** Location, travel radius, expertise or category, price range, event date, capacity, and availability.
- **Venue and service map:** Geographic discovery of venues and other location-relevant suppliers.
- **Time-sensitive opportunities:** Open dates, short-notice availability, and optional special offers.
- **Inquiry workflow:** A clear next step to express interest or request more information.

**Multi-role principle:** A musician may also organize events; an event manager may offer management services and hire other suppliers. The **account**, **role**, and **listing** should therefore be separate concepts.

### 1.2 Product Vision & Mission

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

## 2. Target Market & User Segments

### 2.1 Multi-Sided Marketplace Model

EventGrid has overlapping participant roles rather than a permanent distinction between buyers and sellers.

| Role | Core value received | Typical platform actions |
| --- | --- | --- |
| **Musician / DJ** | Visibility and relevant performance opportunities | Create profile, list skills and dates, find gigs, respond to requests |
| **Event manager** | Efficient access to talent, venues, and services | Publish a need, filter providers, shortlist, inquire |
| **Service provider** | Qualified inquiries and better use of business capacity | Advertise services, set travel area and availability, promote open slots |
| **Venue operator** | Discovery and demand for available dates | Publish venue, show capacity and open dates, feature a last-minute offer |
| **Private organizer** | Easier discovery of event-related services | Specify event, browse and compare, contact matching providers |

A role may participate on **both sides**. For example, a professional DJ can offer a set and also search for lighting equipment for an independently organized show.

### 2.2 Primary & Secondary Target Groups

**Proposed initial demand focus:** Private organizers and small professional event managers with a specific event date, location, and service need.

**Proposed initial supply focus:** Musicians/DJs, a small set of event service categories, and venue operators willing to provide structured listings and example availability.

**Subsequent expansion:** Larger production teams, highly specialized personnel, institutional venues, complex rentals, and professional collaboration or gig-board functions.

This prioritization is a **hypothesis** to test. It is intended to limit the number of simultaneous user journeys in the first release, not to exclude other participants from the long-term concept.

### 2.3 Initial Market Focus

**Proposed pilot market:** Berlin, Germany, for a concentrated local search experience. This is a practical design choice for an initial geography, **not a verified assessment** of demand or competitive attractiveness.

**Initial example categories:** DJs/live musicians, sound and lighting, venue hire, and event personnel. Extend to catering, photography, security, and other categories after the core search and inquiry workflow is usable.

**Initial transaction stage:** Discovery → evaluation → inquiry. Actual availability confirmation, contracts, and payment remain outside the prototype.

---

## 3. User Needs

### 3.1 User Needs Derived from Research

The following needs are **provisional** and trace to hypotheses in [`evidence.md`](evidence.md). They should be reprioritized after interviews.

| ID | User need | Evidence link | Intended product response |
| --- | --- | --- | --- |
| **UN01** | Find relevant event people, services, and venues through a coherent discovery experience. | H01 / KI01 | Searchable multi-category marketplace |
| **UN02** | Narrow options by location, radius, date, expertise, price, and other relevant criteria. | H02, H03 / KI04 | Structured filters and results |
| **UN03** | Judge a provider's suitability before contacting them. | H02, H07 / KI04 | Comparable listings and detailed profiles |
| **UN04** | Advertise capabilities and discover suitable paid opportunities. | H04 / KI02 | Supplier profiles and service listings |
| **UN05** | Promote or find available short-notice dates and offers. | H05 / KI03 | Availability indicators and special-offer listings |
| **UN06** | Offer and seek services within the same account. | H06 / KI05 | Flexible account roles and listing types |

### 3.2 Shared Needs Across Personas

Across user groups, the proposed common needs are:

- **Relevant discovery:** Find a suitable match without unnecessary browsing.
- **Useful information:** Understand service scope, expertise, geography, and approximate costs.
- **Time compatibility:** Know whether the provider or venue indicates availability for the required date.
- **Easy next steps:** Shortlist and initiate an inquiry without unclear navigation.
- **Role flexibility:** Participate as either party when a user's project changes.

### 3.3 Prioritization of User Needs

| Priority | Needs | Rationale |
| --- | --- | --- |
| **P0 — Core** | UN01, UN02, UN03, UN04 | Together make the basic two-sided discovery experience possible. |
| **P1 — Distinctive** | UN05, UN06 | Demonstrate availability-led offers and the multi-role platform concept. |
| **P2 — Future** | Advanced reviews, verified availability, full transactions, professional networking, recommendations | Depend on product validation, trustworthy data, or integrations. |

**Scope rule:** The prototype should be functional for a **single representative end-to-end journey**, while keeping more complex capabilities illustrative.

---

## 4. Value Proposition & Positioning

### 4.1 Core Value Proposition

> **EventGrid connects the event industry in one searchable ecosystem.**  
> People organizing events can find relevant talent, services, and venues. Professionals can showcase what they offer, discover opportunities, and surface available dates—all using structured, location-aware discovery tools.

**User outcome:** Faster identification of plausible matches and a clearer path from a need to a relevant inquiry. This is an **intended benefit**, not yet a measured performance result.

### 4.2 Value Proposition by User Group

| Segment | Value proposition |
| --- | --- |
| **Musicians & DJs** | Be discoverable by the right organizers; display artistic and practical fit; find relevant gigs. |
| **Event managers** | Source multiple service types through one repeatable search process. |
| **Service providers** | Present expertise, operating area, and capacity to relevant customers. |
| **Venue operators** | Make venues and open dates visible, including short-notice promotions. |
| **Private organizers** | Discover and compare appropriate event services without professional sourcing knowledge. |

### 4.3 Competitive Differentiation

**Existing market evidence:** Broad event marketplaces such as GigSalad and The Bash already support many service categories. gigmit supports artist–promoter matching. Event Inc and Tagvenue offer substantial venue-discovery capabilities. See the documented comparison in [`evidence.md`](evidence.md#23-competitor-landscape).

**Potential positioning to test:**

1. **Cross-role participation:** Users can seek and offer event-related services within a unified account.
2. **Cross-category discovery:** Talent, technical support, venues, and personnel appear in related searches.
3. **Availability-first discovery:** Date and radius are first-class filters, not merely follow-up questions.
4. **Short-notice inventory:** Optional discounted offers help surface unbooked capacity.

**Important limitation:** These are potential points of emphasis—not claims of features unavailable elsewhere. Differentiation will require competitor walkthroughs and user testing before it can be asserted as proven.

---

## 5. Product & Business Objectives

### 5.1 Product Objectives

| ID | Product objective | Linked needs | MVP demonstration |
| --- | --- | --- | --- |
| **PO01** | Allow users to establish an appropriate role and offering. | UN04, UN06 | Choose role(s); create/edit a demo profile or listing |
| **PO02** | Enable users to locate relevant services using their event constraints. | UN01, UN02 | Search by category, location/radius, date, and budget |
| **PO03** | Support informed comparison before contact. | UN03 | Results cards and profiles show consistent key fields |
| **PO04** | Make geographic and time-based availability visible. | UN02, UN05 | Map/list of example venues with available date indicators |
| **PO05** | Highlight urgent opportunities without confusing them with confirmed bookings. | UN05 | Short-notice offer badge and original/offer example prices |
| **PO06** | Give users a complete next step after finding a match. | UN01, UN03 | Working simulated inquiry or saved-interest confirmation |

### 5.2 Business Objectives

**Prototype phase (course project):**

- Demonstrate the value of a multi-sided event-industry marketplace through a usable web prototype.
- Validate the platform's main workflow and terminology with representative users.
- Identify which segment and service category provide the clearest initial adoption proposition.

**Long-term business hypotheses:**

- Create recurring demand and supply participation in selected local categories.
- Increase qualified leads for professionals and reduce avoidable sourcing effort for organizers.
- Establish monetizable services after demonstrating engagement and matching value.

### 5.3 Success Metrics & KPIs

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

## 6. Business Model & Platform Strategy

### 6.1 Marketplace Value Creation

EventGrid's model depends on participation from both sides:

1. Providers publish useful, credible, and current listings.
2. Organizers find options matching their needs.
3. Relevant inquiries make the platform valuable to suppliers.
4. Better supply and improved search quality may attract additional demand.

This is the intended **network-effect mechanism**, not evidence that network effects have already occurred.

**Cold-start challenge:** Without enough suitable listings in a specific place and category, even an attractive interface may fail. A geographically focused initial launch and deliberate onboarding of providers are therefore more defensible than an unfocused, nationwide launch.

### 6.2 Revenue Model

The following are **commercial options to validate**, not implemented monetization:

| Model | Potential payer | Value exchanged | Key question |
| --- | --- | --- | --- |
| **Booking / lead commission** | Provider or transaction participant | Access to completed business | Is conversion trackable and attributable? |
| **Premium provider profile** | Professional supplier | Enhanced discoverability and profile tools | Does additional visibility create sufficient value? |
| **Professional subscription** | Event managers / agencies | Advanced sourcing, saved searches, organizational tools | Do repeat buyers experience enough time savings? |
| **Promoted last-minute offer** | Venue / provider | Additional visibility for a time-sensitive slot | Does promotion generate incremental qualified demand? |

No payment integration or monetization is required for the coursework prototype.

### 6.3 Network Effects & Growth Strategy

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

## 7. Strategic Priorities & MVP Direction

### 7.1 Core Product Experience

The proposed demonstration should show **both marketplace sides** through one connected scenario:

**Scenario:** A private organizer needs a venue and a DJ for a party in Berlin on a specific date. They select their role, provide basic event criteria, filter relevant listings, view available venues on a map, compare a short-notice offer, open a DJ profile, and send an inquiry. In a complementary supplier flow, a DJ or venue operator creates a listing that becomes discoverable.

**End-to-end steps:**

1. **Select role and create profile** — organizer, artist, event manager, supplier, or venue operator; demonstrate that roles can overlap.
2. **Publish a listing (supplier flow)** — category, description, expertise, location/service radius, price basis, and available dates.
3. **Search and filter (organizer flow)** — location, radius, category, budget/price, date, and relevant role-specific criteria.
4. **Explore results and venue map** — view listings and availability indicators, including one time-sensitive offer.
5. **View detail and inquire** — see a detailed profile and submit a local, simulated inquiry.

### 7.2 MVP Priorities & Boundaries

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

### 7.3 Future Development Opportunities

The following belong **after** validation and are **not required for the MVP**:

- Real registration, authentication, profiles, and supplier verification.
- Integrated inquiry messaging, scheduling, quotation management, and bookings.
- Live venue calendars, dynamic offers, and calendar integrations.
- Reviews, moderation, dispute management, and trust controls.
- Provider dashboards, lead tracking, and professional account subscriptions.
- Optional recommendation or AI-assisted matching based on genuine user requirements and trustworthy data.
- Additional countries, languages, and event categories.

---

## Strategy-to-Scope Handoff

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

## Document Governance

- **Evidence owner:** `evidence.md` records sources, observed results, hypotheses, and open questions.
- **Strategy owner:** `strategy.md` records deliberate product and business choices made in response to that evidence.
- **Formal submission:** Copy or adapt this document into **Section 1 — Strategy** of the required `product.md`, which must also contain Scope, Structure, and Skeleton.
- **Revision trigger:** Revisit priority and differentiation claims after user interviews and competitor walkthroughs. Do not present untested targets as achieved results.

*Prepared as a working product strategy based on the team's stated concept and initial external desk research, not as a claim of validated product–market fit.*
