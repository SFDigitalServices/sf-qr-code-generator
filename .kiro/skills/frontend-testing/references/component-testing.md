# Component testing

Use the repository's existing tools; do not replace a working toolchain during unrelated
feature work.

For a bundled app, run this sequence in order, not a subset:

1. locked installation;
2. lint and format, including accessibility linting (`eslint-plugin-jsx-a11y` for React);
3. type check;
4. component tests;
5. the production build; and
6. an accessibility audit with axe-core or Lighthouse CI against the served build.

An early failure usually explains a later one -- fix in order rather than chasing the downstream
symptom.

For a static site without a bundler, check HTML validity, internal links and assets, and
structured data if present. Do not add a bundler solely to test.

Query by role, label, or visible text and assert on what the user observes, not on internal
state, class names, or test ids.
