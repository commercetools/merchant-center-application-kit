---
'@commercetools-frontend/sentry': patch
---

Add `graphql.operation.name`, `graphql.operation.type`, `graphql.target` and `mc.application.name` attributes to GraphQL `http.client` spans, so they can be grouped by operation, target and application.
