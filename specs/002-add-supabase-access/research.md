# research.md

## Decision: Represent Supabase account-to-project mapping as a verification-first JSON manifest

Rationale:

- Access to Supabase API via keys is sensitive. Creating a manifest that lists accounts and discovered projects (with keys redacted) allows the team to verify ownership without exposing secrets.

- The repository already contains a `NEXT_PUBLIC_SUPABASE_URL` and anon/service role keys in `.env.local`. We should treat these as indicators of a discovered project but not as authoritative ownership.

Alternatives considered:

- Automatically attempt to call Supabase APIs to list projects per email: rejected (requires credentials and could leak or use credentials incorrectly).

- Store secrets in the repo: rejected for security reasons.

Next steps (Phase 1 inputs):

- Create `data-model.md` mapping structure and validation rules.

- Ask account owners to confirm ownership and provide safe metadata (project-id, display name, activity status).

- Add `.env.sample` and README updates to the implementation plan.
