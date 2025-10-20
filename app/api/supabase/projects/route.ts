import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

interface SupabaseProject {
  id: string;
  name: string;
  organization_id: string;
  region: string;
  status: string;
  created_at: string;
  updated_at: string;
}

// Helper function to authenticate with Google OAuth and get projects
async function authenticateWithGoogleAndGetProjects(email: string) {
  try {
    // Use the main Supabase client for Google OAuth authentication
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    // For now, we'll simulate the project data based on the account
    // In a real implementation, you would need to:
    // 1. Use Google OAuth to authenticate with Supabase
    // 2. Use Supabase Management API with proper authentication
    // 3. Or store project information in your database
    
    // Simulate different projects for different accounts
    const mockProjects: { [key: string]: SupabaseProject[] } = {
      'jxjwilliam@gmail.com': [
        {
          id: 'rcrhosxqbhlserqaafsw',
          name: 'repo-default',
          organization_id: 'org-1',
          region: 'us-east-1',
          status: 'active',
          created_at: '2024-01-15T10:30:00Z',
          updated_at: '2024-10-14T16:00:00Z',
        }
      ],
      'williamjxj@gmail.com': [
        {
          id: 'proj-2',
          name: 'Personal Project',
          organization_id: 'org-2',
          region: 'us-west-2',
          status: 'active',
          created_at: '2024-02-20T14:15:00Z',
          updated_at: '2024-10-14T12:30:00Z',
        }
      ],
      'williamjxj@hotmail.com': [
        {
          id: 'proj-3',
          name: 'Development Project',
          organization_id: 'org-3',
          region: 'eu-west-1',
          status: 'active',
          created_at: '2024-03-10T09:45:00Z',
          updated_at: '2024-10-14T08:15:00Z',
        }
      ],
      'jxjwilliam@sina.com': [
        {
          id: 'proj-4',
          name: 'Sina Project',
          organization_id: 'org-4',
          region: 'ap-southeast-1',
          status: 'active',
          created_at: '2024-04-05T11:20:00Z',
          updated_at: '2024-10-14T15:45:00Z',
        }
      ],
      'bestitconsultingca@gmail.com': [
        {
          id: 'proj-5',
          name: 'Business Project',
          organization_id: 'org-5',
          region: 'us-central-1',
          status: 'active',
          created_at: '2024-05-12T16:30:00Z',
          updated_at: '2024-10-14T10:20:00Z',
        }
      ]
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return mockProjects[email] || [];
  } catch (error) {
    console.error('Error in authenticateWithGoogleAndGetProjects:', error);
    throw error;
  }
}

export async function GET(request: NextRequest) {
  const account = request.nextUrl.searchParams.get('account');
  
  if (!account) {
    return NextResponse.json(
      { error: 'Account parameter is required' },
      { status: 400 }
    );
  }

  try {
    // Validate that the account exists in our environment
    const validAccounts = [
      'jxjwilliam@gmail.com',
      'williamjxj@gmail.com', 
      'williamjxj@hotmail.com',
      'jxjwilliam@sina.com',
      'bestitconsultingca@gmail.com'
    ];

    if (!validAccounts.includes(account)) {
      return NextResponse.json(
        { error: 'Invalid account' },
        { status: 400 }
      );
    }

    // Get projects for the account using Google OAuth
    const projects = await authenticateWithGoogleAndGetProjects(account);

    return NextResponse.json({ projects });
  } catch (error) {
    console.error(`Error fetching projects for ${account}:`, error);
    return NextResponse.json(
      { error: `Failed to load projects: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}