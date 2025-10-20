# GitHub Actions CI Example

name: CI

on:
  push:
    branches: [ main, staging ]
  pull_request:
    branches: [ main, staging ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    env:
      NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
      NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.SUPABASE_ANON_KEY }}
      SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}
      
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
        
    - name: Run tests
      run: npm test
      
    - name: Build
      run: npm run build

# Vercel Deployment Settings (vercel.json)
#
# {
#   "env": {
#     "NEXT_PUBLIC_SUPABASE_URL": "@supabase_url",
#     "NEXT_PUBLIC_SUPABASE_ANON_KEY": "@supabase_anon_key",
#     "SUPABASE_SERVICE_ROLE_KEY": "@supabase_service_role_key"
#   }
# }

# GitLab CI Example (.gitlab-ci.yml)
#
# variables:
#   NEXT_PUBLIC_SUPABASE_URL: $SUPABASE_URL
#   NEXT_PUBLIC_SUPABASE_ANON_KEY: $SUPABASE_ANON_KEY
#   SUPABASE_SERVICE_ROLE_KEY: $SUPABASE_SERVICE_ROLE_KEY