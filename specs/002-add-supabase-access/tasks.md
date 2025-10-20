# Tasks: Add Supabase Access Info to Environment

This task list implements the feature specified in spec.md to provide secure Supabase credentials management and setup guidance.

## Phase 1: Setup

- [x] T001 Create `.env.sample` file in project root with Supabase placeholder variables
- [x] T002 [P] Update `.gitignore` to ensure `.env.local` is excluded
- [x] T003 [P] Update `R2_SETUP.md` to include Supabase environment configuration section

## Phase 2: Foundation

- [x] T004 Add Supabase configuration validation in `lib/supabase.ts`
- [x] T005 Create account verification email template in `specs/002-add-supabase-access/templates/verify-supabase.md`

## Phase 3: User Story 1 - Secure Local Development (P1)

- [x] T006 [US1] Add required Supabase environment variables to `.env.sample`
- [x] T007 [US1] Document environment setup steps in README "Local Development" section
- [x] T008 [US1] Implement configuration validation in `lib/supabase.ts`
- [x] T009 [US1] Add helpful error messages for missing/invalid config in `lib/supabase.ts`

### Test Criteria for Story 1

1. Valid `.env.local` allows Supabase operations
2. Missing/invalid config produces clear error messages

## Phase 4: User Story 2 - Prevent Secret Check-ins (P2)

- [x] T010 [P] [US2] Update `.gitignore` with comprehensive env file patterns
- [x] T011 [US2] Add "Environment Setup" section to README with security guidance
- [x] T012 [US2] Document recommended Git safety practices in README

### Test Criteria for Story 2

1. `.env.local` properly ignored by Git
2. Documentation clearly explains secrets handling

## Phase 5: User Story 3 - CI/CD Support (P3)

- [x] T013 [P] [US3] Add CI environment configuration section to README
- [x] T014 [US3] Create example CI config snippets in `specs/002-add-supabase-access/examples/`
- [x] T015 [US3] Document deployment environment variables in README

### Test Criteria for Story 3

1. CI environment can be configured with documented variables
2. Tests pass in CI with proper configuration

## Phase 6: Polish

- [x] T016 [P] Add shell-specific examples to environment setup docs
- [x] T017 Add error handling examples to development guide

## Dependencies

Story Dependencies

1. US1 (Local Development) - No dependencies
2. US2 (Secret Prevention) - Requires US1
3. US3 (CI/CD Support) - Requires US1

## Parallel Execution Opportunities

US1 Tasks

- T006 and T007 can run in parallel
- T008 and T009 must run sequentially after T006

US2 Tasks

- T010, T011, and T012 can all run in parallel after US1

US3 Tasks

- T013, T014, and T015 can all run in parallel after US1

## Implementation Strategy

### MVP Scope

1. Basic `.env.sample`
2. Initial validation
3. Error messages
4. Setup documentation

### Incremental Delivery

1. Complete US1 for basic development workflow
2. Add US2 for security improvements
3. Implement US3 for CI/CD support
4. Polish with shell examples and error handling

### Testing Notes

- Each user story has independent test criteria
- Configuration validation ensures proper environment setup
- CI pipeline verifies deployment configurations
