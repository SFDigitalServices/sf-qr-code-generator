# E2E testing

Write a browser end-to-end test for behavior a component test cannot establish against a live
boundary: authentication, real navigation, downloads, drag and drop, or a destructive action
reaching a real backend.

A prototype backed only by deterministic mocks does not need one just because it has an upload
field or a delete button. Add it when the live boundary is actually wired.

Cover the recoverable error and terminal failure paths, not only success. Otherwise follow
Playwright's standard practice: role-based locators, auto-waiting assertions instead of sleeps,
and tests that seed their own data.
