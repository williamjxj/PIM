'use client';

/**
 * Calendar page component
 */
export default function CalendarPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-pink-700 mb-2">📅 Calendar View</h1>
          <p className="text-gray-600">
            This section would typically integrate with Google Calendar or a dedicated scheduling tool. Here is a simple
            visual placeholder.
          </p>
        </div>

        <div className="bg-pink-50 p-6 rounded-xl shadow-lg border border-pink-300 h-96 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl font-semibold text-pink-600 mb-2">Today is</p>
            <p className="text-4xl font-extrabold text-pink-900">{today}</p>
            <div className="mt-6 space-y-2 text-gray-700">
              <p>10:00 AM - Standup Meeting</p>
              <p>1:00 PM - Project Review with team</p>
              <p>5:00 PM - Gym session</p>
            </div>
            <p className="mt-8 text-sm text-gray-500">
              *Full calendar integration requires external APIs and OAuth authentication.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
