"use client";
import { useState } from "react";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { Users, Plus, CheckCircle, Clock, AlertCircle, TrendingUp, MapPin } from "lucide-react";
import { DEMO_INGREDIENTS, DEMO_LOCATIONS } from "@/lib/data/seed-data";

interface Submission { id: string; ingredient: string; price: number; quantity: number; unit: string; market: string; location: string; timestamp: string; status: "pending" | "verified" }

const SAMPLE_SUBMISSIONS: Submission[] = [
  { id: "s1", ingredient: "Tomatoes", price: 1500, quantity: 1, unit: "paint (3kg)", market: "Bodija Market", location: "Ibadan", timestamp: "2 hours ago", status: "verified" },
  { id: "s2", ingredient: "Rice", price: 1800, quantity: 1, unit: "cup (500g)", market: "Gbagi Market", location: "Ibadan", timestamp: "5 hours ago", status: "pending" },
  { id: "s3", ingredient: "Vegetable Oil", price: 1400, quantity: 1, unit: "bottle (1L)", market: "Shoprite", location: "Lagos", timestamp: "1 day ago", status: "verified" },
  { id: "s4", ingredient: "Eggs", price: 220, quantity: 3, unit: "pieces", market: "Campus Kiosk", location: "Ile-Ife", timestamp: "2 days ago", status: "pending" },
];

export default function CommunityPage() {
  const [submissions, setSubmissions] = useState<Submission[]>(SAMPLE_SUBMISSIONS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ingredient_id: "", price: "", quantity: "1", unit: "kg", market: "", location_id: "loc-ibadan" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/price-submissions", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price), quantity: Number(form.quantity) }),
      });
      if (res.ok) {
        const ing = DEMO_INGREDIENTS.find(i => i.id === form.ingredient_id);
        const loc = DEMO_LOCATIONS.find(l => l.id === form.location_id);
        setSubmissions(prev => [{ id: `new-${Date.now()}`, ingredient: ing?.name ?? form.ingredient_id, price: Number(form.price), quantity: Number(form.quantity), unit: form.unit, market: form.market, location: loc?.city ?? "", timestamp: "just now", status: "pending" }, ...prev]);
        setSubmitted(true); setShowForm(false);
        setForm({ ingredient_id: "", price: "", quantity: "1", unit: "kg", market: "", location_id: "loc-ibadan" });
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch { /* ignore */ }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-4xl mx-auto px-4">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-forest-green flex items-center gap-2"><Users className="w-7 h-7" />Community Prices</h1>
            <p className="text-charcoal/60 mt-1">Students reporting real market prices from across Nigeria.</p>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="bg-forest-green text-white px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-forest-green/90 transition-colors text-sm">
            <Plus className="w-4 h-4" />Report Price
          </button>
        </div>

        {submitted && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-5 flex items-center gap-2 text-green-700 text-sm">
            <CheckCircle className="w-5 h-5" /><strong>Thank you!</strong> Your price report has been submitted for review.
          </div>
        )}

        {/* Submission Form */}
        {showForm && (
          <div className="bg-white rounded-2xl border border-border p-6 mb-6">
            <h2 className="font-display font-bold text-lg text-charcoal mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-forest-green" />Report a Market Price</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-1 block">Ingredient *</label>
                  <select required value={form.ingredient_id} onChange={e => setForm(p => ({...p, ingredient_id: e.target.value}))}
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-green">
                    <option value="">Select ingredient…</option>
                    {DEMO_INGREDIENTS.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-1 block">Price (₦) *</label>
                  <input required type="number" min="1" value={form.price} onChange={e => setForm(p => ({...p, price: e.target.value}))} placeholder="e.g. 1500"
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-green" />
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-1 block">Quantity *</label>
                  <input required type="number" min="1" value={form.quantity} onChange={e => setForm(p => ({...p, quantity: e.target.value}))}
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-green" />
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-1 block">Unit *</label>
                  <select value={form.unit} onChange={e => setForm(p => ({...p, unit: e.target.value}))}
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-green">
                    {["kg","gram","litre","cup","piece","basket","paint","sachet","tin","pack","bunch","tuber","crate"].map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-1 block flex items-center gap-1"><MapPin className="w-3 h-3" />Location *</label>
                  <select required value={form.location_id} onChange={e => setForm(p => ({...p, location_id: e.target.value}))}
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-green">
                    {DEMO_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.city}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-1 block">Market / Vendor *</label>
                  <input required value={form.market} onChange={e => setForm(p => ({...p, market: e.target.value}))} placeholder="e.g. Bodija Market"
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-green" />
                </div>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-xs text-yellow-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />All submissions are reviewed before being marked as verified. Please only report prices you have personally observed.
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={loading}
                  className="flex-1 bg-forest-green text-white py-3 rounded-xl font-semibold hover:bg-forest-green/90 transition-colors disabled:opacity-60">
                  {loading ? "Submitting…" : "Submit Price Report"}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 rounded-xl bg-muted text-charcoal font-semibold hover:bg-forest-green/10 transition-colors">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Feed */}
        <h2 className="font-display font-bold text-lg text-charcoal mb-4">Recent Reports</h2>
        <div className="space-y-3">
          {submissions.map(s => (
            <div key={s.id} className="bg-white rounded-2xl border border-border p-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-charcoal">{s.ingredient}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${s.status === "verified" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {s.status === "verified" ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}{s.status}
                  </span>
                </div>
                <p className="text-xs text-charcoal/60">{s.quantity} {s.unit} · {s.market} · {s.location}</p>
                <p className="text-xs text-charcoal/40 flex items-center gap-1 mt-1"><Clock className="w-3 h-3" />{s.timestamp}</p>
              </div>
              <p className="font-bold text-forest-green text-xl">₦{s.price.toLocaleString()}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[{ value: `${submissions.length}+`, label: "Price Reports" }, { value: `${submissions.filter(s=>s.status==="verified").length}`, label: "Verified" }, { value: "5", label: "Cities" }].map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-border p-4 text-center">
              <p className="font-display font-bold text-2xl text-forest-green">{s.value}</p>
              <p className="text-xs text-charcoal/60 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
