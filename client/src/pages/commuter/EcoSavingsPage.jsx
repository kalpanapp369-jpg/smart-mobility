import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Coins,
  Crown,
  Flame,
  Globe2,
  Leaf,
  Medal,
  Percent,
  ShieldCheck,
  Sparkles,
  Target,
  TreeDeciduous,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import { useCity } from '@/context/CityContext';
import { ROUTES } from '@/constants/routes';

export default function EcoSavingsPage() {
  const { city } = useCity();
  const navigate = useNavigate();

  const [tripsCompleted] = useState(24);
  const [co2SavedKg] = useState(48.6);
  const [treeEquivalent] = useState(2.4);
  const [streakDays] = useState(9);
  const [ecoCoins, setEcoCoins] = useState(380);
  const [rewardModalOpen, setRewardModalOpen] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);

  const badges = [
    {
      id: 'badge-1',
      title: 'Metro Pioneer',
      description: 'Completed 10+ electric rapid transit trips',
      icon: Zap,
      unlocked: true,
      rewardCoins: 50,
      color: 'bg-emerald-500 text-white',
    },
    {
      id: 'badge-2',
      title: 'Carbon Cutter',
      description: 'Saved over 25 kg of carbon emissions',
      icon: Leaf,
      unlocked: true,
      rewardCoins: 100,
      color: 'bg-teal-500 text-white',
    },
    {
      id: 'badge-3',
      title: 'Green Streak Master',
      description: 'Maintained 7 consecutive green commute days',
      icon: Flame,
      unlocked: true,
      rewardCoins: 75,
      color: 'bg-amber-500 text-white',
    },
    {
      id: 'badge-4',
      title: 'Eco Champion',
      description: 'Offset 100 kg CO₂ across smart metro corridors',
      icon: Trophy,
      unlocked: false,
      rewardCoins: 250,
      color: 'bg-slate-300 text-slate-500',
    },
  ];

  const rewards = [
    {
      id: 'rew-1',
      title: '₹50 Metro Transit Pass Voucher',
      cost: 200,
      code: 'METRO50-GREEN',
      description: 'Valid on all AFC smart gates across the active city network.',
    },
    {
      id: 'rew-2',
      title: '30 Mins Free e-Bike Ride',
      cost: 150,
      code: 'EBIKE-FREE30',
      description: 'Unlock any first-mile/last-mile feeder e-Bike at metro stations.',
    },
    {
      id: 'rew-3',
      title: 'Plant a Real Native Sapling',
      cost: 300,
      code: 'TREE-PLANT-GEO',
      description: 'We sponsor a tree planted in urban green corridors in your name.',
    },
  ];

  function handleRedeem(reward) {
    if (ecoCoins < reward.cost) {
      toast.error(`You need ${reward.cost - ecoCoins} more Eco-Coins to redeem this!`);
      return;
    }
    setEcoCoins((c) => c - reward.cost);
    setSelectedReward(reward);
    setRewardModalOpen(true);
    toast.success(`Redeemed ${reward.title}!`);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
              <Leaf className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Eco-Score & Carbon Offset Hub
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Gamified green commuter scoring, tree canopy impact, and sustainable transit rewards in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2 text-xs font-bold text-amber-900 shadow-2xs">
            <Coins className="h-4 w-4 text-amber-600" />
            <span>{ecoCoins} Eco-Coins Available</span>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME CARBON OFFSET HERO BANNER */}
      <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-[#064E3B] text-white p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)] relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500 opacity-20 blur-3xl" />

        <div className="relative z-10 grid gap-6 lg:grid-cols-12 items-center">
          
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30">
              <Crown className="h-3.5 w-3.5 text-amber-400" />
              <span>Gold Tier Eco-Hero • Top 5% in {city.name}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              You Have Offset {co2SavedKg} kg of CO₂!
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              By choosing electric rapid transit and e-bikes over private solo petrol vehicles, you have directly saved the equivalent of <b>{treeEquivalent} mature urban trees</b> absorbed over 1 full year.
            </p>

            {/* Progression Bar to Next Tier */}
            <div className="pt-2 space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300 font-bold">
                <span>Current: Gold Tier</span>
                <span className="text-emerald-400 font-black">51.4 kg left to Emerald Champion</span>
              </div>
              <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full" style={{ width: '48.6%' }} />
              </div>
            </div>
          </div>

          {/* 4 Stats Matrix */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
              <p className="text-[10px] uppercase font-bold text-slate-400">Green Trips</p>
              <p className="text-2xl font-black text-white mt-1">{tripsCompleted}</p>
              <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">100% Electric</p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
              <p className="text-[10px] uppercase font-bold text-slate-400">Active Streak</p>
              <p className="text-2xl font-black text-amber-400 mt-1">{streakDays} Days 🔥</p>
              <p className="text-[10px] text-slate-300 font-semibold mt-0.5">Record: 14 Days</p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
              <p className="text-[10px] uppercase font-bold text-slate-400">Trees Equivalent</p>
              <p className="text-2xl font-black text-emerald-400 mt-1">🌳 {treeEquivalent}</p>
              <p className="text-[10px] text-slate-300 font-semibold mt-0.5">Absorbed/yr</p>
            </div>

            <div className="rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/10">
              <p className="text-[10px] uppercase font-bold text-slate-400">City Rank</p>
              <p className="text-2xl font-black text-white mt-1">#4 Hub</p>
              <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">{city.name} Tech Zone</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. GAMIFIED BADGES & COMMUTE STREAK HEATMAP */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Badges Showcase (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-500" />
                Sustainability Badges & Milestones
              </h3>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                3 of 4 Unlocked
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {badges.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.id}
                    className={`rounded-2xl border p-4 transition-all duration-200 ${
                      b.unlocked
                        ? 'border-slate-200/90 bg-slate-50/50 hover:bg-white hover:shadow-md'
                        : 'border-slate-200/60 bg-slate-50/20 opacity-60'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${b.color} font-bold shadow-2xs`}>
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-extrabold text-slate-900">{b.title}</h4>
                          {b.unlocked && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">{b.description}</p>
                        <span className="inline-block mt-2 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                          +{b.rewardCoins} Eco-Coins
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Eco-Coin Rewards Shop (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Coins className="h-4 w-4 text-amber-500" />
                Redeem Eco-Coins
              </h3>
              <span className="text-xs font-extrabold text-slate-700">
                Wallet: {ecoCoins} Coins
              </span>
            </div>

            <div className="space-y-3">
              {rewards.map((rew) => (
                <div
                  key={rew.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2 hover:bg-white transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">{rew.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">{rew.description}</p>
                    </div>
                    <span className="text-xs font-black text-amber-800 bg-amber-100 px-2 py-1 rounded-lg border border-amber-200 shrink-0">
                      {rew.cost} Coins
                    </span>
                  </div>

                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full text-xs font-bold py-1.5"
                    onClick={() => handleRedeem(rew)}
                  >
                    <span>Redeem Voucher</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. REDEEM MODAL */}
      {rewardModalOpen && selectedReward && (
        <Modal
          open={rewardModalOpen}
          onClose={() => setRewardModalOpen(false)}
          title="Eco-Reward Voucher Unlocked!"
        >
          <div className="text-center space-y-4 py-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-800">
              <Sparkles className="h-8 w-8" />
            </div>

            <div>
              <h4 className="text-lg font-black text-slate-900">{selectedReward.title}</h4>
              <p className="text-xs text-slate-500 mt-1">{selectedReward.description}</p>
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-4 font-mono font-black text-sm tracking-widest border border-slate-700">
              {selectedReward.code}
            </div>

            <p className="text-[11px] text-slate-400">
              Show this code at transit ticket counters or enter in the mobile app.
            </p>

            <Button
              type="button"
              className="w-full"
              onClick={() => setRewardModalOpen(false)}
            >
              Done / Add to Wallet
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
