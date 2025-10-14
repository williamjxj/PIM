'use client';

/**
 * News page component
 */
export default function NewsPage() {
  const mockLocalNews = [
    { id: 1, title: "Surrey's new public park opens this weekend", source: "Local News 12", time: "2 hours ago" },
    { id: 2, title: "BC Tech sector sees record growth in Q3", source: "Vancouver Post", time: "5 hours ago" },
    { id: 3, title: "Canucks training camp schedule announced", source: "Sports Wire", time: "1 day ago" },
    { id: 4, title: "New transit line extension proposal released", source: "City Monitor", time: "3 days ago" },
    { id: 5, title: "Local high school wins robotics competition", source: "Education Today", time: "1 week ago" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-700 mb-2">📰 Global & Local News</h1>
          <p className="text-gray-600">
            <strong>Note on Stability:</strong> The live AI News features were temporarily removed to prevent application crashes caused
            by unexpected API data formatting. This section now only displays the stable <strong>Local Headlines (Mock)</strong>.
          </p>
        </div>

        <div className="flex border-b border-gray-300 overflow-x-auto">
          <button className="px-4 py-2 font-semibold transition duration-150 text-red-700 border-b-2 border-red-700">
            Local Headlines (Mock)
          </button>
        </div>

        <div className="bg-red-50 p-4 rounded-xl shadow-lg border border-red-300 divide-y divide-red-200">
          {mockLocalNews.map((item) => (
            <div key={item.id} className="py-3">
              <p className="font-semibold text-red-800 text-lg">{item.title}</p>
              <p className="text-sm text-gray-500 mt-1 flex justify-between">
                <span>Source: {item.source}</span>
                <span className="italic">{item.time}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
