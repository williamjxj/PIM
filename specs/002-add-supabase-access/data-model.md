# data-model.md

## Entity: SupabaseAccount

- `email` (string, pk)
- `projects` (array of Project references)

## Entity: Project

- `projectId` (string, pk)
- `displayName` (string)
- `url` (string)
- `activityStatus` (enum: active|inactive|unknown)
- `keysPresent` (object): { anon_key: boolean, service_role_key: boolean }
- `notes` (string)

## Validation rules

- `projectId` must match the pattern used in discovered `NEXT_PUBLIC_SUPABASE_URL` (e.g., hostname prefix).
- `email` must be an account owner email (verification required).

## Relationships

- SupabaseAccount.projects -> Project[*]

## Usage

- This model drives the `supabase-accounts.json` manifest used for verification and future automation.
