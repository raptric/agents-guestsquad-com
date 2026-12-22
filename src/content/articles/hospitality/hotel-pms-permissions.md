---
uid: "HOSP-A19"
status: "published"
author: "Guest Squad"
datePublished: "2026-12-23"
dateModified: "2026-12-23"
title: "PMS Permissions for Outsourced Hotel Teams: Access vs. Decision Authority"
seoTitle: "Hotel PMS Permissions for Outsourced Front Desk Teams"
description: "Learn how to configure hotel PMS permissions for outsourced teams, define reservation and refund authority, test access and manage secure offboarding."
topic: "remote-front-desk-implementation"
tags: ["pms", "access-control", "front-desk", "outsourcing", "onboarding", "operational-readiness"]
relatedServices: ["https://guestsquad.com/services/hotel-answering-service", "https://guestsquad.com/services/reservation-support", "https://guestsquad.com/services/central-reservations"]
relatedArticles: ["outsourced-hotel-front-desk-implementation", "hotel-property-knowledge-base", "receptionless-hotel-arrival-exceptions", "hotel-guest-request-management"]
---

When a hotel outsources front desk or reservation support, its remote agents may need access to the property management system (PMS) to check availability, review reservations, create bookings and assist existing guests.

However, giving agents access to a PMS does not automatically authorize them to perform every action available within that system.

Hotels should establish operational decision authority first, configure system permissions to support those responsibilities, and validate the resulting access before activating outsourced coverage.

This guide provides a practical framework for managing PMS permissions while retaining appropriate control over reservations, rates, payments and property operations.

## Key takeaways

- Technical system permissions and operational decision authority are separate requirements.
- Grant access according to assigned responsibilities rather than job titles alone.
- Define which reservation, pricing and financial actions require property approval.
- Test both permitted and prohibited actions before activating live coverage.
- Review and revoke access when responsibilities or service arrangements change.

## What are hotel PMS permissions?

Hotel PMS permissions are system-level controls that determine which information a user can view and which actions they can perform within a property management system.

Depending on the platform, these permissions may govern:

- Viewing reservations and guest records.
- Creating or modifying bookings.
- Changing reservation status.
- Managing room assignments.
- Viewing or adjusting charges.
- Processing payments and refunds.
- Accessing reports.
- Managing system settings and other users.

Cloudbeds and Mews both provide configurable role-based access controls. Available privileges depend on the platform, account features and configuration.

