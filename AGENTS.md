# 1. Engineering principles

## 1.1 Reuse

| Type               | Location                 |
| ------------------ | ------------------------ |
| Generic types      | `common/utils/Generics/` |
| Generic functions  | `common/utils/`          |
| Generic components | `common/ux/`             |
| Domain types       | `common/types/`          |

- Never write one-off generic code. Extract the generic bit immediately.
- Before implementing, lookup existing shared code for a matching component, function, constant, utility or type.
- Consult `Generics` and `Predicate` for typing and manual checks.
- When a suitable existing implementation exists, show it before proposing a new one.

## 1.2 Dependencies

- `common/types` must not depend on `common/utils` at runtime.
- Prefer value subpaths over the common barrel.

## 1.3 Code style

- Prefer declarative, pure functional style; never mutate arguments or shared state.
- Prose is British English, code is American English: comment `Colour`, name the property `color`.
- Transformers go through `Transformer.Create`, grouped by output: `Resource`, `Form`, `View`, `Request`.

## 1.4 Structure

- Keep file conventions [`docs/references/file-structure.md`](docs/references/file-structure.md).
- Use the correct types for each file and the correct namespace for each file domain.
- Group related helpers under a namespace object when they form a cohesive concern: `DateTime`.

# 2. Skills

- Determine which skills own the code domain before writing it: [`.github/skills`](.github/skills).
- Always reload skills and follow guidance.
- Fits nothing? **Ask** — never silently invent a pattern.

# 3. Comments and documentation

- Restrict comments to a minimum explaining why.
- Comment for documentation mainly on the main return using JSDoc.
- Do not use the ticket doc as a diary; keep it short.

# 4. House rules

- Read the rule that owns the code you touch before changing it — each rule under [`rules/`](rules) carries a `.md` beside it, enforced by lint (`standards/*`).
