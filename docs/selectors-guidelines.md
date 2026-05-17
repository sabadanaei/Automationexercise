# Selectors Guidelines

Selectors should be stable, explicit, and easy to maintain.

## Preferred Selector Order

1. `data-testid` (best choice when available)
2. Accessible roles/text where intent is clear
3. Stable attributes (`name`, specific `href`, fixed IDs)
4. CSS chains as last resort

## Rules

- Keep selectors in `selectors` files only.
- Use clear names that describe intent, not layout.
- Avoid brittle selectors based on dynamic classes or deep DOM paths.
- Reuse selector constants across page methods.

## Maintenance

- Update selector files first when UI changes.
- Do not hardcode selectors inside test specs.
- Group related selectors by page/feature for easy debugging.
