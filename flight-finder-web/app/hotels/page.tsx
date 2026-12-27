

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
  const supportedAirports = [
    { city: "Los Angeles", code: "LAX" },
    { city: "New York", code: "JFK" },
    { city: "Miami", code: "MIA" },
    { city: "Las Vegas", code: "LAS" },
    { city: "Denver", code: "DEN" },
  ];

  const searchCard = (
    <section className="bg-[#101B29] border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-xl">
      <div className="mb-5">
        <h2 className="text-xl font-bold tracking-tight text-white">Find airport hotels</h2>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Search by your destination airport&apos;s three-letter code.
        </p>
      </div>

      <form onSubmit={handleSearch} className="space-y-4">
        <div>
          <label className="block text-[11px] font-medium text-slate-400 mb-1.5">
            Airport code (IATA)
          </label>
          <input
            value={airport}
            onChange={(e) => setAirport(e.target.value)}
            placeholder="e.g. LAX"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[#7DE2D1] hover:bg-[#95EFE0] active:scale-[0.99] text-[#07131D] cursor-pointer py-2.5 px-4 rounded-lg text-sm font-semibold transition inline-flex items-center justify-center gap-2 shadow-lg shadow-[#7DE2D1]/10"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span>{loading ? "Searching..." : "Search for hotels"}</span>
        </button>
      </form>
    </section>
  );

  const supportedCard = (
    <section className="bg-[#101B29] border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-xl">
      <div className="w-9 h-9 rounded-xl bg-[#122A31] border border-[#225254] flex items-center justify-center text-[#7DE2D1] mb-4">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      </div>
      <h2 className="text-xl font-bold tracking-tight text-white">Supported airports</h2>
      <p className="text-slate-400 text-xs sm:text-sm mt-1 mb-5">
        Hotel search is available for these airports.
      </p>

      <div className="divide-y divide-[#1A293B]">
        {supportedAirports.map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => setAirport(item.code)}
            className="w-full py-2.5 flex items-center justify-between text-left hover:bg-[#142233] px-2 -mx-2 rounded-lg transition cursor-pointer"
          >
            <span className="text-sm text-slate-300">{item.city}</span>
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-[#122A31] text-[#7DE2D1] border border-[#225254]">
              {item.code}
            </span>
          </button>
        ))}
      </div>
    </section>
  );

return(
    <main className="px-6 py-8 sm:py-10">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Hero Banner (No photo — sleek atmospheric gradient) */}
        <section className="relative overflow-hidden rounded-2xl border border-[#1E2E42] bg-gradient-to-br from-[#0F1E30] via-[#101C2C] to-[#0C2630] px-7 py-10 sm:px-10 sm:py-12 shadow-2xl">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#7DE2D1]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative max-w-xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7DE2D1]">
              Flight Finder / Stays
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              Airport Hotels
            </h1>
            <p className="text-sm sm:text-base text-slate-400">
              Find hotel deals near your destination airport.
            </p>
          </div>
        </section>

        {/* 2-Column Layout matching Figma Screens 2 & 3 */}
        {!result?.hotels ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">{searchCard}</div>
            <div className="lg:col-span-5">{supportedCard}</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 bg-[#101B29] border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-xl">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white">
                    Hotels near {result.airport || airport.toUpperCase()}
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">
                    {result.hotels.length} scraped airport stays found
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-[#122A31] text-[#7DE2D1] border border-[#225254] shrink-0">
                  Live Scrape
                </span>
              </div>

              <div className="space-y-3">
                {result.hotels.map((hotel: any, index: number) => {
                  const isCheapest =
                    result.cheapest_hotel &&
                    hotel.name === result.cheapest_hotel.name;
                  return (
                    <div
                      key={index}
                      className={`p-4 sm:p-5 rounded-xl bg-[#0B1420] border ${
                        isCheapest ? "border-[#2B6E6B]" : "border-[#1E2E42]"
                      } flex items-center justify-between gap-4`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-bold text-white">{hotel.name}</h3>
                          {isCheapest && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#122A31] text-[#7DE2D1] border border-[#225254]">
                              Best Deal
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">
                          {hotel.address || "Address not listed"}
                        </p>
                        {hotel.url && (
                          <a
                            href={hotel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-xs font-medium text-[#7DE2D1] hover:text-[#a2f3e6] underline underline-offset-2 pt-1"
                          >
                            Visit Website ↗
                          </a>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        {hotel.price ? (
                          <p className="text-xl sm:text-2xl font-extrabold text-[#7DE2D1]">
                            ${hotel.price}
                            <span className="text-xs font-normal text-slate-400"> /night</span>
                          </p>
                        ) : (
                          <p className="text-xs text-slate-500">Price not listed</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="lg:col-span-5 space-y-6">
              {searchCard}
              {supportedCard}
            </div>
          </div>
        )}
      </div>
    </main>
)
    }