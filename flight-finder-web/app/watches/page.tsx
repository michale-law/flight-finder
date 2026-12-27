"use client";
import { useState, useEffect } from "react";

// Page component for /watches (Full CRUD Price Watchlist backed by Supabase PostgreSQL)
export default function WatchesPage() {
    // [API HOOK 1 - ADDRESS] Points Next.js to your FastAPI backend (Render in prod, localhost locally)
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
    const [origin, setOrigin] = useState("JFK"); // Form input: origin airport code
    const [destination, setDestination] = useState("LAX"); // Form input: destination airport code
    const [max_price, setMaxPrice] = useState("350"); // Form input: target max fare in USD
    const [watches, setWatchs] = useState<any[]>([]); // List of saved PriceWatch rows from Supabase

    // [API HOOK 2 - READ] Calls GET /watches in api.py -> watches.py -> Supabase Price_watches table
    async function loadwatchs() {
        const res = await fetch(`${API_URL}/watches`);
        const data = await res.json();
        setWatchs(data);
    }

    // Runs loadwatchs() automatically ONCE when the /watches page opens
    useEffect(() => {
        loadwatchs();
    }, []);

    // [API HOOK 3 - CREATE] Calls POST /watches in api.py to insert a new PriceWatch row into Supabase
    async function addwatch(e: React.FormEvent) {
        e.preventDefault();
        await fetch(`${API_URL}/watches`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({origin, destination, max_price: Number(max_price)}),
        });
        loadwatchs();   // Re-syncs the visible list straight from Postgres!
    }

    // [API HOOK 4 - UPDATE] Calls PATCH /watches/{id} in api.py to lower/edit max_price in Supabase
    async function updateWatch(id: number, newPrice: number) {
        await fetch(`${API_URL}/watches/${id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({max_price: newPrice}),
        });
        loadwatchs();
    }

    // [API HOOK 5 - DELETE] Calls DELETE /watches/{id} in api.py to remove a row from Supabase
    async function deleteWatch(id: number) {
        await fetch(`${API_URL}/watches/${id}`, {method: "DELETE"});
        loadwatchs();
    }

    return (
        <main className="px-6 py-8 sm:py-10">
            <div className="max-w-5xl mx-auto space-y-6">
                {/* Hero Banner matching Figma obsidian + mint theme */}
                <section className="relative overflow-hidden rounded-2xl border border-[#1E2E42] bg-gradient-to-br from-[#0F1E30] via-[#101C2C] to-[#0C2630] px-7 py-10 sm:px-10 sm:py-12 shadow-2xl">
                    <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#7DE2D1]/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
                    <div className="relative max-w-xl space-y-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7DE2D1]">
                            Flight Finder / Price Watchlist
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                            Track target fares.
                        </h1>
                        <p className="text-sm sm:text-base text-slate-400">
                            Save routes and target prices permanently in PostgreSQL — create, adjust, or remove watches anytime.
                        </p>
                    </div>
                </section>

                {/* 2-Column CRUD Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Column: Add Watch Form (POST /watches) */}
                    <section className="lg:col-span-5 bg-[#101B29] border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-xl">
                        <div className="w-9 h-9 rounded-xl bg-[#122A31] border border-[#225254] flex items-center justify-center text-[#7DE2D1] mb-4">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 5v14" />
                                <path d="M5 12h14" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold tracking-tight text-white">Add price watch</h2>
                        <p className="text-slate-400 text-xs sm:text-sm mt-1 mb-5">
                            Pick a route and maximum round-trip budget.
                        </p>

                        <form onSubmit={addwatch} className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[11px] font-medium text-slate-400 mb-1.5">
                                        Origin (IATA)
                                    </label>
                                    <input
                                        value={origin}
                                        onChange={(e) => setOrigin(e.target.value)}
                                        placeholder="e.g. JFK"
                                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-medium text-slate-400 mb-1.5">
                                        Destination (IATA)
                                    </label>
                                    <input
                                        value={destination}
                                        onChange={(e) => setDestination(e.target.value)}
                                        placeholder="e.g. LAX"
                                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[11px] font-medium text-slate-400 mb-1.5">
                                    Max target price (USD)
                                </label>
                                <input
                                    type="number"
                                    value={max_price}
                                    onChange={(e) => setMaxPrice(e.target.value)}
                                    placeholder="e.g. 350"
                                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#7DE2D1] hover:bg-[#95EFE0] active:scale-[0.99] text-[#07131D] cursor-pointer py-2.5 px-4 rounded-lg text-sm font-semibold transition shadow-lg shadow-[#7DE2D1]/10"
                            >
                                Add Watch
                            </button>
                        </form>
                    </section>

                    {/* Right Column: Live Saved Watches from Postgres (GET / PATCH / DELETE) */}
                    <section className="lg:col-span-7 bg-[#101B29] border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-xl">
                        <div className="flex items-start justify-between gap-4 mb-5">
                            <div>
                                <h2 className="text-xl font-bold tracking-tight text-white">Saved watches</h2>
                                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                                    {watches.length === 0
                                        ? "No routes tracked yet — add your first watch on the left."
                                        : `${watches.length} active route${watches.length === 1 ? "" : "s"} stored in Supabase PostgreSQL`}
                                </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-[#122A31] text-[#7DE2D1] border border-[#225254] shrink-0">
                                Postgres Live
                            </span>
                        </div>

                        <div className="space-y-3">
                            {watches.map((w) => (
                                <div
                                    key={w.id}
                                    className="p-4 sm:p-5 rounded-xl bg-[#0B1420] border border-[#1E2E42] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                                >
                                    <div className="space-y-1.5">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-[#122A31] text-[#7DE2D1] border border-[#225254]">
                                            Watch #{w.id}
                                        </span>
                                        <p className="text-lg font-bold text-white tracking-tight">
                                            {w.origin} <span className="text-[#7DE2D1]">→</span> {w.destination}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Target budget:{" "}
                                            <span className="text-[#7DE2D1] font-semibold text-sm">
                                                ${w.max_price}
                                            </span>
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => updateWatch(w.id, w.max_price - 25)}
                                            className="px-3.5 py-2 rounded-lg bg-[#122A31] hover:bg-[#193B44] border border-[#276061] text-[#7DE2D1] text-xs font-semibold cursor-pointer transition"
                                        >
                                            -$25
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => deleteWatch(w.id)}
                                            className="px-3.5 py-2 rounded-lg bg-rose-950/50 hover:bg-rose-900/60 border border-rose-800/60 text-rose-300 text-xs font-semibold cursor-pointer transition"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}