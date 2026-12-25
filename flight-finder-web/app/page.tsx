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
    <main className="min-h-screen bg-slate-950 text-white py-12 px-6">
      <div className="max-w-xl mx-auto space-y-10">
        {/* Flight Search Card */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h1 className="text-3xl font-bold tracking-tight mb-1">Flight Finder</h1>
          <p className="text-slate-400 text-sm mb-6">
            Search the cheapest round-trip flights in seconds.
          </p>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Origin (IATA)
                </label>
                <input
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="e.g. JFK"
                  className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Destination (IATA)
                </label>
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. LAX"
                  className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Outbound Date
                </label>
                <input
                  type="date"
                  value={outbound_date}
                  onChange={(e) => setOutbound_date(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500 transition cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Return Date
                </label>
                <input
                  type="date"
                  value={return_date}
                  onChange={(e) => setReturn_date(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500 transition cursor-pointer"
                />
              </div>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-500 active:scale-[0.99] cursor-pointer py-2.5 px-4 rounded-lg font-semibold transition">
              {loading ? "Searching..." : "Search Flights"}
            </button>
          </form>

          {result && (
            <div className="mt-6 p-5 rounded-xl bg-slate-950/70 border border-slate-700 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xl font-bold">{result["Flight Name"]}</p>
                <p className="text-sm text-slate-400">
                  Flight {result["Flight Number"]} · Departs {result["Flight Time"]}
                </p>
              </div>
              <p className="text-emerald-400 text-3xl font-extrabold">
                ${result["Price"]}
              </p>
            </div>
          )}
        </section>

        {/* Flight Club Signup Card */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h2 className="text-2xl font-bold tracking-tight mb-1">Join Flight Club</h2>
          <p className="text-slate-400 text-sm mb-6">
            Get low-price flight alerts sent straight to your inbox.
          </p>

          <form onSubmit={joinClub} className="space-y-4">
            <input
              value={username}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Username"
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-emerald-500 transition"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-emerald-500 transition"
            />
            <input
              type="email"
              value={confirm_email}
              onChange={(e) => setConfirm_email(e.target.value)}
              placeholder="Confirm email address"
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-emerald-500 transition"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-emerald-500 transition"
            />
            <button className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] cursor-pointer py-2.5 px-4 rounded-lg font-semibold transition">
              Join Flight Club
            </button>
          </form>

          {club_message && (
            <p className="mt-4 text-sm font-medium text-emerald-400">{club_message}</p>
          )}
        </section>
      </div>
    </main>
  );
}