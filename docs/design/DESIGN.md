# Design system

<!-- The format: acproof card design. Once approved (acproof design approve), this file, tokens.json and the generated code are
     locked. Every feature builds on them; only a human changes them (acproof design reopen). -->

## Intent

Warm and hospitable ("Sıcak ve konuksever"): guests book hotel or lodging rooms; airy, inviting screens.

- Brand color: terracotta, around `#A8482B`, on cream-toned neutrals.
- Typeface: the system font.
- Light and dark mode, following the device's setting.
- Accessibility target: WCAG AA.

## Outputs

<!-- - **<target>:** `<folder>`. acproof design build writes the target's code there from tokens.json.
     Targets: swiftui (DesignTokens.swift), css (tokens.css). -->
- **css:** `src/design`

## Contrast

<!-- A text color token on a surface color token, and the minimum WCAG ratio, checked in light and dark mode.
     4.5 for body text, 3 for large text, icons and borders that carry meaning. -->

| Text | Surface | Min |
| --- | --- | --- |
| `color.text.primary` | `color.surface.base` | `4.5` |
| `color.text.primary` | `color.surface.raised` | `4.5` |
| `color.text.secondary` | `color.surface.base` | `4.5` |
| `color.text.secondary` | `color.surface.raised` | `4.5` |
| `color.accent.default` | `color.surface.base` | `4.5` |
| `color.accent.default` | `color.surface.raised` | `4.5` |
| `color.feedback.danger` | `color.surface.base` | `4.5` |
| `color.feedback.danger` | `color.surface.raised` | `4.5` |
| `color.feedback.success` | `color.surface.base` | `4.5` |
| `color.feedback.success` | `color.surface.raised` | `4.5` |
| `color.text.on-accent` | `color.accent.default` | `4.5` |
| `color.border.strong` | `color.surface.base` | `3` |
| `color.border.strong` | `color.surface.raised` | `3` |

## Forbidden

<!-- Raw values the code must not use: files (a glob), a regular expression, why. acproof design lint fails on each
     match, line by line; it skips the design system's own files and ## Allowed. A | in a cell is written \|;
     match a literal | with [|]. -->

| Files | Pattern | Why |
| --- | --- | --- |
| `**/*.{css,scss,sass,less}` | `:[^;{}]*#[0-9a-fA-F]{3,8}\b\|\b(?:rgba?\|hsla?\|hwb\|lab\|lch\|oklab\|oklch)\(` | a raw color: use var(--color-…) |
| `**/*.{css,scss,sass,less}` | `\bfont-(?:size\|weight\|family)\s*:(?!\s*(?:var\(\|inherit))` | a raw font: use the typography variables |
| `**/*.{css,scss,sass,less}` | `\b(?:margin\|padding\|gap\|row-gap\|column-gap\|border-radius)[a-z-]*\s*:[^;{}]*\b[0-9.]*[1-9][0-9.]*(?:px\|rem\|em)\b` | a raw spacing or radius: use var(--spacing-…) / var(--radius-…) |
| `**/*.{js,jsx,ts,tsx,vue,svelte,html}` | `['"\x60]#[0-9a-fA-F]{3,8}['"\x60]\|\b(?:rgba?\|hsla?)\(\s*\d` | a raw color: use the CSS variables |
| `**/*.{js,jsx,ts,tsx,vue,svelte,html}` | `\b[a-z][a-z-]*-\[(?:#\|\d)` | a Tailwind arbitrary value: use a token |

## Allowed

<!-- Files the Forbidden list skips (third-party code, a generated client), each with a reason. No rows for none. -->

| Files | Why |
| --- | --- |
