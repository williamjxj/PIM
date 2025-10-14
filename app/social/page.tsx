'use client';

/**
 * Social Hub page component
 */
export default function SocialPage() {
  const mockNotifications = [
    { id: 1, text: "Sarah K. sent you a new message: 'Ready to connect on the project?'", time: "10 minutes ago" },
    { id: 2, text: "Your post received 5 new reactions and 2 comments.", time: "2 hours ago" },
    { id: 3, text: "LinkedIn recommended 3 new people for you to connect with.", time: "1 day ago" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-orange-700 mb-2">🌐 Social Hub (LinkedIn)</h1>
        </div>

        <div className="p-4 bg-yellow-100 text-orange-800 rounded-xl border-l-4 border-orange-500 font-medium">
          <strong>Important Security Note:</strong> Due to sandbox security policies, this app <strong>cannot directly connect</strong> to external
          services like LinkedIn or Gmail to retrieve private messages or live notifications. This component simulates the
          view.
        </div>

        <h3 className="text-xl font-bold text-orange-700 mt-6">Mock LinkedIn Notifications</h3>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-300 divide-y divide-gray-200">
          {mockNotifications.map((n) => (
            <div key={n.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xl">🔔</span>
                <p className="text-gray-800">{n.text}</p>
              </div>
              <span className="text-sm text-gray-500 flex-shrink-0 ml-4">{n.time}</span>
            </div>
          ))}
        </div>

        <p className="text-gray-500 text-sm italic pt-4">
          To enable true, live social integration, a secure backend server managing OAuth 2.0 tokens would be required.
        </p>
      </div>
    </div>
  );
}
