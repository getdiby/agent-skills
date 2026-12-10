# Plant sitter

Epic FERN-40 · status on 10 Dec 2026 · Fernway is a made-up app.

## Problem

Owners travel and their plants die. A friend offers to help, then forgets which plants need water, and when.

## v1

- The owner starts a sitting in the iOS or Android app: picks plants and dates, and invites a friend by phone number.
- The sitter needs no app and no account. A text message links to a private web page.
- Fernway texts the sitter on visit days. The sitter ticks the plants and adds one photo.
- The owner gets a push for each visit, and a nudge when a visit is missed.

Not in v1: paying a sitter, more than one sitter per trip, starting a sitting on the web.

## Decisions

| Topic | Decision | Why |
| --- | --- | --- |
| Sitter account | None: the link is the key | Most sitters help once. An account would stop them. |
| Channel | Text message | Everyone has it. Email gets read too late. |
| Photo | One per visit, required | It is the proof the owner wants. |
| Missed visit | Tell the owner at 20:00 | Late enough to give the sitter the day. |
| Link life | Ends 2 days after the sitting | Room for a late photo. |
| Where it starts | The apps only in v1 | The web shows visits later. |

## Tickets

| Id | Title | Status |
| --- | --- | --- |
| FERN-41 | Spec: sitter flow and limits | Done |
| FERN-42 | Backend: sittings, invites, visits | Done |
| FERN-43 | Web: sitter page | Next |
| FERN-44 | iOS: start a sitting, see visits | In progress |
| FERN-45 | Android: start a sitting, see visits | After FERN-44 |
| FERN-46 | Text messages: invite, reminders, thanks | Next |
| FERN-47 | Launch: events, end-to-end tests, flag | Last |
| FERN-48 | Sitter badges | Later |

## Open questions

- Text message cost: about 6 texts per sitting. Fine for v1, or cap it on the free plan?
- Photos: keep them in the plant history, or delete them 30 days after the sitting?
