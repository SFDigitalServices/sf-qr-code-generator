# Interaction patterns

Apply only the sections relevant to the feature.

## Tables, status, and asynchronous work

- Use tables only for tabular relationships and provide real headers.
- Put a descriptive link in the identifying cell instead of making the whole row clickable.
- Distinguish no records from no filter matches.
- Give dense tables a deliberate narrow-screen strategy.
- Translate backend states into stable user-facing labels.
- Explain whether users may leave during long-running work.
- Preserve successful items when an operation partially fails.

## Dialogs and destructive actions

Name the object and consequence. A modal needs an accessible name, initial focus, contained tab
order, safe Escape behavior, and focus restoration. Prefer inline content when modality is not
necessary.
