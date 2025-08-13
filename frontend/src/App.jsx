import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import StatsCard from "./components/StatsCard";
import MintForm from "./components/MintForm";
import TransferForm from "./components/TransferForm";
import TxTimeline from "./components/TxTimeline";

const API = import.meta.env.VITE_API_BASE || "http://127.0.0.1:4000";

export default function App() {
  const [stats, setStats] = useState(null);
  const [txs, setTxs] = useState([]);
  const [selectedUser, setSelectedUser] = useState("alice");
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState("");

  async function fetchAll() {
    setError("");
    try {
      const [sResp, txResp, balResp] = await Promise.all([
        fetch(API + "/api/stats"),
        fetch(API + "/api/transactions"),
        fetch(API + "/api/balance/" + encodeURIComponent(selectedUser))
      ]);
      if (!sResp.ok) throw new Error(await sResp.text());
      if (!txResp.ok) throw new Error(await txResp.text());
      if (!balResp.ok) throw new Error(await balResp.text());

      const s = await sResp.json();
      const t = await txResp.json();
      const b = await balResp.json();
      setStats(s);
      setTxs(t.reverse());
      setBalance(b.balance ?? 0);
    } catch (e) {
      setError(String(e.message || e));
    }
  }

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="min-h-screen text-slate-100 px-6 py-8">
      <NavBar />
      <main className="max-w-6xl mx-auto mt-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="glass p-6 rounded-2xl shadow-xl">
              <h2 className="text-2xl font-bold mb-2">Welcome to Token Explorer</h2>
              <p className="text-sm text-slate-300 mb-4">Creative UI built with Rust backend and React frontend. Monitor tokens, mint (admin), and transfer between users.</p>

              <div className="grid sm:grid-cols-3 gap-4">
                <StatsCard label="Total Supply" value={stats?.total_supply ?? "..."} accent="purple" />
                <StatsCard label="Holders" value={stats?.holder_count ?? "..."} accent="teal" />
                <StatsCard label="Transactions" value={stats?.tx_count ?? "..."} accent="pink" />
              </div>
            </div>

            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <MintForm onMint={fetchAll} apiBase={API} />
              <TransferForm onTransfer={fetchAll} apiBase={API} />
            </div>

            <div className="mt-6 glass p-4 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">Recent activity</h3>
                <div className="text-sm text-slate-300">Showing latest 20</div>
              </div>

              <TxTimeline txs={txs} />
            </div>
          </div>

          <aside>
            <div className="glass p-4 rounded-2xl shadow-lg">
              <h4 className="font-semibold">Quick balance</h4>
              <div className="mt-3">
                <input className="w-full p-2 rounded bg-transparent border border-white/10 mb-2" value={selectedUser} onChange={(e)=>setSelectedUser(e.target.value)} />
                <button className="w-full bg-gradient-to-r from-purple-500 to-teal-400 py-2 rounded font-semibold" onClick={async ()=>{
                  try {
                    setError("");
                    const r = await fetch(API + "/api/balance/" + encodeURIComponent(selectedUser));
                    if (!r.ok) throw new Error(await r.text());
                    const j = await r.json();
                    setBalance(j.balance);
                  } catch (e) { setError(String(e.message||e)) }
                }}>Check</button>
                <div className="mt-3 text-sm text-slate-300">Balance: <span className="font-bold text-white">{balance ?? "..."}</span></div>
              </div>
            </div>

            <div className="mt-4 text-sm text-slate-400">{error && <div className="text-red-400 mb-2">{error}</div>}</div>
          </aside>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto mt-10 text-center text-slate-500">
        Built with ❤️ — Rust + React
      </footer>
    </div>
  );
}

