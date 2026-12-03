---
name: maintainable-code
description: >
  Produces simple, maintainable, well-tested Python, TypeScript, and React changes. Use when
  writing, editing, debugging, refactoring, or reviewing code in those languages.
---

# Maintainable code

Apply these practices as practical defaults. Existing repository conventions, framework
requirements, API contracts, and the needs of the task take precedence. Make exceptions
when they improve clarity or correctness; keep them intentional.

## Before changing code

- Inspect the relevant implementation, tests, callers, and nearby repository patterns.
- State the current behavior and the smallest change needed to meet the requirement.
- Search for an existing utility, abstraction, or dependency before creating another one.
- Avoid unrelated cleanup, formatting churn, and speculative improvements.

## While implementing

- Prefer the simplest structure that makes the behavior clear and testable.
- Use specific names that reduce the need for comments. Avoid vague names such as `data`,
  `result`, `handler`, or `process` when a more precise name is available.
- Keep functions and components focused on one understandable responsibility.
- Add an abstraction when it removes meaningful duplication, expresses a real domain
  concept, improves testability, or is required by an existing interface—not merely because
  it might be useful later.
- Keep APIs narrow. Do not add options, hooks, feature flags, or configuration without a
  current consumer.
- Prefer named module-level or class-level helpers over inner functions when that improves
  readability, reuse, or testability. Use an inner function when closure over local state
  or a required callback genuinely makes the code clearer.
- Keep side effects visible. Avoid surprising mutation, hidden I/O, implicit global state,
  and functions that appear pure while changing external state.
- Handle failures at the appropriate boundary. Do not swallow exceptions, catch broadly
  without a clear recovery strategy, or add fallback behavior that hides defects.
- Validate external or untrusted inputs, but do not clutter trusted internal code with
  defensive checks that cannot meaningfully fail.

## Documentation and comments

- Document public contracts and non-obvious behavior; do not add documentation that merely
  restates an obvious name or implementation.
- For Python, use Google-style docstrings when a docstring is needed. Prefer documenting
  purpose, arguments, return values, raised exceptions, and important side effects.
- Comments should explain why, constraints, workarounds, or non-obvious tradeoffs—not what
  each line does. Do not comment every line or every small change.
- If the code needs extensive comments to be understandable, first consider clearer names,
  simpler control flow, or a focused helper.

## Python backend defaults

- Use type hints for public interfaces and non-obvious data structures.
- Prefer explicit data structures such as dataclasses or typed models when they clarify a
  domain concept; do not create wrappers solely for ceremony.
- Keep business logic separable from transport, framework, and persistence concerns when
  the code's current complexity warrants that boundary.
- Avoid mutable default arguments, hidden global state, and implicit side effects.

## TypeScript and React defaults

- Avoid `any` when a precise type, `unknown`, a discriminated union, or a generic is viable.
- Keep components focused on one meaningful UI responsibility and keep state owned by the
  narrowest suitable component or data layer.
- Prefer derived values over duplicated state.
- Use `useEffect` for synchronization with external systems, not ordinary computation or
  deriving values that can be calculated during rendering.
- Create a custom hook when it represents reusable behavior or meaningfully improves
  readability or testing—not merely to wrap a few lines.
- Avoid unnecessary memoization, callback wrappers, context, and state libraries without
  evidence that they solve a current performance, ownership, or reuse problem.
- Account for loading, empty, error, and success states when rendering asynchronous data.

## Verification and final review

- Add or update tests for changed behavior and important edge cases. Prefer behavior tests
  over tests coupled to private implementation details.
- Run the narrowest relevant tests, type checks, linters, or manual checks available.
- Review the final diff as a maintainer: remove unused imports, dead code, placeholder TODOs,
  redundant comments, duplicated logic, and unrelated changes.
- Do not claim checks were run when they were not. Briefly report what changed, what was
  intentionally left alone, and what verification was performed or remains uncertain.
