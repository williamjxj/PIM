'use client';

import { useState, useCallback, useMemo } from 'react';
import { translateText as translateTextAction } from '../actions';

/**
 * Translator page component for English ↔ Chinese translation
 */
export default function TranslatorPage() {
  const [sourceText, setSourceText] = useState("Hello! I need a fast and accurate translation for my meeting.");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [direction, setDirection] = useState("en_to_zh");
  const [error, setError] = useState<string | null>(null);

  const { sourceLangName, targetLangName } = useMemo(() => {
    const isEnToZh = direction === "en_to_zh";
    return {
      sourceLangName: isEnToZh ? "English" : "Simplified Chinese",
      targetLangName: isEnToZh ? "Simplified Chinese" : "English",
    };
  }, [direction]);

  const translateText = useCallback(async () => {
    if (!sourceText.trim()) {
      setError("Please enter text to translate.");
      return;
    }

    setLoading(true);
    setError(null);
    setTranslatedText("");

    try {
      const result = await translateTextAction(sourceText, direction);

      if (result.success && result.data) {
        setTranslatedText(result.data);
      } else {
        setError(result.error || "Translation failed");
      }
    } catch (e) {
      setError(`A network or API error occurred. Please check your text and try again.`);
    } finally {
      setLoading(false);
    }
  }, [sourceText, direction]);

  const switchDirection = () => {
    setDirection((prev) => (prev === "en_to_zh" ? "zh_to_en" : "en_to_zh"));
    setSourceText(translatedText || sourceText);
    setTranslatedText("");
    setError(null);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-teal-700 mb-2">🗣️ Bilingual Translator</h1>
          <p className="text-gray-600">Instant English ↔ Chinese translation powered by Gemini.</p>
        </div>

        {error && (
          <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">
            <strong>Error:</strong> {error}
          </div>
        )}

        <div className="flex justify-between items-center bg-teal-50 p-4 rounded-xl border border-teal-200">
          <span className="text-xl font-semibold text-teal-800">{sourceLangName}</span>
          <svg
            onClick={switchDirection}
            className="w-8 h-8 text-teal-500 cursor-pointer hover:text-teal-700 transition duration-300 transform hover:scale-110"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
          <span className="text-xl font-semibold text-teal-800">{targetLangName}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            rows={6}
            placeholder={`Enter text in ${sourceLangName}...`}
            className="w-full p-4 border border-teal-300 rounded-xl shadow-inner focus:ring-2 focus:ring-teal-200 resize-none"
          />
          <div className="w-full p-4 border border-gray-300 bg-gray-50 rounded-xl shadow-inner overflow-y-auto min-h-[148px]">
            {translatedText ? (
              <p className="text-gray-800 whitespace-pre-wrap">{translatedText}</p>
            ) : (
              <p className="text-gray-400 italic">
                {loading ? "Translating..." : "The translation result will appear here."}
              </p>
            )}
          </div>
        </div>

        <button
          onClick={translateText}
          disabled={loading}
          className={`w-full px-6 py-3 font-bold rounded-xl shadow-md transition duration-150 ${
            loading
              ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              : "bg-teal-600 text-white hover:bg-teal-700 focus:ring-4 focus:ring-teal-300"
          }`}
        >
          {loading ? "Translating..." : "Translate Now"}
        </button>
      </div>
    </div>
  );
}
