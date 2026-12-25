

"use client"

import {useState} from "react"

export default function HotelsPage(){
  // [API HOOK 1 - ADDRESS] Points Next.js to your Python FastAPI backend
  // (Uses your live Render URL on Vercel, or localhost:8000 on your laptop)
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";



 const [airport,setAirport]=useState("LAX");
 const [result,setResult]=useState<any>(null);
 const [loading,setLoading]=useState(false);

async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // [API HOOK 2 - GET /hotels] Calls @app.get('/hotels') in api.py -> Scrape.py
    const url = `${API_URL}/hotels?airport=${airport}`;
    const res = await fetch(url);
    const data = await res.json();    // Unpacks the JSON dict returned by Python
    setResult(data);                  // Saves Python's answer into React state so the UI updates
    setLoading(false);}
return(
    <main className="min-h-screen bg-slate-950 text-white py-12 px-6">
      <div className="max-w-xl mx-auto space-y-8">
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h1 className="text-3xl font-bold tracking-tight mb-1">Airport Hotels</h1>
          <p className="text-slate-400 text-sm mb-6">
            Find scraped hotel deals near your destination airport (LAX, JFK, MIA, LAS, DEN).
          </p>

          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Airport Code (IATA)
              </label>
              <input
                value={airport}
                onChange={(e) => setAirport(e.target.value)}
                placeholder="e.g. LAX"
                className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] cursor-pointer py-2.5 px-4 rounded-lg font-semibold transition"
            >
              {loading ? "Searching..." : "Search For Hotels"}
            </button>
          </form>
        </section>

        {result?.hotels && (
          <section className="space-y-3">
            {result.hotels.map((hotel: any, index: number) => (
              <div
                key={index}
                className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex items-center justify-between gap-4 shadow-md"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white">{hotel.name}</h3>
                  <p className="text-sm text-slate-400">{hotel.address || "Address not listed"}</p>
                  {hotel.url && (
                    <a
                      href={hotel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-medium text-blue-400 hover:text-blue-300 underline pt-1"
                    >
                      Visit Website ↗
                    </a>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <p className={hotel.price ? "text-2xl font-extrabold text-emerald-400" : "text-xs text-slate-500"}>
                    {hotel.price ? `$${hotel.price}` : "Price not listed"}
                  </p>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
)
    }