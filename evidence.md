[evidence.md](https://github.com/user-attachments/files/36245215/evidence.md)
# EventGrid — User Research & Evidence

> **Document:** `evidence.md`  
> **Project:** EventGrid (working name)  
> **Course:** Digital Transformation — ESCP Business School  
> **Version:** 1.1 — 11 December 2026  
> **Status:** Desk research completed; primary interviews in progress (see Section 7)  
> **Related document:** [`strategy.md`](strategy.md)

## Contents

1. [Research Overview](#1-research-overview)
2. [Market & Industry Context](#2-market--industry-context)
3. [Target Users & Personas](#3-target-users--personas)
4. [User Research Findings](#4-user-research-findings)
5. [Key Insights](#5-key-insights)
6. [Problem Definition](#6-problem-definition)
7. [Primary User Research — Interviews](#7-primary-user-research--interviews)
8. [References](#references)

---

## Executive Summary

EventGrid is a proposed multi-sided marketplace for the event and live-music ecosystem. It aims to connect **musicians and DJs, professional event managers, event service providers and venues, and private event organizers**. Participants can present their capabilities, advertise services or availability, discover suitable partners, and initiate inquiries from one platform. A participant may act as both a supplier and a customer.

Initial desk research confirms that digital markets already exist for event professionals, artist–promoter matching, and venue discovery. It does **not** yet establish that EventGrid's intended users experience the proposed problems, that existing services fail to meet their needs, or that they would adopt another platform. Accordingly, the personas, pain points, and key insights in this document are **research hypotheses**, not interview findings.

**Working opportunity hypothesis:** Users may value a unified, location- and availability-aware discovery experience spanning talent, venues, equipment, personnel, and time-sensitive offers. This hypothesis requires primary research and competitor testing.

---

## 1. Research Overview

### 1.1 Research Objectives

1. Understand how different participants currently find event-related services, clients, gigs, and venues.
2. Identify friction in discovering providers, evaluating offers, checking availability, and making contact.
3. Investigate whether a multi-sided platform offers more value than existing specialized solutions.
4. Determine which user group, geography, and use case should define the first product release.
5. Translate validated observations into actionable user needs and product requirements.

### 1.2 Research Questions

- Which tasks trigger people to search for musicians, venues, equipment, staffing, or event work?
- Which tools and networks do they use today, and where do these work well or poorly?
- What information is essential when comparing options (e.g., location, travel radius, price, expertise, availability, capacity)?
- How often do mismatches, cancellations, or short-notice vacant dates occur, and how are they handled?
- Are people willing to maintain a structured public profile and availability calendar?
- Do professionals want to **offer services**, **find opportunities**, or do both?
- Would users prefer to contact providers, request quotations, or book directly?
- What makes a marketplace trustworthy enough to use?

### 1.3 Research Methodology & Sources

| Method | Status as of 11 Dec 2026 | Purpose |
| --- | --- | --- |
| Desk research: competitor product pages and support documentation | **Completed (initial scan)** | Establish documented existing features and category overlap |
| Semi-structured interviews with target users | **In progress — see [Section 7](#7-primary-user-research--interviews)** | Validate user behavior, pain points, terminology, and priorities |
| Current-workflow observation / task walkthrough | **Not yet conducted** | Identify concrete friction in real discovery and inquiry processes |
| Usability testing of a clickable or functional prototype | **Not yet conducted** | Assess whether the proposed workflow is understandable and useful |

**Planned primary research:** Recruit approximately **8–12 participants**, ideally 2–3 from each of the four major user groups. This is a research target, **not** a completed sample or a representative survey. Record interview dates, participant role, consent, notes, and anonymized supporting quotations; replace hypotheses below only after results are available.

**Evidence convention used throughout this document:**

- **[D] Desk evidence:** a feature or positioning statement documented by a cited external source.
- **[H] Hypothesis:** an assumption about users, problems, or potential demand; **not yet validated**.
- **[P] Proposed direction:** a design or research decision; **not a factual finding**.

---

## 2. Market & Industry Context

### 2.1 Event Industry Ecosystem

The proposed platform includes both **demand-side** and **supply-side** participation. These categories describe activities, not mutually exclusive account types.

| Participant | May offer | May seek |
| --- | --- | --- |
| Musicians and DJs | Performances, repertoire, technical expertise, available dates | Gigs, collaborators, venues, sound equipment, production services |
| Professional event managers | Event production, organization, coordination | Talent, venues, audiovisual equipment, security, staffing, catering |
| Event service providers | Equipment rental, lighting, sound, catering, photography, security, staffing | Client inquiries, subcontractors, partnerships, project opportunities |
| Venue operators | Venue hire, facilities, available dates, discounted open slots | Organizers, performers, technical suppliers, booked events |
| Private event organizers | Event briefs or requests | Venues, musicians, DJs, equipment, catering, personnel |

**Implication [P]:** The product should support flexible profiles, service listings, and searches. A DJ who also organizes an event should not need a second account merely to become a buyer.

### 2.2 Current User Journey & Existing Solutions

The following is a **hypothesized** journey to investigate in interviews—not an observed or measured process:

1. **Define need:** Specify the event, date, location, service, and approximate budget.
2. **Discover options:** Search engines, social networks, personal referrals, specialized platforms, or direct contacts may be used.
3. **Evaluate fit:** Compare expertise, examples of work, service area, price, and availability.
4. **Make contact:** Request information or an offer; clarify requirements and dates.
5. **Confirm arrangement:** Agree on details outside or inside a platform.

Potential friction points to test are incomplete profiles, inconsistent pricing, uncertain travel coverage, outdated calendars, duplicated inquiries, and difficulty finding short-notice availability. None is yet established as prevalent among the target population.

### 2.3 Competitor Landscape

The comparison below describes **observable offerings**, not a claim that competitors lack unlisted features.

| Platform | Documented focus / capabilities | Relevance to EventGrid |
| --- | --- | --- |
| **GigSalad** | [D] Marketplace covering musical acts, DJs, entertainers, and event services; supports comparing rates and availability and booking talent. [S1] | Demonstrates substantial overlap with broad service discovery. |
| **The Bash** | [D] Event marketplace connecting planners with entertainment, venues, caterers, and other vendors; vendor search, quotes, and booking. [S2] | A close direct alternative for sourcing event professionals. |
| **gigmit** | [D] Connects artists and promoters, offers artist profiles and gig applications, and provides venue/festival discovery. [S3] | A close alternative for musician profiles and professional opportunities. |
| **Event Inc** | [D] Focuses on corporate events, event locations, offer comparison, and business event workflows. [S4] | A reference for professional event procurement and venue discovery. |
| **Tagvenue** | [D] Venue marketplace with map/list search and filters for date, price, capacity, amenities, and event type. [S5] | A direct reference for the availability-aware venue map. |

**Interpretation [P]:** Many individual elements of EventGrid already exist in mature products. A credible differentiation strategy must be tested through **cross-category discovery**, **flexible buyer/supplier roles**, and **last-minute availability** rather than claiming that general event marketplaces or venue maps do not exist.

**Competitive validation still required:** Conduct identical scenario-based walkthroughs in at least three platforms (e.g., “find a DJ, sound supplier, and venue for the same date in Berlin”) and record whether the workflow is supported, how many steps it takes, and any gaps. Do not infer absent features solely from marketing pages.

---

## 3. Target Users & Personas

These are **provisional role-based archetypes**. They intentionally avoid invented names, ages, incomes, and interview quotations.

### 3.1 Musicians & DJs

- **Typical activity:** Promote services, display style and experience, and search for performances or collaborators.
- **Likely evaluation criteria [H]:** Genre, expertise, sample work, location, travel willingness, fee, and date availability.
- **Possible goals [H]:** Increase qualified opportunities; reduce irrelevant outreach; build credibility.
- **Potential barriers [H]:** Poor discoverability, incomplete briefs, unclear compensation, and fragmented communication.
- **Research priority:** Confirm whether finding gigs or receiving inbound event requests is the stronger initial use case.

### 3.2 Event Managers & Organizers

- **Typical activity:** Source multiple suppliers and coordinate event requirements under time and budget constraints.
- **Likely evaluation criteria [H]:** Reliability, expertise, location, capacity, price structure, and scheduling fit.
- **Possible goals [H]:** Find suitable professionals efficiently and build a reliable shortlist.
- **Potential barriers [H]:** Repetitive searches, inconsistent quotation formats, and multiple provider conversations.
- **Research priority:** Identify which supplier categories are repeatedly sourced together.

### 3.3 Event Service Providers & Venues

- **Typical activity:** Maintain a service or venue offering, receive inquiries, and fill available capacity.
- **Likely evaluation criteria [H]:** Lead quality, travel or delivery radius, event requirements, margins, and lead time.
- **Possible goals [H]:** Reach new customers and monetize otherwise unused dates or inventory.
- **Potential barriers [H]:** Low visibility, irrelevant inquiries, and uncertainty about demand.
- **Research priority:** Test whether providers would actively maintain availability and publish last-minute promotions.

### 3.4 Private Event Organizers

- **Typical activity:** Organize one-off parties or celebrations, often with limited knowledge of professional suppliers.
- **Likely evaluation criteria [H]:** Ease of use, location, date fit, total cost, examples of work, and trust indicators.
- **Possible goals [H]:** Discover several suitable services without professional planning experience.
- **Potential barriers [H]:** Difficulty assessing quality, unclear scope of service, and uncertain cost.
- **Research priority:** Determine whether users prefer direct service searches or guided event-based searches.

---

## 4. User Research Findings

### 4.1 User Behaviors & Existing Workflows

**Findings supported by desk research**

- **F01 [D] — Multi-category event-service marketplaces already exist.** GigSalad and The Bash offer categories beyond musicians, including other event services. [S1, S2]
- **F02 [D] — Artist-to-promoter matching is an established product category.** gigmit offers artist pages and opportunities to apply for gigs. [S3]
- **F03 [D] — Filtered, date-aware venue search is an established capability.** Tagvenue documents venue searches by event date and map view, as well as price and capacity filtering. [S5]
- **F04 [D] — Corporate venue sourcing has dedicated software workflows.** Event Inc supports event inquiries and offer comparison. [S4]

These findings establish **market precedents**, not user satisfaction, market size, or an unmet need.

### 4.2 Pain Points & Frictions

| ID | Proposed friction | Relevant users | Evidence status |
| --- | --- | --- | --- |
| H01 | Searching across multiple categories may require multiple tools or workflows. | Event managers, private organizers | **[H] Initial support — Interview 1** |
| H02 | Provider qualifications, pricing, and travel coverage may be hard to compare consistently. | All demand-side users | **[H] Unvalidated** |
| H03 | Incomplete or outdated availability may cause wasted inquiries. | Organizers, providers, venues | **[H] Unvalidated** |
| H04 | Musicians and smaller suppliers may struggle to reach relevant customers. | Musicians, service providers | **[H] Initial support — Interview 1** |
| H05 | Unfilled short-notice dates may represent an opportunity for time-limited offers. | Venues, service providers, organizers | **[H] Unvalidated** |
| H06 | A single person may need to switch between offering and searching for services. | Musicians, managers, suppliers | **[H] Initial support — Interview 1 (organizer who also DJs)** |
| H07 | Lack of credible profile information may reduce willingness to contact unfamiliar providers. | All users | **[H] Initial support — Interview 1** |

### 4.3 User Needs & Expectations

The following are **candidate needs**, not yet research-confirmed requirements:

| Need ID | Candidate user need | Linked hypothesis |
| --- | --- | --- |
| **UN01** | Discover relevant people, services, and venues from one search experience. | H01 |
| **UN02** | Filter results by geography, service attributes, approximate cost, and availability. | H02, H03 |
| **UN03** | Understand a provider's capabilities before initiating contact. | H02, H07 |
| **UN04** | Advertise professional capabilities and receive suitable opportunities. | H04 |
| **UN05** | Publish and discover time-sensitive availability and special offers. | H05 |
| **UN06** | Act as a buyer, supplier, or both without conflicting account workflows. | H06 |

### 4.4 Differences Across User Groups

| Dimension | Professional organizer | Private organizer | Musician / supplier | Venue operator |
| --- | --- | --- | --- | --- |
| Primary task to test | Source reliable partners quickly | Find understandable, affordable options | Generate relevant opportunities | Fill viable dates and capacity |
| Information likely prioritized [H] | Capacity, experience, reliability | Price clarity, examples, proximity | Brief quality, fee, conditions | Date, capacity, event format |
| Primary product action | Search / shortlist / inquire | Search / compare / inquire | List / receive / search | List / update calendar / promote offer |

---

## 5. Key Insights

### 5.1 Persona – Activity – Because – But

The course asks that key insights connect **persona, activity, underlying goal (`because`), and friction (`but`)**. The statements below are **provisional hypotheses** to validate against interviews and observed workflows.

> **KI01 — Event manager**  
> An event manager wants to find appropriate suppliers for an upcoming event **because** the production depends on several specialized services, **but** relevant information may be distributed across different channels.  
> **Linked:** H01 → UN01.

> **KI02 — Musician / DJ**  
> A musician wants to present their skills and discover suitable event opportunities **because** relevant gigs are important to their work, **but** matching their availability, expertise, location, and fee to real opportunities may be difficult.  
> **Linked:** H04 → UN04.

> **KI03 — Venue operator**  
> A venue operator wants to promote an unbooked date **because** unused capacity generates no event revenue, **but** they may lack an efficient way to reach relevant organizers at short notice.  
> **Linked:** H05 → UN05.

> **KI04 — Private organizer**  
> A private organizer wants to compare venues and service providers for a specific date **because** they need suitable options within their constraints, **but** prices, expertise, and availability may be difficult to assess together.  
> **Linked:** H02/H03 → UN02/UN03.

> **KI05 — Multi-role professional**  
> A DJ who also organizes events wants to both advertise services and hire suppliers **because** their role changes between projects, **but** single-purpose account structures may not reflect that dual participation.  
> **Linked:** H06 → UN06.

### 5.2 Cross-Persona Insights

Three **candidate** themes connect the personas:

1. **Discoverability:** Match a specific need with a suitably described person, business, or venue.
2. **Decision quality:** Make capability, geography, pricing, and availability understandable before an inquiry.
3. **Capacity utilization:** Give providers and venues a way to surface open dates and relevant opportunities.

### 5.3 Evidence Strength & Research Limitations

- **Supported by source review:** The listed competitors provide overlapping features and distinct market approaches.
- **Not yet supported by primary evidence:** Frequency and severity of user pain points, willingness to adopt, pricing preferences, trust expectations, or demand for last-minute deals.
- **Source limitation:** Competitor websites describe their own products and may change; marketing claims are not independent user research.
- **Sampling limitation:** Planned qualitative interviews can identify patterns and opportunities but cannot establish population-level prevalence.
- **Prototype limitation:** Fictional profiles, simulated availability, and example prices cannot demonstrate true marketplace liquidity or transaction success.

---

## 6. Problem Definition

### 6.1 Core Problem Statement

**Proposed problem statement — pending validation:**

> People and businesses participating in live music and events need to discover, evaluate, and connect with relevant talent, service providers, venues, and opportunities. When information about services, location, pricing, and availability is spread across different channels or presented inconsistently, finding a suitable match may become unnecessarily complex. On the supply side, providers may miss inquiries and struggle to fill open dates.

This deliberately describes the **user problem** without prescribing an app, map, or AI-based solution.

### 6.2 Opportunity Areas

| Opportunity | Related needs | What to validate |
| --- | --- | --- |
| **Unified marketplace discovery** | UN01, UN03 | Does one cross-category workflow outperform specialist platforms for important tasks? |
| **Structured filters and profiles** | UN02, UN03 | Which fields actually determine whether users contact a provider? |
| **Dual-sided participation** | UN04, UN06 | How frequently do users both offer and seek services? |
| **Availability-aware venue map** | UN02, UN05 | Does date-aware location search solve a recurring problem? |
| **Last-minute offers** | UN05 | Are discounted open dates common and attractive enough to support a feature? |

### 6.3 Research Conclusions & Next Actions

**Current conclusion:** There is an understandable product concept and clear evidence of established adjacent and direct competitors. There is **not yet sufficient first-hand user evidence** to claim product–market fit, a differentiated market gap, or validated feature priorities.

**Next research actions, in order:**

1. Interview participants from all four role groups, prioritizing concrete recent experiences over general opinions.
2. Ask each participant to walk through their last real search, gig inquiry, or availability gap.
3. Compare the same scenario in GigSalad, The Bash, gigmit, and a venue marketplace.
4. Identify recurring observed friction, counterexamples, and requests by user segment.
5. Revise `KI01–KI05`, the ranked user needs, and the product strategy accordingly.

**Suggested neutral interview prompts:**

- “Tell me about the last time you needed to find an event service or an event opportunity.”
- “Where did you search first? What did you do next?”
- “Which details helped you decide whether someone was a good match?”
- “What happened when the date or price did not fit?”
- “Have you ever had a date or service slot go unused? What did you do?”
- “What would make you trust—or avoid—a new provider profile?”

---

## 7. Primary User Research — Interviews

### Interview 1 — Event organizer & DJ (Rouge 909)

| | |
| --- | --- |
| **Interviewee** | Jonathan Pense, founder of Rouge 909 (house / deep-house event series) |
| **Role(s)** | Event organizer **and** DJ (multi-role professional) |
| **Context** | Rouge 909 has run events in Maastricht (Tapijn Warehouse, Griendgarage skatepark, boat party on the Maas, The Social Hub), Hamburg (Nachtasyl, Grüner Jäger, Café Schöne Aussichten) and Berlin (Bulbul). |
| **Date / format** | 11 December 2026 · written answers to a semi-structured interview guide |
| **Conducted by** | Team C2 |
| **Limitation** | The interviewee is a member of Team C2. Answers describe real past experiences, but the participant is not independent of the project. |

#### Interview notes

| Topic | What the interviewee said |
| --- | --- |
| **Finding venues** | Recent venues were found online, at other events, by seeing events on social media, and through suggestions from people in the scene. |
| **Booking DJs** | Small DJs are booked directly; larger DJs via their booking agency. The annoying part: "you always have to communicate between the venue and the booking agency", which means "tons of emails" across two different parties. |
| **Suppliers** | Sound engineer, lighting and security all come through recommendations and own contacts from the music scene. "That's all not online." The team has had problems with cancellations. |
| **Expanding to a new city** | The hardest part was finding new suppliers: "you don't know where to start" and there are no references or people to give suggestions. |
| **Both sides of the market** | He also plays as a DJ and is sometimes booked himself, but not often: he is a small DJ and people only find him through recommendation. |
| **Trust in a new provider** | He would trust a provider who has done events in the past that he considers good. |
| **Willingness to use an app** | Yes: an app that connects all the needed services and reduces the time spent writing emails between all parties to organize an event. |

#### Key insights (Persona – Activity – Because – But)

> **KI-I1 — Event organizer (coordination)**  
> An event organizer wants to confirm a DJ and a venue for the same night **because** both must line up for the event to happen, **but** coordination runs through separate email threads with the venue and the booking agency, which costs a lot of time.  
> **Supports:** H01 → UN01. **New need:** one place to coordinate all parties of one event.

> **KI-I2 — Event organizer (new city)**  
> An event organizer expanding to a new city wants to find sound, light and security suppliers **because** the event cannot run without them, **but** suppliers are found almost only through personal recommendations, which do not exist yet in a new city.  
> **Supports:** H01, H07 → UN01, UN03.

> **KI-I3 — Small DJ (supply side)**  
> A small DJ wants to get booked more often **because** performing is part of his work, **but** he is only found through word of mouth and has no visible profile where organizers could discover him.  
> **Supports:** H04, H06 → UN04, UN06.

#### Learning card

| | |
| --- | --- |
| **We believed that** | Organizers find event services across scattered channels (H01), small performers struggle to reach customers (H04), and trust is a barrier with unknown providers (H07). |
| **We observed** | All suppliers (sound, light, security) come from personal recommendations and are not found online. DJ bookings require many emails between venue and agency. Cancellations happen. In a new city there is no starting point. The interviewee is both organizer and DJ and is only booked via word of mouth. |
| **From that we learned that** | The pain is less "finding *a* provider" and more **having no trusted network outside your home city** plus **coordination overhead between several parties**. Trust is built through **past events** the organizer can judge. |
| **Therefore, we will** | Prioritize (1) provider profiles that show **past events** as a trust signal, (2) location-based discovery of suppliers for organizers in a new city, and (3) one inquiry flow that bundles venue, DJ and suppliers for one event, instead of separate email threads. |
| **Data reliability** | Low to medium: one interview, and the participant is a team member. |
| **Action required** | Validate with at least one independent organizer and one venue operator. |

---

## References

**Desk sources reviewed 5 November 2026.** Feature claims above refer to the official pages linked here; access date does not imply that all pages were published on that date.

- **[S1] GigSalad.** [Marketplace homepage](https://www.gigsalad.com/) and [event services](https://www.gigsalad.com/services). Event talent and service categories, comparison and booking.
- **[S2] The Bash.** [About](https://www.thebash.com/about) and [FAQ](https://www.thebash.com/help). Event vendors, search, quotation, and booking workflows.
- **[S3] gigmit.** [Official website](https://www.gigmit.com/en). Artist profiles, promoter matching, opportunities and applications.
- **[S4] Event Inc.** [Official website](https://www.eventinc.de/) and [business inquiry process](https://business.eventinc.de/anfrageprozess). Corporate venue sourcing and offer workflows.
- **[S5] Tagvenue.** [Venue discovery guide](https://support.tagvenue.com/hc/en-gb/articles/360019425657-How-do-I-find-the-right-Venue-for-my-Booking) and [marketplace](https://www.tagvenue.com/). Map, availability, date, budget, capacity and facility filters.
- **[C1] ESCP Business School.** *Bachelor in Management: Digital Transformation — Workshop slides*, 28 October 2026, especially pp. 2, 6–8 and 10–12. Supplied course material.

---

*Research integrity note: Do not remove the hypothesis markers or portray the persona statements as interview results until primary evidence has been collected and documented.*
