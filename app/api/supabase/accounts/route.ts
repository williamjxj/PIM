import { NextResponse } from 'next/server';

interface SupabaseAccount {
  id: string;
  email: string;
  password: string;
  status: 'active' | 'inactive';
  projects?: any[];
}

export async function GET() {
  try {
    const accounts: SupabaseAccount[] = [];
    
    // Extract accounts from .env.local
    for (let i = 1; i <= 5; i++) {
      const email = process.env[`SUPABASE_ACCOUNT_${i}`];
      const password = process.env[`SUPABASE_ACCOUNT_${i}_PWD`];
      
      if (email && password) {
        accounts.push({
          id: `account-${i}`,
          email,
          password: '***', // Don't expose password in response
          status: 'active',
          projects: []
        });
      }
    }
    
    return NextResponse.json({
      accounts
    });
  } catch (error) {
    console.error('Error reading accounts from .env.local:', error);
    return NextResponse.json(
      { error: 'Failed to load accounts' },
      { status: 500 }
    );
  }
}