import React, { useState, useEffect, useCallback, useMemo } from 'react';
// Firebase Imports (FIXED: Using standard package names instead of CDN URLs)
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, addDoc, updateDoc, deleteDoc, onSnapshot, collection, query, serverTimestamp } from 'firebase/firestore';

// --- Global Constants ---
const API_URL_BASE = 'https://generativelanguage.googleapis.com/v1beta/models/';
const GEMINI_MODEL = 'gemini-2.5-flash-preview-05-20';
const API_KEY = ""; // Key provided by the environment

// --- Utility: Firebase & Auth Setup ---

const useFirebase = () => {
    const [db, setDb] = useState(null);
    const [userId, setUserId] = useState(null);
    const [isAuthReady, setIsAuthReady] = useState(false);

    useEffect(() => {
        // Set up the global variables securely
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
        const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
        const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

        if (!firebaseConfig) {
            console.error("Firebase configuration is missing.");
            return;
        }

        try {
            const app = initializeApp(firebaseConfig);
            const firestoreDb = getFirestore(app);
            const auth = getAuth(app);
            setDb(firestoreDb);

            const unsubscribe = onAuthStateChanged(auth, async (user) => {
                if (user) {
                    setUserId(user.uid);
                    setIsAuthReady(true);
                } else if (initialAuthToken) {
                    // Sign in with the provided custom token
                    await signInWithCustomToken(auth, initialAuthToken);
                } else {
                    // Fallback to anonymous sign-in
                    const anonymousUser = await signInAnonymously(auth);
                    setUserId(anonymousUser.user.uid);
                    setIsAuthReady(true);
                }
            });

            return () => unsubscribe();
        } catch (e) {
            console.error("Firebase initialization failed:", e);
            setIsAuthReady(true);
        }
    }, []);

    return { db, userId, isAuthReady };
};

// --- Utility: API Fetch with Backoff ---
const fetchWithBackoff = async (url, options, maxRetries = 3) => {
    let lastError = null;
    for (let i = 0; i < maxRetries; i++) {
        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                const errorBody = await response.json();
                throw new Error(errorBody.error?.message || `HTTP error! status: ${response.status}`);
            }
            return response;
        } catch (e) {
            lastError = e;
            if (i < maxRetries - 1) {
                const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }
    throw lastError;
};

