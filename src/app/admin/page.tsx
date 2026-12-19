"use client";
import { useState } from "react";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { Shield, CheckCircle, XCircle, Clock, TrendingUp } from "lucide-react";

const PENDING = [
  { id: "p1", ingredient: "Tomatoes", price: 1500, quantity: 1, unit: "paint", market: "Bodija", location: "Ibadan", submittedBy: "user1@uni.edu.ng", time: "2h ago" },
  { id: "p2", ingredient: "Rice", price: 1800, quantity: 1, unit: "cup", market: "Gbagi Market", location: "Ibadan", submittedBy: "user2@uni.edu.ng", time: "4h ago" },
  { id: "p3", ingredient: "Eggs", price: 220, quantity: 3, unit: "pieces", market: "Campus Kiosk", location: "Ile-Ife", submittedBy: "user3@uni.edu.ng", time: "6h ago" },
];

export default function AdminPage() {
  const [pending, setPending] = useState(PENDING);
  const [approved, setApproved] = useState<string[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);

  const approve = (id: string) => { setApproved(p => [...p, id]); setPending(p => p.filter(x => x.id !== id)); };
  const reject = (id: string) => { setRejected(p => [...p, id]); setPending(p => p.filter(x => x.id !== id)); };

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-4xl mx-auto px-4">
        <div className="mb-6 flex items-center gap-3">
          <Shield className="w-7 h-7 text-forest-green" />
          <div><h1 className="font-display text-2xl font-bold text-forest-green">Admin Moderation</h1>
          <p className="text-charcoal/60 text-sm">Review community price submissions</p></div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[{ label: "Pending", value: pending.length, icon: Clock, color: "text-yellow-600 bg-yellow-50" },
            { label: "Approved", value: approved.length, icon: CheckCircle, color: "text-green-600 bg-green-50" },
            { label: "Rejected", value: rejected.length, icon: XCircle, color: "text-red-600 bg-red-50" }].map(s => (
            <div key={s.label} className={`rounded-2xl border border-border p-4 text-center bg-white`}>
              <s.icon className={`w-6 h-6 mx-auto mb-1 ${s.color.split(" ")[0]}`} />
              <p className="font-bold text-2xl text-charcoal">{s.value}</p>
              <p className="text-xs text-charcoal/60">{s.label}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display font-bold text-lg text-charcoal mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-soft-orange" />Pending Reviews</h2>

        {pending.length === 0 ? (
          <div className="bg-white rounded-2xl border border-border p-10 text-center text-charcoal/50">
            <CheckCircle className="w-10 h-10 mx-auto mb-3 text-green-500" /><p className="font-medium">All caught up! No pending submissions.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pending.map(sub => (
              <div key={sub.id} className="bg-white rounded-2xl border border-border p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-charcoal">{sub.ingredient}</h3>
                    <p className="text-sm text-charcoal/60">{sub.quantity} {sub.unit} · {sub.market} · {sub.location}</p>
                    <p className="text-xs text-charcoal/40 mt-1">Submitted by {sub.submittedBy} · {sub.time}</p>
                  </div>
                  <p className="font-bold text-forest-green text-xl">₦{sub.price.toLocaleString()}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => approve(sub.id)} className="flex-1 bg-green-600 text-white py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-green-700 transition-colors">
                    <CheckCircle className="w-4 h-4" />Approve
                  </button>
                  <button onClick={() => reject(sub.id)} className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-600 transition-colors">
                    <XCircle className="w-4 h-4" />Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