See [Cloudbeds role privileges](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/19300997644443-Role-privileges-and-permissions-in-Cloudbeds-PMS) and [Mews user roles and permissions](https://help.mews.com/s/article/setting-up-workplace-privileges) for examples.

## 1. Understand access versus decision authority

A PMS permission establishes whether a system allows an action. Decision authority establishes whether the hotel has authorized the user to perform that action under particular circumstances.

The distinction matters because a single system permission may support several operational situations that require different levels of approval.

| Concept | Question it answers | Example |
|---|---|---|
| Information access | What can the agent see? | View a reservation |
| System permission | What can the agent technically do? | Change reservation dates |
| Decision authority | When may the agent take that action? | Modify dates within an approved policy |
| Approval requirement | Who authorizes an exception? | Manager approves a fee waiver |
| Operational accountability | Who records and verifies the outcome? | Agent documents the approved change |

For example, an agent may have permission to modify reservations but only be authorized to make changes that comply with the applicable booking conditions.

Changing a non-refundable booking, waiving a cancellation charge or overriding an approved rate may require separate authorization.

The PMS configuration and the hotel's operating procedures must work together.

## 2. Define the role before granting system access

Do not begin by giving an outsourced agent the same permissions as an existing front desk employee.

An on-site employee may perform financial, administrative and physical operational activities that are not included in the outsourced service.

Start with the agreed responsibilities.

### Illustrative access profiles

| Support profile | Typical responsibilities | Potential access requirements |
|---|---|---|
| Telephone answering | General questions and message taking | Property knowledge; PMS access may not be required |
| Reservation support | Availability, rates and approved booking creation | Reservation and inventory functions |
| Guest messaging | Booking-related questions and guest requests | Relevant reservation information and approved messaging channels |
| After-hours support | Arrival assistance and overnight coordination | Relevant guest records and approved operational functions |
| Central reservations | Reservation handling across multiple properties | Approved multi-property reservation access |

These profiles are proposed operating models rather than built-in roles available in every PMS.

The actual permission configuration should reflect the activities included in the service agreement.

For broader implementation guidance, use the [outsourced hotel front desk implementation framework](/hospitality/outsourced-hotel-front-desk-implementation/).

## 3. Create a PMS permissions and decision authority matrix

The following matrix provides a starting point for hotels defining remote agent responsibilities.

The examples represent illustrative operating rules. They are not universal PMS settings or Guest Squad contractual permissions.

### Reservation and operational authority matrix

| Activity | Potential system permission | Illustrative decision authority |
|---|---|---|
| View availability | Inventory access | Permitted for reservation inquiries |
| View published rates | Rate information access | Quote approved rates |
| View reservations | Reservation access | Access records relevant to the assigned property and task |
| Create reservations | Booking creation | Permitted within approved booking rules |
| Modify reservation dates | Reservation modification | Permitted within applicable conditions |
| Change guest details | Guest record modification | Permitted after appropriate verification |
| Assign or change rooms | Room assignment | Only within approved operating rules |
| Cancel reservations | Cancellation access | According to documented cancellation authority |
| Override room rates | Rate modification | Property approval required by default |
| Apply discounts | Pricing or adjustment access | Only within expressly delegated limits |
| Waive cancellation fees | Financial adjustment access | Property approval required by default |
| Issue refunds | Payment or refund access | Restricted unless expressly authorized |
| Access financial reports | Reporting access | Limited to operational need |
| Manage rate plans | Revenue configuration | Retained by the hotel unless separately assigned |
| Manage users and roles | Administrative access | Retained by designated system administrators |
| Configure integrations | System administration | Retained by authorized technical administrators |

For every activity in the actual service scope, document:

- Whether system access is required.
- Whether the agent may perform the action independently.
- Applicable conditions and limits.
- Who approves exceptions.
- What evidence must be recorded.
- Who verifies completion where required.

If the platform cannot separate required functions from higher-risk actions, consider a more restricted workflow, additional approval controls or retaining the affected responsibility with the property.

Do not assume that written instructions alone eliminate the risks of excessive technical access.

## 4. Establish reservation modification and cancellation rules

Reservation handling can involve several actions that appear similar within a PMS but have different commercial consequences.

A date change may affect room availability, pricing, cancellation terms or an existing payment arrangement.

A cancellation may involve financial adjustments, OTA procedures or a request for an exception.

### Example reservation decision matrix

| Guest request | Required checks | Authorized action |
|---|---|---|
| New direct reservation | Availability, rates and booking terms | Create if delegated |
| Date modification | Booking conditions, availability and pricing | Modify if within authority |
| Guest name correction | Identity verification and channel rules | Correct if permitted |
| Room category change | Availability, price difference and policy | Follow approved change procedure |
| Cancellation within applicable policy | Booking terms, channel rules and authority | Process only if delegated |
| Cancellation outside policy | Applicable terms and exception request | Refer to designated approver |
| OTA reservation modification | Platform requirements and booking conditions | Follow approved channel workflow |
| Refund request | Payment record, eligibility and authority | Refer or process only if authorized |

An agent should not confirm a reservation change before the required availability, pricing and approval checks have been completed.

Where booking conditions differ from general hotel policies, identify the applicable terms and refer unresolved conflicts to the authorized decision-maker.

## 5. Define payment and financial access boundaries

Financial permissions require particular attention because they can affect guest charges, refunds, accounting records and payment security.

Assign these permissions according to the agreed service scope.

### Illustrative financial control matrix

| Financial activity | Suggested default arrangement |
|---|---|
| Explain published deposit policy | Permitted using approved information |
| Explain an existing charge | Permitted after appropriate guest verification |
| Send an approved payment link | Permitted if included in the authorized workflow |
| Record a payment | Only through an approved process and with delegated authority |
| Change a room charge | Restricted unless expressly authorized |
| Waive a fee | Refer to authorized approver unless delegated |
| Issue a refund | Restricted unless expressly authorized |
| Export financial data | Limited to approved roles and purposes |
| Perform financial night audit | Separately agreed responsibility |

A hotel may choose to retain all refund and financial adjustment authority while allowing its outsourced agents to explain charges and coordinate payment-related requests.

Where remote staff handle payments, the property and provider should agree on an appropriate payment security process.

Avoid collecting or recording card details in ordinary guest messaging tools, knowledge bases or general operational logs.

PCI Security Standards Council guidance prohibits retaining card verification codes after authorization, including when encrypted. See its [card verification code storage guidance](https://www.pcisecuritystandards.org/faqs/1280/).

Where call recordings are used during payment-related interactions, assess whether the payment workflow prevents prohibited or unnecessary card data from being retained.

System permissions alone do not establish PCI DSS compliance. Payment security responsibilities require a separately assessed operating process.

## 6. Configure role-based access securely

Once operational responsibilities have been approved, configure the required access in the property's systems.

### Role configuration process

| Step | Required action |
|---|---|
| Identify users | Confirm who requires access |
| Define responsibilities | Match each user or role to the approved service scope |
| Configure permissions | Enable only required functions |
| Assign property access | Restrict users to relevant properties |
| Secure authentication | Apply approved authentication controls |
| Validate access | Test permitted and prohibited activities |
| Record approval | Document who authorized the configuration |
| Review access | Reassess permissions when responsibilities change |

Use individual authorized accounts or supported delegated access rather than sharing employee credentials.

Apply multi-factor authentication where supported, together with the property's approved device, network and security requirements.

Avoid granting administrative permissions simply because a restricted role is inconvenient to configure.

Cloudbeds provides documentation for [adding, editing and deleting user roles](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/218512377-Add-edit-or-delete-roles). Mews similarly documents [setting up and customizing user roles](https://help.mews.com/s/article/Set-up-and-customize-user-roles?language=en_US).

Role names, available controls and permission dependencies vary. Use the documentation applicable to the property's actual system configuration.

## 7. Establish property-level access for hotel groups

For multi-property support, access should reflect which properties an agent is authorized to serve.

A central reservations agent may require access to several properties, while a dedicated front desk support agent may only require access to one.

### Multi-property access matrix

| User role | Property A | Property B | Property C |
|---|---|---|---|
| Property A support agent | Approved operational access | None | None |
| Property B support agent | None | Approved operational access | None |
| Central reservations agent | Reservation functions | Reservation functions | Reservation functions |
| Portfolio operations supervisor | Agreed supervisory access | Agreed supervisory access | Agreed supervisory access |
| Financial approver | According to assigned authority | According to assigned authority | According to assigned authority |

This example assumes that the relevant systems can support the required property-level restrictions.

If they cannot, evaluate alternative workflows or access arrangements before granting broader portfolio access.

Agents should identify the correct property and reservation before taking action.

A shared knowledge base does not mean that agents should automatically receive system access across every property.

Instructions for each property can be organized in a [shared property knowledge base](/hospitality/hotel-property-knowledge-base/).

## 8. Document approvals and operational exceptions

Approval requirements should identify more than the name of a manager.

For each restricted activity, document the request, approval channel, authorized decision-maker and what happens when approval cannot be obtained.

### Operational approval record

| Field | Purpose |
|---|---|
| Property | Identify the affected hotel |
| Reservation reference | Identify the relevant booking |
| Requested action | Describe the proposed change |
| Reason | Explain why the action is requested |
| Applicable policy | Identify the governing conditions |
| Approver | Identify the authorized decision-maker |
| Decision | Approved, declined or pending |
| Approval conditions | Record any limits or requirements |
| Action taken | Record the completed activity |
| Completion status | Confirm whether the request remains open |

For example, an agent handling a request to waive a cancellation fee should record the reason, verify the applicable booking conditions and seek approval through the agreed channel.

The agent should not promise the waiver while approval remains outstanding.

Where approval cannot be obtained, communicate an appropriate next update to the guest and transfer responsibility according to the approved handover procedure.

For guest access problems on arrival, see [managing check-in exceptions at hotels without reception](/hospitality/receptionless-hotel-arrival-exceptions/).

To keep unresolved approvals visible, see [managing guest requests through to verified resolution](/hospitality/hotel-guest-request-management/).

## 9. Test permissions before activating outsourced coverage

A configured PMS role should be tested against actual operating responsibilities.

Testing should confirm that agents can perform required actions and that prohibited or unnecessary access is restricted.

### PMS access acceptance testing matrix

| Test scenario | Expected result |
|---|---|
| Check room availability | Approved availability information is accessible |
| Quote a room rate | Current approved rate can be retrieved |
| View an assigned reservation | Relevant booking information is accessible |
| Create an authorized booking | Booking can be created within scope |
| Modify an eligible reservation | Approved changes can be completed |
| Request an unauthorized discount | Required approval procedure is followed |
| Attempt an unauthorized refund | System restriction or approved control prevents execution |
| Access unrelated property records | Access is denied or appropriately restricted |
| Attempt administrative configuration | Unauthorized administrative access is prevented |
| Review sensitive guest information | Access is restricted to operational need |
| Handle an OTA modification | Approved channel procedure is followed |
| Approval contact is unavailable | Backup or pending-request procedure activates |
| PMS becomes unavailable | Approved outage procedure is followed |
| Remove a test user's access | Revoked user can no longer access the relevant system |

Conduct permission tests in an approved test environment or using controlled test records.

Avoid creating unnecessary live reservations, payments, refunds or guest record changes.

Record the expected result, actual result, test status, correction owner and retest outcome.

An unresolved critical access or financial control failure should prevent activation of the affected responsibility.

## 10. Review and revoke access throughout the service lifecycle

PMS access management continues after implementation.

Review permissions when:

- A new agent joins the support team.
- An agent changes responsibilities.
- Additional properties are added.
- The service scope changes.
- New systems or integrations are introduced.
- A security incident occurs.
- An employee or service provider leaves.

A periodic access review should supplement these event-driven changes.

### Access revocation checklist

When an agent or external provider no longer requires access, confirm:

- [ ] Relevant PMS access has been disabled.
- [ ] OTA and guest messaging access has been removed.
- [ ] Remote access or VPN permissions have been revoked where applicable.
- [ ] Assigned integration credentials or tokens have been revoked or rotated where applicable.
- [ ] Outstanding guest requests have been transferred.
- [ ] Required operational records have been returned or retained appropriately.
- [ ] The access removal has been verified and documented.

Follow the property's applicable data retention, security and contractual requirements.

Removing access from one system does not automatically remove access from every connected platform.

## Example: Outsourced reservation support without financial authority

Consider a hypothetical independent hotel introducing remote reservation support.

The hotel wants agents to check availability, quote approved rates, create direct reservations and modify eligible bookings.

It retains all authority over refunds, discretionary discounts and rate overrides.

| Activity | Access arrangement |
|---|---|
| View availability and rates | Enabled |
| Create reservations | Enabled within approved scope |
| Modify reservations | Enabled within documented conditions |
| Change rate plans | Restricted |
| Issue refunds | Restricted |
| Waive fees | Refer to property management |
| Manage users | Restricted |

During testing, the hotel discovers that its proposed role allows agents to modify financial charges beyond their agreed responsibilities.

The property should review whether the relevant permissions can be restricted. If the required functionality cannot be separated, it should establish an alternative controlled workflow or retain the affected activity internally.

The agreed service should begin only after the relevant access and authorization controls have been validated.

This example is illustrative and does not represent an actual customer deployment.

## PMS permission readiness checklist

Before activating outsourced hotel support, confirm:

- [ ] The service scope is documented.
- [ ] Required PMS activities are identified.
- [ ] Operational decision authority is approved.
- [ ] Financial and reservation exceptions have documented approval rules.
- [ ] Individual authorized accounts are configured.
- [ ] Property-level access is restricted appropriately.
- [ ] Administrative permissions are limited.
- [ ] Authentication and security controls are established.
- [ ] Approved payment workflows are documented.
- [ ] Permitted and prohibited actions have been tested.
- [ ] Approval and backup contacts are verified.
- [ ] Access review and revocation procedures are established.

This checklist is a proposed operational readiness tool, not a security certification or compliance assessment.

## Frequently asked questions

### What PMS permissions should outsourced hotel agents have?

They should have only the access needed for their agreed responsibilities. Reservation support may require availability and booking functions, while basic telephone answering may not require PMS access.

### Can outsourced hotel agents create or modify reservations?

Yes, when the PMS supports those actions and the property has expressly delegated the relevant authority. Booking conditions and exception procedures must still be followed.

### Should outsourced front desk agents have administrator access?

Administrator access should not be granted by default. Configure a restricted role that supports the approved responsibilities and retain administrative control with designated administrators.

### Can outsourced agents process payments or refunds?

Only when the property has approved the activity, the relevant permissions are configured and an appropriate payment security process is established. Properties may retain financial authority internally.

### How should hotels remove PMS access when outsourcing ends?

Disable the relevant user accounts and revoke associated access across connected systems. Transfer unresolved operational responsibilities and verify that access has actually been removed.

## Configuring outsourced guest support with Guest Squad

Guest Squad provides human-led hospitality guest operations, including telephone answering, reservation support, guest messaging and after-hours coordination within agreed service boundaries.

Property-specific procedures, system access and operational authority are defined as part of preparing the outsourced support arrangement.

Explore [Hotel Answering Service](https://guestsquad.com/services/hotel-answering-service) for broader guest communication coverage, [Reservation Support](https://guestsquad.com/services/reservation-support) for booking-related assistance, or [Central Reservations Desk](https://guestsquad.com/services/central-reservations) for multi-property reservation operations.

## External references

- [Cloudbeds — Role privileges and permissions in Cloudbeds PMS](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/19300997644443-Role-privileges-and-permissions-in-Cloudbeds-PMS)
- [Cloudbeds — Add, edit or delete roles](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/218512377-Add-edit-or-delete-roles)
- [Mews — Managing user roles and permissions](https://help.mews.com/s/article/setting-up-workplace-privileges)
- [Mews — Set up and customize user roles](https://help.mews.com/s/article/Set-up-and-customize-user-roles?language=en_US)
- [PCI Security Standards Council — FAQ 1280: Card verification code storage](https://www.pcisecuritystandards.org/faqs/1280/)

## Related resources

- [How to Choose a Hotel Answering Service](https://guestsquad.com/resources/how-to-choose-hotel-answering-service)
- [After-Hours Hotel Front Desk Support Checklist](https://guestsquad.com/resources/after-hours-hotel-support-checklist)
- [Hotel Guest Messaging SOP Template](https://guestsquad.com/resources/hotel-guest-messaging-sop-template)

The permission matrices, approval records and readiness tests in this guide are proposed operational tools. Adapt them to your property's systems, contractual arrangements, security requirements and delegated responsibilities.
