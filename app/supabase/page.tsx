'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Account {
  id: string;
  email: string;
  password: string;
  status: 'active' | 'inactive';
  projects?: any[];
}

interface Project {
  id: string;
  name: string;
  organization_id: string;
  region: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export default function SupabaseDashboard() {
  const searchParams = useSearchParams();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [activeAccount, setActiveAccount] = useState<string>('');
  const [projects, setProjects] = useState<{[key: string]: Project[]}>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authenticatedAccounts, setAuthenticatedAccounts] = useState<Set<string>>(new Set());
  const [loginLoading, setLoginLoading] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Fetch accounts from .env.local
    fetch('/api/supabase/accounts')
      .then(res => res.json())
      .then(data => {
        setAccounts(data.accounts);
        if (data.accounts.length > 0) {
          // Check if there's an account parameter in the URL (from OAuth callback)
          const accountParam = searchParams.get('account');
          if (accountParam && data.accounts.some(acc => acc.email === accountParam)) {
            setActiveAccount(accountParam);
            // Mark this account as authenticated after OAuth callback
            setAuthenticatedAccounts(prev => new Set(prev).add(accountParam));
          } else {
            setActiveAccount(data.accounts[0].email);
          }
        }
      })
      .catch(err => {
        setError('Failed to load accounts');
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [searchParams]);

  const handleGoogleLogin = async (accountEmail: string) => {
    setLoginLoading(prev => new Set(prev).add(accountEmail));
    setError(null);
    
    try {
      // Initiate Google OAuth flow
      const response = await fetch('/api/supabase/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: accountEmail }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.redirectUrl) {
        // Redirect to Google OAuth
        window.location.href = data.redirectUrl;
      } else {
        setError(data.error || `Failed to initiate Google OAuth for ${accountEmail}`);
      }
    } catch (err) {
      setError(`Failed to authenticate ${accountEmail} with Google`);
      console.error(err);
    } finally {
      setLoginLoading(prev => {
        const newSet = new Set(prev);
        newSet.delete(accountEmail);
        return newSet;
      });
    }
  };

  useEffect(() => {
    if (activeAccount && authenticatedAccounts.has(activeAccount)) {
      setLoading(true);
      fetch(`/api/supabase/projects?account=${encodeURIComponent(activeAccount)}`)
        .then(res => res.json())
        .then(data => {
          setProjects(prev => ({
            ...prev,
            [activeAccount]: data.projects
          }));
        })
        .catch(err => {
          setError(`Failed to load projects for ${activeAccount}`);
          console.error(err);
        })
        .finally(() => setLoading(false));
    }
  }, [activeAccount, authenticatedAccounts]);

  if (loading && !accounts.length) {
    return <div className="p-8">Loading accounts...</div>;
  }

  if (error && !accounts.length) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Supabase Accounts Dashboard</h1>
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <div className="mt-2 text-sm text-red-700">{error}</div>
            </div>
          </div>
        </div>
      )}
      
      <Tabs defaultValue={accounts[0]?.email} onValueChange={setActiveAccount}>
        <TabsList className="mb-8">
          {accounts.map(account => (
            <TabsTrigger key={account.email} value={account.email}>
              {account.email}
            </TabsTrigger>
          ))}
        </TabsList>

        {accounts.map(account => (
          <TabsContent key={account.email} value={account.email}>
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{account.email}</CardTitle>
                    <Badge variant={account.status === 'active' ? 'default' : 'secondary'}>
                      {account.status}
                    </Badge>
                  </div>
                  <CardDescription>Account ID: {account.id}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="font-medium">Email:</dt>
                        <dd className="text-muted-foreground">{account.email}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Status:</dt>
                        <dd className="text-muted-foreground">{account.status}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Account ID:</dt>
                        <dd className="text-muted-foreground">{account.id}</dd>
                      </div>
                      <div>
                        <dt className="font-medium">Password:</dt>
                        <dd className="text-muted-foreground">••••••••</dd>
                      </div>
                    </div>
                    
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium">Authentication</h3>
                        {authenticatedAccounts.has(account.email) ? (
                          <Badge variant="default" className="bg-green-100 text-green-800">
                            ✓ Authenticated
                          </Badge>
                        ) : (
                          <button
                            onClick={() => handleGoogleLogin(account.email)}
                            disabled={loginLoading.has(account.email)}
                            className="px-4 py-2 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                          >
                            {loginLoading.has(account.email) ? (
                              'Authenticating with Google...'
                            ) : (
                              <>
                                <svg className="w-4 h-4" viewBox="0 0 24 24">
                                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                </svg>
                                Login with Google
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                    
                    {authenticatedAccounts.has(account.email) && (
                      <div className="border-t pt-4">
                        <h3 className="font-medium mb-2">Projects</h3>
                        {loading ? (
                          <div>Loading projects...</div>
                        ) : (
                          <div className="grid gap-4">
                            {projects[account.email]?.map(project => (
                              <Card key={project.id}>
                                <CardHeader>
                                  <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg">{project.name}</CardTitle>
                                    <Badge variant={project.status === 'active' ? 'default' : 'secondary'}>
                                      {project.status}
                                    </Badge>
                                  </div>
                                </CardHeader>
                                <CardContent>
                                  <dl className="grid grid-cols-2 gap-2 text-sm">
                                    <dt className="font-medium">Project ID:</dt>
                                    <dd className="font-mono text-xs">{project.id}</dd>
                                    <dt className="font-medium">Organization ID:</dt>
                                    <dd className="font-mono text-xs">{project.organization_id}</dd>
                                    <dt className="font-medium">Region:</dt>
                                    <dd>{project.region}</dd>
                                    <dt className="font-medium">Created:</dt>
                                    <dd>{new Date(project.created_at).toLocaleDateString()}</dd>
                                    <dt className="font-medium">Updated:</dt>
                                    <dd>{new Date(project.updated_at).toLocaleDateString()}</dd>
                                  </dl>
                                </CardContent>
                              </Card>
                            ))}
                            {!projects[account.email]?.length && (
                              <div className="text-muted-foreground">No projects found</div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}