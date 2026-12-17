---
name: weekly-client-review
description: Find the coach's clients who need attention this week and draft a message to each. Use when a coach asks who needs attention, who has gone quiet or skipped training, for a weekly client review, or to check in with clients, and the Diby connector is bound to a coaching workspace.
---

# Weekly client review

This skill works with the Diby connector bound to a coaching workspace. In My Training there are no clients: use `my-training-week`.

## 1. Find who needs attention

Start with the workspace-wide reads. They cost one call each.

1. `list_dormant_clients` (limit 25): active clients with no training session in the last 14 days. Use the `days` the coach names.
2. `list_training_sessions` with status `abandoned` (limit 25): keep the ones from the last 7 days. These rows give `client_id` only;
   take the name from step 1 or from `get_client`.

Flag a client for one of these reasons: no training for 14 days or more, or one or more abandoned training sessions this week. If more
than 5 clients are flagged, take the 5 with the longest gap first and offer the next 5 after the report.

## 2. Read only the flagged clients

For each flagged client, and for no other client:

- `list_client_checkins` from 14 days ago (limit 10): wellness, weight and notes.
- `list_client_goals`: the active goals.
- `list_client_injuries`: the active injuries.

The connector allows a burst of 20 calls, then 30 a minute. Do not read clients you did not flag. If a call answers `rate_limited`, wait
a minute and continue.

## 3. Report

One line per client: name, why flagged, last training, the latest check-in note or wellness score, the active goal, any active injury.
Keep it short. Use only data from the workspace. Give no medical advice.

## 4. Draft one message per client

- Write as the coach: short, warm, specific. Name one fact from their data: the goal, the last workout, a check-in note.
- Write in the language the coach writes to you, unless the coach names another.
- Never mention another client. Never guess at a reason the data does not give.
- If an injury is active, ask how it feels. Do not tell the client how to treat it.

Show every draft in full, with the client's name above it.

## 5. Send, only after the coach says yes

Ask before every send, even when the assistant does not ask for you. A yes covers only the drafts the coach saw, as they saw them. If the
coach changes a draft, show it again before you send it.

- `send_message` with `client_id` and `body`: one call per client.
- After each send, name who got the message. If a send fails, say so and go on with the next one.
