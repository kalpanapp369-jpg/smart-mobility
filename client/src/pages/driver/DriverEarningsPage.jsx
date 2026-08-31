import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Coins,
  CreditCard,
  DollarSign,
  Download,
  Flame,
  Info,
  Layers,
  Leaf,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import { useCity } from '@/context/CityContext';

export default function DriverEarningsPage() {
  const { city } = useCity();

  const [availableBalance, setAvailableBalance] = useState(1480);
  const [cashoutModalOpen, setCashoutModalOpen] = useState(false);
  const [cashoutSuccess, setCashoutSuccess] = useState(false);
  const [upiId, setUpiId] = useState('driver.pilot@okhdfcbank');

  const weeklyBreakdown = [
    { day: 'Mon', trips: 8, amount: 1820 },
    { day: 'Tue', trips: 7, amount: 1640 },
    { day: 'Wed', trips: 9, amount: 2150 },
    { day: 'Thu', trips: 6, amount: 1480 },
    { day: 'Fri', trips: 11, amount: 2680 },
    { day: 'Sat', trips: 12, amount: 2940 },
    { day: 'Sun', trips: 10, amount: 2420 },
  ];

  const totalWeekly = weeklyBreakdown.reduce((acc, curr) => acc + curr.amount, 0);

  function handleInstantCashout() {
    if (availableBalance <= 0) {
      toast.error('No balance available for cashout');
      return;
    }
    setCashoutSuccess(true);
    toast.success(`₹${availableBalance} successfully transferred to ${upiId}!`);
    setTimeout(() => {
      setAvailableBalance(0);
      setCashoutModalOpen(false);
      setCashoutSuccess(false);
    }, 1800);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
              <Coins className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Driver Earnings & Instant Cashout
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time daily payouts, trip bonuses, and green fleet incentives in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            className="text-xs"
            onClick={() => setCashoutModalOpen(true)}
            disabled={availableBalance === 0}
          >
            <Wallet className="h-4 w-4" />
            <span>Instant Cashout to UPI (₹{availableBalance})</span>
          </Button>
        </div>
      </div>

      {/* 2. REAL-TIME EARNINGS HERO BANNER */}
      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-850 text-white p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)] relative overflow-hidden">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500 opacity-20 blur-3xl" />

        <div className="relative z-10 grid gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-xl border border-emerald-500/30">
              ⚡ Instant Payout Eligible
            </span>
            <p className="text-xs text-slate-400 font-bold mt-2">Available Balance</p>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl sm:text-5xl font-black text-white">₹{availableBalance}</span>
              <span className="text-xs text-emerald-400 font-semibold">0% Transfer Fee</span>
            </div>
            <p className="text-xs text-slate-300">
              Linked Account: <b>{upiId}</b> (Instant IMPS Transfer)
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
              <p className="text-[10px] uppercase font-bold text-slate-400">Week-to-Date</p>
              <p className="text-xl font-black text-white mt-1">₹{totalWeekly}</p>
              <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">+18% vs last wk</p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
              <p className="text-[10px] uppercase font-bold text-slate-400">Surge Bonuses</p>
              <p className="text-xl font-black text-amber-400 mt-1">₹680</p>
              <p className="text-[10px] text-slate-300 font-semibold mt-0.5">Peak hour trips</p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
              <p className="text-[10px] uppercase font-bold text-slate-400">Green Subsidy</p>
              <p className="text-xl font-black text-emerald-400 mt-1">₹450</p>
              <p className="text-[10px] text-slate-300 font-semibold mt-0.5">EV Fleet Partner</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. WEEKLY PERFORMANCE BAR CHART */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#0F766E]" />
            <h2 className="text-sm font-black text-slate-900">
              Weekly Earnings Activity
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-500">
            Total Completed: 63 Trips
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 sm:gap-4 pt-2 text-center">
          {weeklyBreakdown.map((item) => {
            const maxAmt = 3000;
            const heightPct = Math.round((item.amount / maxAmt) * 100);
            return (
              <div key={item.day} className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-black text-slate-900">₹{item.amount}</span>
                <div className="h-36 w-full max-w-[48px] bg-slate-100 rounded-2xl overflow-hidden flex flex-col justify-end p-1">
                  <div
                    className="w-full bg-gradient-to-t from-[#0F766E] to-teal-400 rounded-xl transition-all duration-500"
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-slate-600">{item.day}</span>
                <span className="text-[10px] text-slate-400">{item.trips} rides</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. INSTANT CASHOUT MODAL */}
      {cashoutModalOpen && (
        <Modal
          open={cashoutModalOpen}
          onClose={() => setCashoutModalOpen(false)}
          title="Instant Payout to UPI / Bank"
        >
          <div className="space-y-4 py-2 text-xs">
            <div className="rounded-2xl bg-[#D1F4F0]/40 p-4 border border-[#0F766E]/20 text-center space-y-1">
              <p className="text-[11px] font-bold text-[#0F766E] uppercase">Total Transfer Amount</p>
              <h3 className="text-3xl font-black text-slate-950">₹{availableBalance}</h3>
              <p className="text-[11px] text-slate-500">Instant Settlement (0% Platform Deductions)</p>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Linked UPI ID / VPA
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              />
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Verified with National Automated Clearing House (NACH)</span>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="secondary"
                className="w-1/2"
                onClick={() => setCashoutModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="w-1/2"
                onClick={handleInstantCashout}
              >
                Confirm & Transfer ₹{availableBalance}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
