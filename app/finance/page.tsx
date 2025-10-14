'use client';

import { useState, useCallback, useEffect } from 'react';
import { fetchFinancialData } from '../actions';

/**
 * Financial Dashboard page component
 */
export default function FinancePage() {
  const [financeData, setFinanceData] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    setFinanceData(null);

    try {
      const result = await fetchFinancialData();

      if (result.success && result.data) {
        setFinanceData(result.data);
      } else {
        setError(result.error || "Could not retrieve real-time financial data.");
      }
    } catch (e) {
      setError(`Failed to fetch data. Check your network connection.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-purple-700 mb-2">💰 Financial Dashboard</h1>
          <p className="text-gray-600">Live prices and trends for crypto and currencies, sourced using real-time search.</p>
        </div>

        <button
          onClick={fetchData}
          disabled={loading}
          className={`px-6 py-2 font-bold rounded-xl shadow-md transition duration-150 ${
            loading ? "bg-gray-400 text-gray-700 cursor-not-allowed" : "bg-purple-600 text-white hover:bg-purple-700"
          }`}
        >
          {loading ? "Fetching Latest Data..." : "Refresh Data"}
        </button>

        <div className="bg-purple-50 p-6 rounded-xl shadow-lg border border-purple-300 min-h-[300px]">
          {loading && <div className="text-center p-8 text-purple-600 font-semibold">Loading financial data...</div>}
          {error && <div className="text-center p-8 text-red-700 bg-red-100 rounded-lg">{error}</div>}

          {financeData && (
            <div className="prose max-w-none text-gray-800">
              <div dangerouslySetInnerHTML={{ __html: financeData.replace(/\n/g, "<br/>") }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
