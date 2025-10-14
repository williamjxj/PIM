# Feature Specification: Add Supabase access info to environment

**Feature Branch**: `002-add-supabase-access`  
**Created**: 2025-10-14  
**Status**: Draft  
**Input**: User description: "add supabase access info (see attachments above for file contents.)"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Provide secure Supabase credentials for local development (Priority: P1)

Developers need a clear, secure way to configure Supabase access for local development so they can run and test features that integrate with Supabase services.

**Why this priority**: Without environment configuration, local development and CI tests that rely on Supabase will fail. This blocks work on features that require database or R2 storage access.

**Independent Test**: On a developer machine with the repository checked out, set the provided environment variables and run the app in dev mode. Verify that code paths that call Supabase succeed (or return authenticated/expected responses) without throwing configuration errors.

**Acceptance Scenarios**:

1. **Given** a developer has the repository and the new `.env.sample` entries, **When** they populate `.env.local` with valid Supabase values, **Then** the application starts and can call Supabase endpoints without configuration errors.
2. **Given** `.env.local` is missing or incomplete, **When** the app starts, **Then** a clear error or warning logs appear indicating missing Supabase configuration (so the developer knows what to set).

---

### User Story 2 - Prevent accidental secret check-ins (Priority: P2)

Make it straightforward to avoid committing secrets to the repository by providing a sample env file, documentation, and a .gitignore note.

**Why this priority**: Secret leakage is a high-risk security issue. Making safe defaults and guidance reduces accidental exposure.

**Independent Test**: Confirm that the repository contains a `.env.sample` (or README section) and `.env.local` is listed in `.gitignore`. A reviewer can follow docs to create `.env.local` without seeing actual secrets in the repo.

**Acceptance Scenarios**:

1. **Given** a fresh clone of the repo, **When** the developer looks for environment setup, **Then** they find a `.env.sample` and instructions in the README explaining which Supabase variables to set.
2. **Given** a developer accidentally runs `git status`, **When** `.env.local` exists, **Then** it does not appear as an untracked file due to `.gitignore` (or at minimum there is a clear note to add it to `.gitignore`).

---

### User Story 3 - Support CI or deployment environments (Priority: P3)

Provide clear naming and description for each Supabase-related environment variable so CI/CD and hosting platforms can be configured consistently.

**Why this priority**: Automating deployments or running tests in CI requires known env var keys. Clear naming avoids mistakes and mismatches between environments.

**Independent Test**: Verify that a CI pipeline configured with the documented env var names can run tests that exercise Supabase-dependent code paths.

**Acceptance Scenarios**:

1. **Given** a CI environment, **When** the documented env vars are set in the CI settings, **Then** automated tests that access Supabase resources pass.

---

### Edge Cases

- Developers using different OS shells (zsh, bash, fish) should be able to follow the same `.env` instructions.
- Partial or malformed values (e.g., truncated keys) should produce helpful error messages rather than cryptic failures.
- If Supabase services are unavailable, the app should fail gracefully and log helpful diagnostics without exposing secrets.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Provide a `.env.sample` file (or documented section in README) listing all required Supabase environment variables and example placeholder values.
- **FR-002**: The application MUST read Supabase configuration exclusively from environment variables at runtime (no hard-coded secrets in source).
- **FR-003**: The repository MUST clearly exclude local secret files (e.g., `.env.local`) from commits (document in README and ensure `.gitignore` lists the filename).
- **FR-004**: When environment variables are missing or invalid, the application MUST log a clear, actionable warning indicating which variable(s) need to be set.
- **FR-005**: Provide brief setup instructions in the README describing where to obtain Supabase credentials (project URL, anon/public key, service role key if applicable) and how to populate `.env.local` for local dev.
- **FR-006**: Define consistent variable names for use in local, CI, and hosting environments (documented), e.g., SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_R2_BUCKET (names are examples; see Assumptions).

  - Note: `SUPABASE_SERVICE_ROLE_KEY` should be documented as OPTIONAL and explicitly marked for server-side or CI usage only. The spec must include a security note advising never to expose or commit this key and to avoid using it in client-side code.

### Key Entities *(include if feature involves data)*

- **SupabaseConfig**: A conceptual entity representing the set of environment values required to connect to Supabase services. Key attributes:
  - `projectUrl` (string): public API URL for Supabase project
  - `anonKey` (string): public anon key used by client SDKs
  - `serviceRoleKey` (string, optional): server-side key for privileged operations
  - `r2Bucket` (string, optional): default R2 bucket or storage identifier used by the app

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of developers who follow the README and populate `.env.local` can start the dev server and reach Supabase endpoints without additional configuration.
- **SC-002**: 0 secrets present in the repository on the main branch (manual check or secret-scanning tool) at the time of merge.
- **SC-003**: Missing or invalid Supabase config produces a clear message in logs within the first 10 seconds of app startup.
- **SC-004**: CI pipelines using documented env var names can run Supabase-dependent tests without modification.

## Assumptions

- The project already uses environment variables for configuration (common to Next.js apps). If not, the team agrees to read Supabase values from process.env (or the platform's equivalent).
- Names suggested for environment variables (e.g., `SUPABASE_URL`, `SUPABASE_ANON_KEY`) are acceptable; update if you have a different naming convention.
- Secret distribution (how developers obtain live keys) is out of scope — assume the team will share credentials via secure channels (Vault, encrypted messaging, or private docs).

## Clarifications

### Session 2025-10-14

- Q: Should the spec require inclusion of a Supabase service-role key by default? → A: Option B (Mark `SUPABASE_SERVICE_ROLE_KEY` optional; document as server/CI only and include a prominent security note).  

- Q: Which canonical env var naming convention should we use? → A: Option A (Use standard `SUPABASE_*` names such as `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_R2_BUCKET`).

- Q: Which Supabase services should be supported by default in samples/docs? → A: Option A (Include DB/Auth anon key, optional service-role key server/CI-only, and R2 bucket).



## Deliverables

- Add or update `.env.sample` in the repository root listing the required Supabase variables and placeholder values.
- Add a short section to `README.md` (or `R2_SETUP.md` if preferred) with setup steps to populate `.env.local` and mention `.gitignore` expectations.
- Ensure the code reads variables from the environment and logs clear warnings when missing.

- Update `R2_SETUP.md` with a concise R2 configuration snippet and reference to the `SUPABASE_R2_BUCKET` variable so developers can complete object storage setup.


Suggested `.env.sample` entries (placeholders only):

```bash
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_ANON_KEY="public-anon-key-placeholder"
# Optional - server/CI only
SUPABASE_SERVICE_ROLE_KEY="service-role-key-placeholder"
# Optional - R2 / object storage bucket name
SUPABASE_R2_BUCKET="my-r2-bucket"
```

Include a README snippet showing how to copy `.env.sample` to `.env.local` and populate real values. Emphasize the security guidance for `SUPABASE_SERVICE_ROLE_KEY`.

## Security & Privacy Considerations

- Never commit real keys to the repo. Use `.env.sample` with placeholder values only.
- Recommend rotating keys periodically and limiting the use of service-role keys to server-side code only.

---

**Specification Status**: Draft — ready for checklist validation.
