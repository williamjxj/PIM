'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function SupabaseInfo() {
  const [info, setInfo] = useState({
    isConnected: false,
    version: '',
    timestamp: '',
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    error: ''
  });

  useEffect(() => {
    async function checkConnection() {
      try {
        // Only test the connection and get version - no sensitive data
        const { data, error } = await supabase.from('_realtime').select('*').limit(1);
        
        if (error) throw error;

        // Get Supabase version from system schema
        const { data: version } = await supabase
          .from('_prisma_migrations')
          .select('*')
          .limit(1);

        setInfo({
          isConnected: true,
          version: version?.[0]?.version || 'Unknown',
          timestamp: new Date().toISOString(),
          url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
          error: ''
        });
      } catch (error) {
        setInfo(prev => ({
          ...prev,
          isConnected: false,
          error: error instanceof Error ? error.message : 'Failed to connect'
        }));
      }
    }

    checkConnection();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Supabase Configuration Info</h1>
      
      <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="font-semibold">Connection Status:</div>
          <div className={info.isConnected ? "text-green-600" : "text-red-600"}>
            {info.isConnected ? "Connected" : "Not Connected"}
          </div>

          <div className="font-semibold">Project URL:</div>
          <div>{new URL(info.url).host}</div>

          <div className="font-semibold">Version:</div>
          <div>{info.version}</div>

          <div className="font-semibold">Last Checked:</div>
          <div>{new Date(info.timestamp).toLocaleString()}</div>
        </div>

        {info.error && (
          <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-md">
            Error: {info.error}
          </div>
        )}

        <div className="mt-8 p-4 bg-gray-50 rounded-md">
          <h2 className="text-lg font-semibold mb-2">Environment Check</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              NEXT_PUBLIC_SUPABASE_URL: {" "}
              {process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅ Set" : "❌ Missing"}
            </li>
            <li>
              NEXT_PUBLIC_SUPABASE_ANON_KEY: {" "}
              {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅ Set" : "❌ Missing"}
            </li>
            <li>
              Storage Bucket Config: {" "}
              {process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET ? "✅ Set" : "⚠️ Optional"}
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-sm text-gray-600">
        <p className="mb-2">
          This page only displays public configuration information.
          No sensitive data or authentication tokens are shown.
        </p>
        <p>
          For detailed setup instructions, see the{" "}
          <a 
            href="/docs/supabase-setup" 
            className="text-blue-600 hover:underline"
          >
            Supabase Setup Guide
          </a>.
        </p>
      </div>
    </div>
  );
}