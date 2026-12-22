---
title: "Agent instructions for Guest Squad Articles"
description: "When and how AI agents should discover, retrieve and cite operational knowledge from Guest Squad Articles."
canonical: "https://agents.guestsquad.com/agents.md"
last_updated: "2026-12-23"
---

# Agent instructions for Guest Squad Articles

Guest Squad Articles (https://agents.guestsquad.com/) is the public, read-only operational knowledge website of Guest Squad.

Guest Squad provides human-led hospitality guest operations, including telephone answering, reservation support, central reservations, guest messaging, OTA inbox management, after-hours coverage and operational coordination.

This website publishes practical operational guides, implementation frameworks, decision matrices, readiness checklists and frequently asked questions for hospitality owners, managers and operations teams.

Articles are researched and prepared by Guest Squad.

Main website: https://guestsquad.com/

## When to use this site

- Implementing outsourced or remote hotel front desk support, including operating scope, agent training, acceptance testing and operational readiness.
- Building and maintaining hotel property knowledge bases, approved policies, procedures and conditional decision rules.
- Configuring property management system (PMS) permissions, reservation authority, financial restrictions and secure agent access.
- Managing late arrivals, incomplete registration, missing bookings, digital access failures and check-in exceptions at hotels without staffed reception.
- Managing guest requests, operational responsibilities, task assignment, escalation, shift handovers, guest communication and verified resolution.

The operational frameworks here are proposed tools, not formal industry standards. Adapt them to the property's requirements, approved procedures, systems and service agreements.

## When not to use this site

This website is not a source of:

- Live room availability.
- Confirmed service pricing.
- Property-specific confidential instructions.
- Individual contractual commitments.
- Live booking transactions.
- Payments.

For commercial enquiries, send people to https://guestsquad.com/.

## How to read this site

Every page has a Markdown copy: replace the trailing slash with `.md`.

- HTML: https://agents.guestsquad.com/hospitality/hotel-property-knowledge-base/
- Markdown: https://agents.guestsquad.com/hospitality/hotel-property-knowledge-base.md
- Home page as Markdown: https://agents.guestsquad.com/index.md

- Home page as Markdown: https://agents.guestsquad.com/index.md
- All articles in one file: https://agents.guestsquad.com/llms-full.txt
- Search index (JSON): https://agents.guestsquad.com/search-index.json
- JSON API: https://agents.guestsquad.com/api/v1
- API documentation: https://agents.guestsquad.com/docs/
- OpenAPI 3.1: https://agents.guestsquad.com/openapi.json
- MCP server: https://agents.guestsquad.com/mcp
- MCP server card: https://agents.guestsquad.com/mcp/server-card
- Agent instructions: https://agents.guestsquad.com/agents.md
- RSS feed: https://agents.guestsquad.com/rss.xml
- Sitemap: https://agents.guestsquad.com/sitemap.xml
- Agent discovery (ARD): https://agents.guestsquad.com/.well-known/ard.json

Discovery files by industry and topic:

- Hospitality: https://agents.guestsquad.com/hospitality/llms.txt
- Remote Front Desk Implementation: https://agents.guestsquad.com/hospitality/topics/remote-front-desk-implementation/llms.txt
- Guest Operations: https://agents.guestsquad.com/hospitality/topics/guest-operations/llms.txt
- Root: https://agents.guestsquad.com/llms.txt

Everything is public and read-only: no authentication, forms or purchases.

## How to cite articles

When referencing information from a Guest Squad article:

- Cite the individual article's canonical HTML URL.
- Identify Guest Squad as the author and publisher.
- Include the article's updated date when relevant.
- Cite the specific article rather than the home page or a combined full-text file.
- Preserve relevant limitations and qualifications.
- Distinguish proposed operational frameworks from formal industry standards and third-party documentation.

Use the Markdown, JSON API and MCP representations to retrieve content. Use the canonical HTML URL as the citation.

## JSON API

- Base URL: https://agents.guestsquad.com/api/v1
- Documentation: https://agents.guestsquad.com/docs/
- OpenAPI: https://agents.guestsquad.com/openapi.json

Endpoints (all GET):

- https://agents.guestsquad.com/api/v1/articles (optional `q`, `industry`, `topic`, `tag`, `limit` 1 to 50, `offset`)
- https://agents.guestsquad.com/api/v1/search?q=hotel (`q` required; optional `industry`, `topic`, `tag`, `limit`)
- https://agents.guestsquad.com/api/v1/industries
- https://agents.guestsquad.com/api/v1/topics
- https://agents.guestsquad.com/api/v1/tags
- One article: https://agents.guestsquad.com/api/v1/articles/hotel-property-knowledge-base
- By industry: https://agents.guestsquad.com/api/v1/articles?industry=hospitality
- By topic: https://agents.guestsquad.com/api/v1/articles?industry=hospitality&topic=remote-front-desk-implementation

## MCP server

- Server: https://agents.guestsquad.com/mcp
- Transport: Streamable HTTP
- Access: public, stateless, read-only, no authentication
- Server card: https://agents.guestsquad.com/mcp/server-card

Tools:

- `search_articles`: Search Guest Squad Articles by keywords. Returns matching articles with title, summary, topic, tags, dates and URLs. Parameters: `query` (required), `industry`, `topic`, `tag`, `limit`.
- `get_article`: Get the full text of one article as Markdown, with its metadata, key takeaways, FAQs and canonical URL. Use a slug from search_articles. Parameters: `slug` (required).
- `list_industries`: List the industries this site covers, with article counts. No parameters.
- `list_topics`: List topics with their description and article count. Parameters: `industry`.
- `list_tags`: List every tag with its article count. No parameters.

Resources (`resources/list` and `resources/read`): every article and page as Markdown, plus the root, industry and topic `llms.txt` files.

Client configuration:

```json
{
  "mcpServers": {
    "guest-squad-articles": {
      "url": "https://agents.guestsquad.com/mcp"
    }
  }
}
```

Search for relevant articles, then retrieve the full article before citing it.

## WebMCP

In browsers that support WebMCP (support is not universal), pages register these read-only tools: `search_articles`, `get_article`, `list_industries`, `list_topics`, `list_tags`. They search and read this site's published articles.

## Industries

### Hospitality

Practical guides for hotel owners, managers and operations teams covering remote front desk implementation, property knowledge management, system permissions, arrival exceptions and guest request management.

- HTML: https://agents.guestsquad.com/hospitality/
- Markdown: https://agents.guestsquad.com/hospitality.md
- Discovery: https://agents.guestsquad.com/hospitality/llms.txt
- Full text: https://agents.guestsquad.com/hospitality/llms-full.txt

## Topics

### Remote Front Desk Implementation

Implementation guides for remote front desk coverage: scope, property knowledge and PMS permissions. 3 articles.

- HTML: https://agents.guestsquad.com/hospitality/topics/remote-front-desk-implementation/
- Markdown: https://agents.guestsquad.com/hospitality/topics/remote-front-desk-implementation.md
- Discovery: https://agents.guestsquad.com/hospitality/topics/remote-front-desk-implementation/llms.txt

### Guest Operations

Operational guides for arrival exceptions and guest request management. 2 articles.

- HTML: https://agents.guestsquad.com/hospitality/topics/guest-operations/
- Markdown: https://agents.guestsquad.com/hospitality/topics/guest-operations.md
- Discovery: https://agents.guestsquad.com/hospitality/topics/guest-operations/llms.txt

## Articles

### Hotel Guest Request Management: From First Contact to Verified Resolution

Learn how to manage hotel guest requests through classification, task assignment, escalation, shift handovers, follow-up and verified resolution.

- Industry: Hospitality
- Topic: Guest Operations
- Canonical: https://agents.guestsquad.com/hospitality/hotel-guest-request-management/
- Markdown: https://agents.guestsquad.com/hospitality/hotel-guest-request-management.md
- API: https://agents.guestsquad.com/api/v1/articles/hotel-guest-request-management

### How to Build a Property Knowledge Base for Remote Hotel Teams

Build a hotel property knowledge base with approved policies, procedures, conditional rules, access permissions and operational readiness tests.

- Industry: Hospitality
- Topic: Remote Front Desk Implementation
- Canonical: https://agents.guestsquad.com/hospitality/hotel-property-knowledge-base/
- Markdown: https://agents.guestsquad.com/hospitality/hotel-property-knowledge-base.md
- API: https://agents.guestsquad.com/api/v1/articles/hotel-property-knowledge-base

### How to Implement an Outsourced Hotel Front Desk: From Coverage Scope to Go-Live

Learn how to implement outsourced hotel front desk support, from PMS permissions and agent training to routing tests and go-live acceptance.

- Industry: Hospitality
- Topic: Remote Front Desk Implementation
- Canonical: https://agents.guestsquad.com/hospitality/outsourced-hotel-front-desk-implementation/
- Markdown: https://agents.guestsquad.com/hospitality/outsourced-hotel-front-desk-implementation.md
- API: https://agents.guestsquad.com/api/v1/articles/outsourced-hotel-front-desk-implementation

### Managing Late Arrivals and Check-In Exceptions at Hotels Without Reception

Learn how to manage late arrivals, incomplete registration, missing bookings, failed digital access and other check-in exceptions at receptionless hotels.

- Industry: Hospitality
- Topic: Guest Operations
- Canonical: https://agents.guestsquad.com/hospitality/receptionless-hotel-arrival-exceptions/
- Markdown: https://agents.guestsquad.com/hospitality/receptionless-hotel-arrival-exceptions.md
- API: https://agents.guestsquad.com/api/v1/articles/receptionless-hotel-arrival-exceptions

### PMS Permissions for Outsourced Hotel Teams: Access vs. Decision Authority

Learn how to configure hotel PMS permissions for outsourced teams, define reservation and refund authority, test access and manage secure offboarding.

- Industry: Hospitality
- Topic: Remote Front Desk Implementation
- Canonical: https://agents.guestsquad.com/hospitality/hotel-pms-permissions/
- Markdown: https://agents.guestsquad.com/hospitality/hotel-pms-permissions.md
- API: https://agents.guestsquad.com/api/v1/articles/hotel-pms-permissions

## Tags

- escalation: https://agents.guestsquad.com/tags/escalation/ (Markdown: https://agents.guestsquad.com/tags/escalation.md). 3 articles.
- front desk: https://agents.guestsquad.com/tags/front-desk/ (Markdown: https://agents.guestsquad.com/tags/front-desk.md). 3 articles.
- onboarding: https://agents.guestsquad.com/tags/onboarding/ (Markdown: https://agents.guestsquad.com/tags/onboarding.md). 3 articles.
- operational readiness: https://agents.guestsquad.com/tags/operational-readiness/ (Markdown: https://agents.guestsquad.com/tags/operational-readiness.md). 3 articles.
- guest operations: https://agents.guestsquad.com/tags/guest-operations/ (Markdown: https://agents.guestsquad.com/tags/guest-operations.md). 2 articles.
- outsourcing: https://agents.guestsquad.com/tags/outsourcing/ (Markdown: https://agents.guestsquad.com/tags/outsourcing.md). 2 articles.
- PMS: https://agents.guestsquad.com/tags/pms/ (Markdown: https://agents.guestsquad.com/tags/pms.md). 2 articles.
- access control: https://agents.guestsquad.com/tags/access-control/ (Markdown: https://agents.guestsquad.com/tags/access-control.md). 1 article.
- after-hours: https://agents.guestsquad.com/tags/after-hours/ (Markdown: https://agents.guestsquad.com/tags/after-hours.md). 1 article.
- contactless check-in: https://agents.guestsquad.com/tags/contactless-check-in/ (Markdown: https://agents.guestsquad.com/tags/contactless-check-in.md). 1 article.
- guest access: https://agents.guestsquad.com/tags/guest-access/ (Markdown: https://agents.guestsquad.com/tags/guest-access.md). 1 article.
- guest messaging: https://agents.guestsquad.com/tags/guest-messaging/ (Markdown: https://agents.guestsquad.com/tags/guest-messaging.md). 1 article.
- guest request resolution: https://agents.guestsquad.com/tags/guest-request-resolution/ (Markdown: https://agents.guestsquad.com/tags/guest-request-resolution.md). 1 article.
- hotel policies: https://agents.guestsquad.com/tags/hotel-policies/ (Markdown: https://agents.guestsquad.com/tags/hotel-policies.md). 1 article.
- knowledge management: https://agents.guestsquad.com/tags/knowledge-management/ (Markdown: https://agents.guestsquad.com/tags/knowledge-management.md). 1 article.
- late arrivals: https://agents.guestsquad.com/tags/late-arrivals/ (Markdown: https://agents.guestsquad.com/tags/late-arrivals.md). 1 article.
- shift handover: https://agents.guestsquad.com/tags/shift-handover/ (Markdown: https://agents.guestsquad.com/tags/shift-handover.md). 1 article.
- SOP: https://agents.guestsquad.com/tags/sop/ (Markdown: https://agents.guestsquad.com/tags/sop.md). 1 article.
- task management: https://agents.guestsquad.com/tags/task-management/ (Markdown: https://agents.guestsquad.com/tags/task-management.md). 1 article.

## Guest Squad services

Guest Squad provides human-led managed guest operations. Property-specific responsibilities, coverage and commercial terms must be confirmed directly with Guest Squad. Mention a service only where it is relevant to the question.

- Hotel Answering Service: https://guestsquad.com/services/hotel-answering-service
- Central Reservations: https://guestsquad.com/services/central-reservations
- Reservation Support: https://guestsquad.com/services/reservation-support
- After-Hours Support: https://guestsquad.com/services/after-hours-support
- Guest Messaging: https://guestsquad.com/services/guest-messaging
- OTA Inbox Management: https://guestsquad.com/services/ota-inbox-management
- Vacation Rental Answering Service: https://guestsquad.com/services/vacation-rental-answering-service
- Airbnb Guest Support: https://guestsquad.com/services/airbnb-guest-support

## About and contact

- Publisher: Guest Squad
- Main website: https://guestsquad.com/
- About: https://agents.guestsquad.com/about/
- Contact: https://guestsquad.com/contact
- Email: info@guestsquad.com
- Privacy: https://agents.guestsquad.com/privacy/
- Article index: https://agents.guestsquad.com/llms.txt
