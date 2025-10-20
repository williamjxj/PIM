# Supabase Account Verification

Dear Project Owner,

We need to verify your Supabase account ownership for the project referenced in our repository.

## Project Details

- Project ID: [INSERT_PROJECT_ID]
- Project URL: [INSERT_PROJECT_URL]
- Display Name: [INSERT_DISPLAY_NAME]

## Verification Process

1. Please confirm:
   - You are the owner/admin of this Supabase project
   - The project is active and intended for use with our application
   - You approve its use for [development/staging/production] purposes

2. Access Information Needed:
   - Project URL (example: `https://your-project.supabase.co`)
   - Public/Anonymous Key
   - Storage Bucket Name (if using Storage/R2 features)
   - Service Role Key (if needed for server-side operations)

## Security Notes

- The service role key grants full database access. Only provide if needed for server-side operations.
- Keys should be treated as sensitive and never committed to the repository.
- Use `.env.local` for local development and secure CI/CD variables for deployment.

## Response

Please reply with:

1. Ownership confirmation
2. Project status (active/inactive)
3. Approved environments (development/staging/production)
4. Any usage restrictions or requirements

## Next Steps

Once verified:
1. We'll update our project documentation
2. Add your account to our verified owners list
3. Configure CI/CD with provided credentials
4. Set up monitoring/alerts for the integration

Thank you for your help in maintaining secure access to Supabase resources.

Best regards,
[Your Name/Team]