// --- Custom Message/Alert Component (replaces all alert() calls) ---
const CustomMessage = ({ message, type, onClose }) => {
    if (!message) return null;
    
    const colors = {
        success: 'bg-green-100 text-green-800 border-green-400',
        error: 'bg-red-100 text-red-800 border-red-400',
        info: 'bg-blue-100 text-blue-800 border-blue-400',
    };

    useEffect(() => {
        // Clear message automatically after 5 seconds
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [message]);

    return (
        <div className={`fixed top-4 right-4 p-4 rounded-xl shadow-lg border ${colors[type] || colors.info} z-50 transition-opacity duration-300`}>
            {message}
        </div>
    );
};

// --- Component: Hero Header (Clock, Weather, Location, Quick Search) ---

const HeroHeader = ({ setMessage }) => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [loadingSearch, setLoadingSearch] = useState(false);
    
    // State for Geolocation
    const [locationText, setLocationText] = useState("Getting Location...");
    const mockWeather = { temp: "12°C", condition: "Rainy", icon: "🌧️" }; // Simplified mock for weather

    // 1. Automatic Geolocation Lookup
    useEffect(() => {
        // Time interval for current time display
        const timeInterval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        // Geolocation Logic
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // In a real app, you would use a Reverse Geocoding API here.
                    // For now, we display simplified coordinates or a hardcoded city name.
                    const lat = position.coords.latitude.toFixed(2);
                    const lon = position.coords.longitude.toFixed(2);
                    setLocationText(`Lat: ${lat}, Lon: ${lon}`); // Display coordinates
                },
                (error) => {
                    console.warn(`Geolocation Error: ${error.code}: ${error.message}`);
                    setLocationText("Surrey, BC, Canada (Mock)"); // Fallback location
                    setMessage({ text: "Geolocation failed, using mock location.", type: 'info' });
                },
                { enableHighAccuracy: false, timeout: 5000, maximumAge: 0 }
            );
        } else {
            setLocationText("Location not supported (Mock)");
        }

        return () => clearInterval(timeInterval);
    }, []);

    const formatCurrentTime = (date) => {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    const handleSearch = useCallback(async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setLoadingSearch(true);
        setSearchResult(null);

        const apiUrl = `${API_URL_BASE}${GEMINI_MODEL}:generateContent?key=${API_KEY}`;
        const systemPrompt = "You are a concise search engine assistant. Answer the user's query in a single, short paragraph (max 3 sentences) based on grounded search results. Provide only the answer.";
        const userQuery = searchQuery;

        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
            tools: [{ "google_search": {} }],
            systemInstruction: { parts: [{ text: systemPrompt }] },
        };

        try {
            const response = await fetchWithBackoff(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                setSearchResult(text);
                setTimeout(() => setSearchResult(null), 8000); // Clear result after 8 seconds
            } else {
                setMessage({ text: "Search failed: Could not find relevant information.", type: 'error' });
            }
        } catch (e) {
            setMessage({ text: "A network or API error occurred during search.", type: 'error' });
        } finally {
            setLoadingSearch(false);
            setSearchQuery('');
        }
    }, [searchQuery, setMessage]);

    return (
        <div className="bg-gray-800 p-4 sm:p-6 text-white relative">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
                
                {/* Clock, Location, Weather (Top Left) */}
                <div className="flex items-center space-x-6">
                    <div className="text-4xl font-extrabold font-mono tracking-tighter sm:text-5xl">
                        {formatCurrentTime(currentTime)}
                    </div>
                    <div className="flex flex-col text-sm sm:text-base">
                        <span className="text-gray-400 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            {locationText}
                        </span>
                        <span className="text-gray-300 font-medium flex items-center mt-0.5">
                            {mockWeather.icon} {mockWeather.temp}, {mockWeather.condition}
                        </span>
                    </div>
                </div>

                {/* Quick Search Bar (Top Right) */}
                <form onSubmit={handleSearch} className="relative w-full md:w-80">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Quick Search (e.g., 'What is the date?')"
                        className="w-full p-2.5 pr-10 text-sm rounded-xl bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                        disabled={loadingSearch}
                    />
                    <button type="submit" className="absolute right-0 top-0 mt-2.5 mr-3 text-gray-400 hover:text-white" disabled={loadingSearch}>
                        {loadingSearch ? (
                            <svg className="animate-spin h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        )}
                    </button>
                </form>
            </div>
            
            {/* Search Result Overlay */}
            {searchResult && (
                <div className="absolute top-full right-4 mt-2 p-4 bg-gray-700 text-white text-sm rounded-lg shadow-lg max-w-sm z-40 transition-opacity duration-300">
                    <p>{searchResult}</p>
                </div>
            )}
        </div>
    );
};


// --- Component: Task Manager (Merged To-Do and Reminders) ---

const TaskManager = ({ db, userId, isAuthReady }) => {
    const [tasks, setTasks] = useState([]);
    const [newTaskText, setNewTaskText] = useState('');
    const [newTaskType, setNewTaskType] = useState('task'); // 'task' or 'reminder'
    // Use the correct path structure with dynamic app ID
    const collectionPath = `artifacts/${typeof __app_id !== 'undefined' ? __app_id : 'default-app-id'}/users/${userId}/daily_tasks_and_notes`;

    // Real-time listener for tasks and reminders
    useEffect(() => {
        if (db && userId && isAuthReady) {
            const q = query(collection(db, collectionPath));

            const unsubscribe = onSnapshot(q, (snapshot) => {
                const tasksData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })).sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0));

                setTasks(tasksData);
            }, (error) => {
                console.error("Error fetching tasks: ", error);
            });

            return () => unsubscribe();
        }
    }, [db, userId, isAuthReady, collectionPath]);

    const addTask = async (e) => {
        e.preventDefault();
        if (!newTaskText.trim() || !db) return;

        try {
            await addDoc(collection(db, collectionPath), {
                text: newTaskText.trim(),
                type: newTaskType,
                completed: newTaskType === 'task' ? false : null, // Only tasks can be completed
                createdAt: serverTimestamp(),
                userId: userId,
            });
            setNewTaskText('');
        } catch (e) {
            console.error("Error adding document: ", e);
        }
    };

    const toggleComplete = async (task) => {
        if (!db || task.type !== 'task') return;
        try {
            const taskRef = doc(db, collectionPath, task.id);
            await updateDoc(taskRef, {
                completed: !task.completed
            });
        } catch (e) {
            console.error("Error updating document: ", e);
        }
    };

    const deleteItem = async (id) => {
        if (!db) return;
        try {
            await deleteDoc(doc(db, collectionPath, id));
        } catch (e) {
            console.error("Error deleting document: ", e);
        }
    };

    if (!isAuthReady) {
        return <div className="text-center p-8 text-gray-500">Authenticating user for private notes...</div>;
    }

    const tasksList = tasks.filter(t => t.type === 'task');
    const remindersList = tasks.filter(t => t.type === 'reminder');

    const renderItem = (item) => {
        const isTask = item.type === 'task';
        const colorClass = isTask ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200';
        const icon = isTask ? (item.completed ? '✅' : '☐') : '🔔';
        const textClass = isTask && item.completed ? 'line-through text-gray-400 italic' : 'text-gray-800';

        return (
            <div key={item.id} className={`flex items-start justify-between p-4 ${colorClass} rounded-xl shadow-sm hover:shadow-md transition duration-150`}>
                <span 
                    className={`flex-grow pr-4 cursor-pointer flex items-center ${textClass}`}
                    onClick={() => isTask && toggleComplete(item)}
                >
                    <span className="text-xl mr-2">{icon}</span>
                    {item.text}
                </span>
                
                <button 
                    onClick={() => deleteItem(item.id)} 
                    className="flex-shrink-0 text-sm p-1 rounded-full w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-100 transition duration-150" 
                    title="Delete"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
        );
    };

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800">📝 Tasks & Reminders Manager</h2>
            <p className="text-gray-600">Unified list of your private tasks (green) and non-completable reminders (orange).</p>

            {/* Input Form */}
            <form onSubmit={addTask} className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 bg-gray-100 p-4 rounded-xl border border-gray-200">
                <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="Enter your task or reminder..."
                    className="flex-grow p-3 border border-gray-300 rounded-xl shadow-inner focus:ring-2 focus:ring-blue-200"
                />
                <select
                    value={newTaskType}
                    onChange={(e) => setNewTaskType(e.target.value)}
                    className="p-3 border border-gray-300 rounded-xl shadow-inner"
                >
                    <option value="task">To-Do Task</option>
                    <option value="reminder">Quick Reminder</option>
                </select>
                <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition duration-150"
                >
                    Add Item
                </button>
            </form>

            {/* Display Lists */}
            <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/2 space-y-3">
                    <h3 className="text-xl font-bold text-green-700">To-Do Tasks ({tasksList.length})</h3>
                    <div className="space-y-2 max-h-96 overflow-y-auto p-1 border border-dashed border-green-300 rounded-xl">
                        {tasksList.length === 0 ? (
                            <p className="text-center text-gray-500 italic p-4">No active tasks.</p>
                        ) : (
                            tasksList.map(renderItem)
                        )}
                    </div>
                </div>
                <div className="w-full md:w-1/2 space-y-3">
                    <h3 className="text-xl font-bold text-orange-700">Quick Reminders ({remindersList.length})</h3>
                    <div className="space-y-2 max-h-96 overflow-y-auto p-1 border border-dashed border-orange-300 rounded-xl">
                        {remindersList.length === 0 ? (
                            <p className="text-center text-gray-500 italic p-4">No saved reminders.</p>
                        ) : (
                            remindersList.map(renderItem)
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Component: Address Converter and Locator ---

const AddressConverter = ({ setMessage }) => {
    const [address, setAddress] = useState("9727 152B street, Surrey, BC Canada v3R0G5");
    const [mapLink, setMapLink] = useState('');
    const [iframeCode, setIframeCode] = useState('');

    useEffect(() => {
        if (address) generateMap();
    }, []);

    const generateMap = () => {
        if (!address.trim()) {
            setMapLink('');
            setIframeCode('');
            return;
        }

        const encodedAddress = encodeURIComponent(address.trim());
        const link = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
        const iframeSrc = `https://maps.google.com/maps?q=${encodedAddress}&output=embed&z=15`;
        const iframe = `<iframe src="${iframeSrc}" width="100%" height="400" style="border:0; border-radius: 12px;" allowfullscreen="" loading="lazy"></iframe>`;

        setMapLink(link);
        setIframeCode(iframe);
    };

    const copyToClipboard = (text, type) => {
        navigator.clipboard.writeText(text).then(() => {
            setMessage({ text: `Copied ${type} to clipboard!`, type: 'success' });
        }).catch(err => {
            console.error('Could not copy text: ', err);
            const tempInput = document.createElement('textarea');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            setMessage({ text: `Copied ${type} via fallback!`, type: 'info' });
        });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-indigo-700">📍 Address Locator</h2>
            <p className="text-gray-600">Enter or edit the address to generate shareable map links and view an embedded preview.</p>

            <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows="3"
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
                    {/* Shareable Link */}
                    <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200">
                        <p className="text-lg font-semibold text-indigo-800 mb-1">Shareable Link</p>
                        <div className="flex items-center space-x-2">
                            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="truncate text-blue-600 hover:underline">{mapLink}</a>
                            <button onClick={() => copyToClipboard(mapLink, 'link')} className="px-3 py-1 bg-indigo-200 text-indigo-800 rounded-lg hover:bg-indigo-300 text-sm">Copy</button>
                        </div>
                    </div>

                    {/* Live Preview */}
                    <p className="text-lg font-semibold text-indigo-800">Live Preview</p>
                    <div className="w-full h-96 rounded-xl shadow-xl overflow-hidden border-4 border-gray-300" dangerouslySetInnerHTML={{ __html: iframeCode }} />

                </div>
            )}
        </div>
    );
};

