---
name: program-builder
description: Build a multi-week training program in the coach's Diby library from a goal, level, length, days a week and equipment, and assign it to a client. Use when a coach asks to build, write or plan a training program or training block, for a client or for the library, and the Diby connector is bound to a coaching workspace.
---

# Program builder

This skill works with the Diby connector bound to a coaching workspace. In My Training, use `my-training-program`.

## 1. Get the brief

You need: the goal, the level, the number of weeks (1 to 8), the days a week, the time a session takes, and the equipment. The client
is optional: a program can go to the library only. Ask for every missing item in one question. Do not guess the equipment.

## 2. Read first, change nothing

If there is a client:

1. `search_clients` to find them. If more than one client matches, ask which one.
2. `list_client_goals` and `list_client_injuries`. Build for the active goals. Keep clear of the active injuries.
3. `get_client_prs` for the main lifts, to set the loads.

Then the library:

4. `list_programs`: if a program already fits the brief, offer it before you build a new one.
5. `search_exercises` with `body_parts` and `equipment`: prefer exercise names from the library. A name that matches is linked to it.

## 3. Design it

The tool has limits:

- Up to 8 weeks, up to 8 new workouts, and up to 28 training days in the whole program. Weeks × days a week must be 28 or less:
  8 weeks × 4 days does not fit, 7 weeks × 4 days does. If the brief does not fit, offer a shorter program.
- A workout has 1 to 6 blocks, 1 to 12 exercises in a block, and 1 to 10 sets an exercise. Reps are text: `8-10`, `30 s`, `400 m`.
- Write the load as text: `RPE 7`, `70% 1RM`, `20 kg`.
- Progress across the weeks with the load and notes text, or with a second set of workouts for later weeks (A1 and B1 in weeks 1 to 4,
  A2 and B2 in weeks 5 to 8).
- In the tool input, weeks count from 0. When the coach names the days, set `use_specific_weekdays`: then day 0 is Monday.

## 4. Show the whole program

Before any change, show: the name, the weeks and days, one line per workout with its exercises (sets × reps, load), and the
progression. If an injury is active, say which exercises you left out because of it. Give no medical advice.

## 5. Save, one yes per change

Ask before every change, even when the assistant does not ask for you. A yes covers only the change you asked about. If the coach
changes the program, show it again before you save it.

1. `create_program`: saves it to the library as a draft. Name what was saved.
2. Only if there is a client, ask again: `assign_program` with `client_id`, `program_id` and `start_date` (the coach's date, or today).
3. If it answers `already_assigned`, tell the coach that a restart plans every workout again from the new start date: it
   replaces the client's training sessions that have not started, and keeps the started and completed ones as history. Use
   `restart: true` only after the coach says yes to that.

After each save, name what changed.
