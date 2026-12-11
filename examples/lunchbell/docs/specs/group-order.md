# Group order

Epic LB-20 · status on 11 Dec 2026 · Lunchbell is a made-up app.

## Problem

Office lunch is a mess. One person collects orders in the team chat, types them all in, pays, then chases everyone for money.

## v1

- The host starts a group order in the iOS or Android app: picks a deadline and a cap per person, and shares a link.
- Guests need no app and no account. The link opens a web page where they add their own food, up to the cap.
- At the deadline the order closes. The host pays once, for everyone.
- The restaurant gets one order, grouped by person.
- After delivery, each guest sees what they owe the host and ticks "I paid".

Not in v1: splitting the payment, paying back inside Lunchbell, more than one restaurant per order, starting on the web.

## Decisions

| Topic | Decision | Why |
| --- | --- | --- |
| Guest account | None: the link is enough | Coworkers just want lunch. A sign-up loses them. |
| Who pays | The host, for everyone | One payment, one delivery, one tip. |
| Paying back | Outside Lunchbell in v1 | Moving money between people is a big build. |
| Cap | A hard limit per person | The host never pays more than she agreed to. |
| Deadline | The host sets it; the cart locks | The restaurant needs one order, on time. |
| Where it starts | The apps only in v1 | Most group orders start on a phone. |

## Tickets

| Id | Title | Status |
| --- | --- | --- |
| LB-21 | Spec: group order flow and limits | Done |
| LB-22 | Backend: group carts, guests, one checkout | Done |
| LB-23 | Web: guest page (join, add food, what you owe) | Next |
| LB-24 | iOS: start, watch the cart, check out | In progress |
| LB-25 | Android: start, watch the cart, check out | After LB-24 |
| LB-26 | Restaurant tablet: show group orders | Next |
| LB-27 | Launch: events, end-to-end tests, flag | Last |
| LB-28 | Repeat a group order | Later |

## Open questions

- Delivery and tip: split them between the guests, or does the host pay them?
- Allergies: show each guest's allergy note to the restaurant?
- Nudges: guests have no app. How does a nudge reach them?
