'use client';

import { useState } from 'react';

/**
 * Media Feed page component
 */
export default function MediaPage() {
  const [mediaUrl, setMediaUrl] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const [message, setMessage] = useState<{ text: string; type: string } | null>(null);

  const handleEmbed = (e: React.FormEvent) => {
    e.preventDefault();
    const url = mediaUrl.trim();
    if (!url) {
      setEmbedUrl("");
      setMessage({ text: "Please paste a shareable link first.", type: "info" });
      return;
    }

    let finalUrl = "";

    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      let videoId = "";
      if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1].split(/[?&]/)[0];
      } else if (url.includes("watch?v=")) {
        videoId = url.split("watch?v=")[1].split(/[?&]/)[0];
      } else {
        setMessage({ text: "Unsupported YouTube link format.", type: "error" });
        return;
      }
      finalUrl = `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes("tiktok.com")) {
      finalUrl = url;
    } else {
      setMessage({ text: "Please use a valid YouTube or TikTok video share link.", type: "error" });
      return;
    }

    setEmbedUrl(finalUrl);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-green-700 mb-2">▶️ Media Feed Entry</h1>
          <p className="text-gray-600">
            <strong>Security Note:</strong> Direct access to private account feeds (Gmail/YouTube/TikTok) is not possible here. Please
            paste a <strong>public YouTube video link</strong> or a <strong>TikTok share link</strong> below to view the content.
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

        <form onSubmit={handleEmbed} className="flex space-x-3">
          <input
            type="url"
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
            placeholder="Paste YouTube or TikTok Share Link here..."
            className="flex-grow p-3 border border-gray-300 rounded-xl shadow-inner focus:ring-2 focus:ring-purple-200"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-green-600 text-white font-bold rounded-xl shadow-md hover:bg-green-700 transition duration-150"
          >
            Load Media
          </button>
        </form>

        <div className="w-full bg-gray-100 rounded-xl overflow-hidden shadow-xl" style={{ aspectRatio: "16/9" }}>
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title="Embedded Media Player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              Media content will appear here after you load a link.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