// --- Component: Financial Dashboard ---

const FinancialDashboard = () => {
    const [financeData, setFinanceData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        setFinanceData(null);

        const apiUrl = `${API_URL_BASE}${GEMINI_MODEL}:generateContent?key=${API_KEY}`;

        // Prompt requests prices and a summary of trends (replaces complex charting)
        const userQuery = `What is the current price of Bitcoin (BTC) in USD, the current price of Ethereum (ETH) in USD, the current USD to CAD exchange rate, and the current CAD to RMB exchange rate? Provide a brief one-sentence summary of the crypto market's latest quarterly trend.`;

        const systemPrompt = `You are a professional financial data aggregator. Provide the requested data concisely. Use Markdown formatting for the requested information and trend summary. Focus on providing the numeric values and the brief summary.`;

        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
            tools: [{ "google_search": {} }], // Enable real-time grounding
            systemInstruction: { parts: [{ text: systemPrompt }] },
        };

        try {
            const response = await fetchWithBackoff(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                setFinanceData(text);
            } else {
                setError("Could not retrieve real-time financial data.");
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
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-purple-700">💰 Financial Dashboard</h2>
            <p className="text-gray-600">Live prices and trends for crypto and currencies, sourced using real-time search.</p>

            <button
                onClick={fetchData}
                disabled={loading}
                className={`px-6 py-2 font-bold rounded-xl shadow-md transition duration-150 ${
                    loading ? 'bg-gray-400 text-gray-700 cursor-not-allowed' : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
            >
                {loading ? 'Fetching Latest Data...' : 'Refresh Data'}
            </button>

            <div className="bg-purple-50 p-6 rounded-xl shadow-lg border border-purple-300 min-h-[300px]">
                {loading && <div className="text-center p-8 text-purple-600 font-semibold">Loading financial data...</div>}
                {error && <div className="text-center p-8 text-red-700 bg-red-100 rounded-lg">{error}</div>}
                
                {financeData && (
                    <div className="prose max-w-none text-gray-800">
                        <div dangerouslySetInnerHTML={{ __html: financeData.replace(/\n/g, '<br/>') }} />
                    </div>
                )}
            </div>
        </div>
    );
};

// --- Component: News Display (ONLY Mock Local News for Stability) ---

const NewsDisplay = () => {
    // Only 'local' section is active for maximum stability
    const activeSection = 'local'; 

    const mockLocalNews = [
        { id: 1, title: "Surrey's new public park opens this weekend", source: "Local News 12", time: "2 hours ago" },
        { id: 2, title: "BC Tech sector sees record growth in Q3", source: "Vancouver Post", time: "5 hours ago" },
        { id: 3, title: "Canucks training camp schedule announced", source: "Sports Wire", time: "1 day ago" },
        { id: 4, title: "New transit line extension proposal released", source: "City Monitor", time: "3 days ago" },
        { id: 5, title: "Local high school wins robotics competition", source: "Education Today", time: "1 week ago" },
    ];


    const renderLocalNews = () => (
        <div className="bg-red-50 p-4 rounded-xl shadow-lg border border-red-300 divide-y divide-red-200">
            {mockLocalNews.map(item => (
                <div key={item.id} className="py-3">
                    <p className="font-semibold text-red-800 text-lg">{item.title}</p>
                    <p className="text-sm text-gray-500 mt-1 flex justify-between">
                        <span>Source: {item.source}</span>
                        <span className="italic">{item.time}</span>
                    </p>
                </div>
            ))}
        </div>
    );

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-red-700">📰 Global & Local News</h2>
            <p className="text-gray-600">
                **Note on Stability:** The live AI News features were temporarily removed to prevent application crashes caused by unexpected API data formatting. This section now only displays the stable **Local Headlines (Mock)**.
            </p>

            {/* Section Tabs - Only one tab remains */}
            <div className="flex border-b border-gray-300 overflow-x-auto">
                <button
                    className={`px-4 py-2 font-semibold transition duration-150 text-red-700 border-b-2 border-red-700`}
                >
                    Local Headlines (Mock)
                </button>
            </div>

            {/* Content */}
            {renderLocalNews()}
        </div>
    );
};

// --- Component: Calendar (Placeholder) ---

const CalendarView = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-pink-700">📅 Calendar View</h2>
            <p className="text-gray-600">This section would typically integrate with Google Calendar or a dedicated scheduling tool. Here is a simple visual placeholder.</p>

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
    );
};

// --- Component: Media Feed (Manual URL Paste Only) ---

const MediaFeed = ({ setMessage }) => {
    const [mediaUrl, setMediaUrl] = useState('');
    const [embedUrl, setEmbedUrl] = useState('');

    const handleEmbed = (e) => {
        e.preventDefault();
        const url = mediaUrl.trim();
        if (!url) {
            setEmbedUrl('');
            setMessage({ text: "Please paste a shareable link first.", type: 'info' });
            return;
        }

        let finalUrl = '';

        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            // Converts standard and short YouTube links to embed format
            let videoId = '';
            if (url.includes('youtu.be/')) {
                videoId = url.split('youtu.be/')[1].split(/[?&]/)[0];
            } else if (url.includes('watch?v=')) {
                videoId = url.split('watch?v=')[1].split(/[?&]/)[0];
            } else {
                setMessage({ text: "Unsupported YouTube link format.", type: 'error' });
                return;
            }
            finalUrl = `https://www.youtube.com/embed/${videoId}`;
            
        } else if (url.includes('tiktok.com')) {
            // TikTok link (Note: TikTok embeds can be inconsistent without their widget code)
            finalUrl = url;
            
        } else {
            setMessage({ text: "Please use a valid YouTube or TikTok video share link.", type: 'error' });
            return;
        }

        setEmbedUrl(finalUrl);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-green-700">▶️ Media Feed Entry</h2>
            <p className="text-gray-600">
                **Security Note:** Direct access to private account feeds (Gmail/YouTube/TikTok) is not possible here. Please paste a **public YouTube video link** or a **TikTok share link** below to view the content.
            </p>

            {/* Input Form */}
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

            {/* Media Player */}
            <div className="w-full bg-gray-100 rounded-xl overflow-hidden shadow-xl" style={{ aspectRatio: '16/9' }}>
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
    );
};


// --- NEW Component: Social Hub (Mock for LinkedIn) ---

const SocialHub = () => {
    const mockNotifications = [
        { id: 1, text: "Sarah K. sent you a new message: 'Ready to connect on the project?'", time: "10 minutes ago" },
        { id: 2, text: "Your post received 5 new reactions and 2 comments.", time: "2 hours ago" },
        { id: 3, text: "LinkedIn recommended 3 new people for you to connect with.", time: "1 day ago" },
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-orange-700">🌐 Social Hub (LinkedIn)</h2>
            
            <div className="p-4 bg-yellow-100 text-orange-800 rounded-xl border-l-4 border-orange-500 font-medium">
                **Important Security Note:** Due to sandbox security policies, this app **cannot directly connect** to external services like LinkedIn or Gmail to retrieve private messages or live notifications. This component simulates the view.
            </div>

            <h3 className="text-xl font-bold text-orange-700 mt-6">Mock LinkedIn Notifications</h3>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-300 divide-y divide-gray-200">
                {mockNotifications.map(n => (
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
    );
};


// --- Component: Bilingual Translator (Unchanged) ---

const Translator = () => {
    const [sourceText, setSourceText] = useState("Hello! I need a fast and accurate translation for my meeting.");
    const [translatedText, setTranslatedText] = useState("");
    const [loading, setLoading] = useState(false);
    const [direction, setDirection] = useState('en_to_zh');
    const [error, setError] = useState(null);

    const { sourceLangName, targetLangName, promptInstructions } = useMemo(() => {
        const isEnToZh = direction === 'en_to_zh';
        return {
            sourceLangName: isEnToZh ? 'English' : 'Simplified Chinese',
            targetLangName: isEnToZh ? 'Simplified Chinese' : 'English',
            promptInstructions: isEnToZh
                ? `Translate the following English text into professional, accurate simplified Chinese:`
                : `Translate the following Simplified Chinese text into professional, accurate English:`
        };
    }, [direction]);

    const translateText = useCallback(async () => {
        if (!sourceText.trim()) {
            setError("Please enter text to translate.");
            return;
        }

        setLoading(true);
        setError(null);
        setTranslatedText('');

        const apiUrl = `${API_URL_BASE}${GEMINI_MODEL}:generateContent?key=${API_KEY}`;
        const systemPrompt = "You are an expert bilingual translator. Your task is to provide only the professional, accurate translation of the user's text. Do not include any extra commentary, headers, or explanations. Just the translated text.";
        const userQuery = `${promptInstructions}\n\n"${sourceText}"`;

        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] },
        };

        try {
            const response = await fetchWithBackoff(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                setTranslatedText(text.replace(/^["']|["']$/g, '').trim());
            } else {
                setError("Translation failed: Could not retrieve text from the model.");
            }
        } catch (e) {
            setError(`A network or API error occurred. Please check your text and try again.`);
        } finally {
            setLoading(false);
        }
    }, [sourceText, promptInstructions]);

    const switchDirection = () => {
        setDirection(prev => (prev === 'en_to_zh' ? 'zh_to_en' : 'en_to_zh'));
        setSourceText(translatedText || sourceText);
        setTranslatedText('');
        setError(null);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-teal-700">🗣️ Bilingual Translator</h2>
            <p className="text-gray-600">Instant English $\leftrightarrow$ Chinese translation powered by Gemini.</p>

            {error && (
                <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {/* Translation Control */}
            <div className="flex justify-between items-center bg-teal-50 p-4 rounded-xl border border-teal-200">
                <span className="text-xl font-semibold text-teal-800">{sourceLangName}</span>
                <svg onClick={switchDirection} className="w-8 h-8 text-teal-500 cursor-pointer hover:text-teal-700 transition duration-300 transform hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span className="text-xl font-semibold text-teal-800">{targetLangName}</span>
            </div>

            {/* Text Areas */}
            <div className="flex flex-col md:flex-row gap-4">
                <textarea
                    value={sourceText}
                    onChange={(e) => setSourceText(e.target.value)}
                    rows="6"
                    placeholder={`Enter text in ${sourceLangName}...`}
                    className="w-full p-4 border border-teal-300 rounded-xl shadow-inner focus:ring-2 focus:ring-teal-200 resize-none"
                />
                <div className="w-full p-4 border border-gray-300 bg-gray-50 rounded-xl shadow-inner overflow-y-auto min-h-[148px]">
                    {translatedText ? (
                        <p className="text-gray-800 whitespace-pre-wrap">{translatedText}</p>
                    ) : (
                        <p className="text-gray-400 italic">
                            {loading ? 'Translating...' : 'The translation result will appear here.'}
                        </p>
                    )}
                </div>
            </div>

            <button
                onClick={translateText}
                disabled={loading}
                className={`w-full px-6 py-3 font-bold rounded-xl shadow-md transition duration-150 ${
                    loading
                        ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
                        : 'bg-teal-600 text-white hover:bg-teal-700 focus:ring-4 focus:ring-teal-300'
                }`}
            >
                {loading ? 'Translating...' : 'Translate Now'}
            </button>
        </div>
    );
};


// --- Main App Component ---

const App = () => {
    const [activeFeature, setActiveFeature] = useState('tasks');
    const { db, userId, isAuthReady } = useFirebase();
    const [message, setMessage] = useState(null); // Global message state

    const tabs = [
        { id: 'tasks', name: 'Tasks & Notes', icon: '📝', color: 'blue' },
        { id: 'social', name: 'Social Hub', icon: '🤝', color: 'orange' }, // NEW
        { id: 'calendar', name: 'Calendar', icon: '📅', color: 'pink' },
        { id: 'finance', name: 'Finance', icon: '💰', color: 'purple' },
        { id: 'news', name: 'News', icon: '📰', color: 'red' },
        { id: 'media', name: 'Media Entry', icon: '▶️', color: 'green' },
        { id: 'translator', name: 'Translator', icon: '🗣️', color: 'teal' },
        { id: 'map', name: 'Address Map', icon: '📍', color: 'indigo' },
    ];

    const renderFeature = () => {
        switch (activeFeature) {
            case 'tasks':
                return <TaskManager db={db} userId={userId} isAuthReady={isAuthReady} />;
            case 'social':
                return <SocialHub />;
            case 'calendar':
                return <CalendarView />;
            case 'finance':
                return <FinancialDashboard />;
            case 'news':
                return <NewsDisplay />;
            case 'media':
                return <MediaFeed setMessage={setMessage} />;
            case 'translator':
                return <Translator />;
            case 'map':
                return <AddressConverter setMessage={setMessage} />;
            default:
                return <TaskManager db={db} userId={userId} isAuthReady={isAuthReady} />;
        }
    };

    const getTabClasses = (tabId, color) => {
        const base = `flex-grow text-center py-3 px-2 md:px-4 font-semibold rounded-t-xl transition duration-200 whitespace-nowrap`;
        if (activeFeature === tabId) {
            return `${base} bg-white text-${color}-600 border-b-4 border-${color}-600 shadow-inner`;
        }
        return `${base} text-gray-600 hover:bg-gray-100 border-b border-gray-200`;
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 font-sans">
            <CustomMessage 
                message={message?.text} 
                type={message?.type} 
                onClose={() => setMessage(null)} 
            />
            <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
                
                {/* Header (Clock, Location, Weather, Search) */}
                <HeroHeader setMessage={setMessage} />

                {/* Tab Navigation */}
                <nav className="flex bg-gray-200 shadow-md overflow-x-auto">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveFeature(tab.id)}
                            className={getTabClasses(tab.id, tab.color)}
                        >
                            <span className="inline">{tab.icon} </span>
                            <span className="hidden sm:inline">{tab.name}</span>
                            <span className="sm:hidden text-sm block">{tab.name.split(' ')[0]}</span>
                        </button>
                    ))}
                </nav>

                {/* Feature Content */}
                <main className="p-6 md:p-10">
                    {renderFeature()}
                </main>

                <footer className="p-4 text-center text-gray-400 text-xs border-t">
                    <p>Built as a single-file React application. Persistent data uses **Firestore**.</p>
                </footer>
            </div>
        </div>
    );
};

export default App;
