"use client"
import {useState} from "react"

export default function Home(){
  // [API HOOK 1 - ADDRESS] Points Next.js to your Python FastAPI backend
  // (Uses your live Render URL on Vercel, or localhost:8000 on your laptop)
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
  const [origin,setOrigin]=useState("JFK"); // im assming that we will fill these hard coded varaibles
  const [destination,setDestination]= useState("LAX");
  const [outbound_date,setOutbound_date]= useState("2027-01-15");
  const [return_date,setReturn_date]= useState("2027-01-22");
  const [result, setResult] = useState<any>(null) ;
  const [loading, setLoading] = useState(false);
  const [username,setUserName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [confirm_email,setConfirm_email]=useState("");
  const [club_message,setClub_message]=useState("");




  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();               // Stops browser page reload on submit!

    // [API HOOK 2 - GET /search-flights] Calls @app.get('/search-flights') in api.py
    const url = `${API_URL}/search-flights?origin=${origin}&destination=${destination}&outbound_date=${outbound_date}&return_date=${return_date}`;
    const res = await fetch(url);
    const data = await res.json();    // Unpacks the JSON dict returned by Python
    setResult(data);                  // Saves Python's answer into React state so the UI updates
    setLoading(false);
    setLoading(false);
  }
  async function joinClub(e:React.FormEvent){
            e.preventDefault()
            // [API HOOK 3 - POST /members/signup] Calls @app.post('/members/signup') in api.py
            const res = await fetch(`${API_URL}/members/signup`,{method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify({
            username: username,
            email:email,
            password:password,
              confirm_email: confirm_email,
        }),
        });
             const data = await res.json();
            setClub_message(data.message || data.detail);
        }
return (
    <main className="px-6 py-8 sm:py-10">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Hero Banner (No photo — sleek atmospheric gradient) */}
        <section className="relative overflow-hidden rounded-2xl border border-[#1E2E42] bg-gradient-to-br from-[#0F1E30] via-[#101C2C] to-[#0C2630] px-7 py-10 sm:px-10 sm:py-12 shadow-2xl">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#7DE2D1]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative max-w-xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7DE2D1]">
              Flight Finder / Air Travel
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              Find your next flight.
            </h1>
            <p className="text-sm sm:text-base text-slate-400">
              Search for the lowest-priced round-trip flights.
            </p>
          </div>
        </section>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Flight Search Card */}
          <section className="lg:col-span-7 bg-[#101B29] border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-xl">
            <div className="mb-6">
              <h2 className="text-xl font-bold tracking-tight text-white">Search flights</h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Enter your airports and dates to compare round-trip fares.
              </p>
            </div>

            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1.5">
                    Outbound date
                  </label>
                  <input
                    type="date"
                    value={outbound_date}
                    onChange={(e) => setOutbound_date(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white focus:outline-none focus:border-[#7DE2D1] transition cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1.5">
                    Return date
                  </label>
                  <input
                    type="date"
                    value={return_date}
                    onChange={(e) => setReturn_date(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white focus:outline-none focus:border-[#7DE2D1] transition cursor-pointer"
                  />
                </div>
              </div>

              <button className="w-full mt-1 bg-[#7DE2D1] hover:bg-[#95EFE0] active:scale-[0.99] text-[#07131D] cursor-pointer py-2.5 px-4 rounded-lg text-sm font-semibold transition inline-flex items-center justify-center gap-2 shadow-lg shadow-[#7DE2D1]/10">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span>{loading ? "Searching..." : "Search flights"}</span>
              </button>
            </form>

            {result && (
              <div className="mt-6 p-5 rounded-xl bg-[#0B1420] border border-[#1E2E42] flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-[#122A31] text-[#7DE2D1] border border-[#225254]">
                    {origin.toUpperCase()} → {destination.toUpperCase()}
                  </span>
                  <p className="text-lg font-bold text-white">{result["Flight Name"]}</p>
                  <p className="text-xs text-slate-400">
                    Flight {result["Flight Number"]} · Departs {result["Flight Time"]}
                  </p>
                </div>
                <p className="text-[#7DE2D1] text-3xl font-extrabold tracking-tight shrink-0">
                  ${result["Price"]}
                </p>
              </div>
            )}
          </section>

          {/* Right Column: Flight Club Signup Card */}
          <section
            id="flight-club"
            className="lg:col-span-5 bg-[#101B29] border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-xl"
          >
            <div className="w-9 h-9 rounded-xl bg-[#122A31] border border-[#225254] flex items-center justify-center text-[#7DE2D1] mb-4">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-white">Join Flight Club</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 mb-5">
              Get low-price flight alerts sent straight to your inbox.
            </p>

            <form onSubmit={joinClub} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Name
                </label>
                <input
                  value={username}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Confirm email
                </label>
                <input
                  type="email"
                  value={confirm_email}
                  onChange={(e) => setConfirm_email(e.target.value)}
                  placeholder="Re-enter your email"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a password"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#162334] border border-[#24374E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7DE2D1] transition"
                />
              </div>

              <button className="w-full mt-2 bg-[#122A31] hover:bg-[#193B44] active:scale-[0.99] border border-[#276061] text-[#7DE2D1] cursor-pointer py-2.5 px-4 rounded-lg text-sm font-semibold transition">
                Join Flight Club
              </button>
            </form>

            {club_message && (
              <p className="mt-4 text-xs sm:text-sm font-medium text-[#7DE2D1] bg-[#122A31]/60 border border-[#225254] rounded-lg px-3.5 py-2.5">
                {club_message}
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}