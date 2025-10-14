'use client';

import { useState, useEffect } from 'react';

/**
 * Address Map page component
 */
export default function MapPage() {
  const [address, setAddress] = useState("9727 152B street, Surrey, BC Canada v3R0G5");
  const [mapLink, setMapLink] = useState("");
  const [iframeCode, setIframeCode] = useState("");
  const [message, setMessage] = useState<{ text: string; type: string } | null>(null);

  useEffect(() => {
    if (address) generateMap();
  }, [address]);

  const generateMap = () => {
    if (!address.trim()) {
      setMapLink("");
      setIframeCode("");
      return;
    }

    const encodedAddress = encodeURIComponent(address.trim());
    const link = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    const iframeSrc = `https://maps.google.com/maps?q=${encodedAddress}&output=embed&z=15`;
    const iframe = `<iframe src="${iframeSrc}" width="100%" height="400" style="border:0; border-radius: 12px;" allowfullscreen="" loading="lazy"></iframe>`;

    setMapLink(link);
    setIframeCode(iframe);
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setMessage({ text: `Copied ${type} to clipboard!`, type: "success" });
      })
      .catch((err) => {
        console.error("Could not copy text: ", err);
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        setMessage({ text: `Copied ${type} via fallback!`, type: "info" });
      });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-indigo-700 mb-2">📍 Address Locator</h1>
          <p className="text-gray-600">
            Enter or edit the address to generate shareable map links and view an embedded preview.
          </p>
        </div>

        {message && (
          <div className={`p-3 text-sm rounded-lg ${
            message.type === 'error' ? 'text-red-700 bg-red-100' : 
            message.type === 'success' ? 'text-green-700 bg-green-100' : 
            'text-blue-700 bg-blue-100'
          }`}>
            {message.text}
          </div>
        )}

        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={3}
          placeholder="Enter address here..."
          className="w-full p-4 border border-indigo-300 rounded-xl shadow-inner focus:ring-2 focus:ring-indigo-200 resize-none"
        />
        <button
          onClick={generateMap}
          className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-md hover:bg-indigo-700 transition duration-150"
        >
          Generate Map
        </button>

        {mapLink && (
          <div className="space-y-4">
            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200">
              <p className="text-lg font-semibold text-indigo-800 mb-1">Shareable Link</p>
              <div className="flex items-center space-x-2">
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-blue-600 hover:underline"
                >
                  {mapLink}
                </a>
                <button
                  onClick={() => copyToClipboard(mapLink, "link")}
                  className="px-3 py-1 bg-indigo-200 text-indigo-800 rounded-lg hover:bg-indigo-300 text-sm"
                >
                  Copy
                </button>
              </div>
            </div>

            <p className="text-lg font-semibold text-indigo-800">Live Preview</p>
            <div
              className="w-full h-96 rounded-xl shadow-xl overflow-hidden border-4 border-gray-300"
              dangerouslySetInnerHTML={{ __html: iframeCode }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
