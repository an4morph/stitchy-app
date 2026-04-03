# Style Guide

## Git

- Commit messages: lowercase, start with a verb, short and concise, English only
  - `add dark theme toggle to header`
  - `fix login form validation error display`
  - `update button variant styles`
- Do not mention AI tools in commit messages
- Commit only when explicitly asked — never commit autonomously

## Code

### Naming
- Variables and functions: `camelCase`
- Files and folders: `kebab-case`
- Types and interfaces: `PascalCase`
- Constants: `UPPER_SNAKE_CASE` for module-level config, `camelCase` for local consts

### Functions
- Prefer arrow functions always: `const fn = () => {}`
- Use `function` keyword only when required (e.g. generator functions, named recursion)

### Exports
- Named exports only — no default exports
- Exception: config files (`vite.config.ts`, `vitest.config.ts`) and Storybook files that require it

## Tailwind

- Prefer Tailwind scale utilities over arbitrary values:
  - `m-1` instead of `m-[4px]`, `m-2` instead of `m-[8px]`, etc.
  - Use arbitrary values only when the exact pixel value has no Tailwind equivalent
- Use `dark:` prefix for dark mode variants
- Keep class strings readable — break long strings across lines if needed
