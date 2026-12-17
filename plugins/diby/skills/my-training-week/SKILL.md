---
name: my-training-week
description: Review the user's last training week in Diby and plan the next one. Use when someone who trains on their own asks how their training went, what to do next week, or to put workouts on their calendar, and the Diby connector is bound to My Training.
---

# My training week

This skill works with the Diby connector bound to My Training, the user's own training space in Diby. My Training needs Diby Plus: if a
tool answers `plus_required`, tell the user and stop.

## 1. Read first, change nothing

1. `list_training_sessions` (limit 20): the last 7 days. Count completed, abandoned and not started.
2. `get_training_session` for up to 3 completed sessions: planned against done, set by set.
3. `list_client_goals` and `list_client_injuries`.
4. `get_client_prs` for the main exercises of those sessions.
5. `list_client_checkins` from 14 days ago: weight, wellness and notes.
6. `list_calendar_events` for the next 7 days.

## 2. Report

Keep it short: what got done against the plan, new personal records, how the check-ins move, and progress towards each active goal.
Give no medical advice. If an injury is active, say which exercises you left out because of it.

## 3. Plan the next week

Plan only when the user asks, or offer it once after the report.

- Keep clear of active injuries. Use the days, times and equipment the user names; ask when you do not know them.
- Reuse library workouts (`list_workouts`, `get_workout`) before you write a new one.
- Show the whole plan before any change: day, time, workout, and what changes against last week.

## 4. Save, one yes per change

Ask before every change, even when the assistant does not ask for you. A yes covers only the change you asked about.

- A new workout: `create_workout`. Then `assign_workout` puts it on the user's workout list, or `schedule_training_session` puts it on
  the calendar at a time.
- A multi-week plan: `create_program`, then `assign_program`.
- After each save, name what changed.
