# 0015 - An admin form for the settings

## 1. Description

The settings singleton can only be changed from outside the app today. An admin screen with a form
over `POST /api/settings` would let the app set every field the schema accepts, behind the guard
that route already carries.

## 1.1 Info

| Status       | Complete   |
| ------------ | ---------- |
| Last updated | 2026-12-20 |
| Created      | 2026-12-14 |
| Scope        | `api/`, `common/ux/`, `server/`, `src/` |

## 2. Feature Dev Checklist

- [x] Step 1: `POST /api/settings` upserts — 201 when created, 200 when updated, no 409 — and the API document follows
- [x] Step 2: `maxUsers` becomes a whole number, 1–10000; upsert refuses a value below the current user count
- [x] Step 3: Duration component in `common/ux` — additive unit inputs over the allowed units, yielding ms
- [x] Step 4: The Admin screen gains an extendable Settings section, open by default, holding the seven-field form
- [x] Step 5: The form fills every field from `GET /api/settings`, falling back to the defaults; save upserts, toasts, reloads and stays
- [x] Step 6: Specs for the upsert, the user-count check and the Duration component

## 2.1. Task Details

**Fields** — filled from the current settings, defaults when none exist:

| Field | Type | Input | Default |
| --- | --- | --- | --- |
| `maxUsers` | whole number, 1–10000 | NumberIncrement | 1 |
| `enableMaintenanceMode` | boolean | Checkbox | off |
| `enableUserRegistration` | boolean | Checkbox | off |
| `enabledFeatures` | string[], slug (`a-z`, `0-9`, `-`), unique, 5–20 chars | FieldArray | empty |
| `registrationTokensExpireInMs` | ms, 30 min–24 h | Duration, day/hour/minute | 30 min |
| `sessionTokensExpireInMs` | ms, 30 min–24 h | Duration, day/hour/minute | 24 h |
| `sessionHeartbeatInMs` | ms, 1 h–24 h | Duration, hour/minute | 1 h |

**Guidance** — `info` on `Form`, `Form.Fieldset`, `Form.Label`, `Checkbox`, `RadioGroup` and the five field controls shows a small `i` that hides while its line is open; the line's × brings the `i` back. Six texts live in `SettingsConstants.info`: the form, the Users, Sessions and Application groups, Maintenance mode and Enabled features.

**Both sides agree** — the FE yup schema and the server Joi schema share the same bands, the same unique and slug rules, and the same catalogue wording on every bound; the Settings schemas in `api/` describe each field with its units and bounds.

**Duration component** — one shared component; the allowed units are chosen from year, month, week, day, hour, minute, second and millisecond; values add up (e.g. 1 week 2 days); the result is ms.

**Shared fields built alongside** — `NumberInput`, `NumberOptions`, `NumberIncrement` and `FieldArray` in `common/ux/Form`, each with its spec; `required` on `Label`, `NumberInput`, `NumberIncrement`, `NumberOptions`, `Duration` and `FieldArray` draws a small star, and the form marks its four magnitudes: Max users, the two token expiries and the heartbeat.

## 3. Decisions & Rationale

- `POST /api/settings` upserts rather than adding a route, so the form keeps the admin guard the route already carries.
- Durations are entered with the shared component, not raw milliseconds: year is 365 days, month 30 days, the fixed readings of the two calendar units.
- `maxUsers` widens to 10000, and an update cannot drop below the current user count, which would orphan users.
- Feature names are keys the code matches literally (`enabledFeatures.includes('xmas2025')`), so both schemas restrict them to slugs: lower-case letters, digits and hyphens.
- No placeholder constant: both sides start `maxUsers` at the band floor, so the default cannot drift.
- A guidance `i` swaps for its line rather than sitting beside it, so the note never crowds the icon or the row it opened from.
