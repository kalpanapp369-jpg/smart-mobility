import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BatteryCharging,
  Bot,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Coins,
  Compass,
  CreditCard,
  Download,
  ExternalLink,
  Flame,
  Globe2,
  Layers,
  Leaf,
  MapPin,
  MapPinned,
  MessageSquare,
  Navigation,
  QrCode,
  Radio,
  RotateCcw,
  Route,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Timer,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import LandingNavbar from '@/components/LandingNavbar';

export default function LandingPage() {
  // 1. Interactive Simulator State (Razorpay-style live product preview)
  const [activeTab, setActiveTab] = useState('commuter'); // 'commuter' | 'driver' | 'admin'
  const [selectedTransitMode, setSelectedTransitMode] = useState('metro');
  const [simulatingPayment, setSimulatingPayment] = useState(false);
  const [paidTicket, setPaidTicket] = useState(false);
  const [driverCashedOut, setDriverCashedOut] = useState(false);
  const [adminWaveActive, setAdminWaveActive] = useState(false);

  // 2. Interactive ROI / Eco Calculator State
  const [dailyKm, setDailyKm] = useState(25);

  const ecoCalculations = useMemo(() => {
    const monthlyKm = dailyKm * 24; // 24 working days
    const fuelCostPetrol = Math.round((monthlyKm / 14) * 105); // 14 km/l @ ₹105
    const evTransitCost = Math.round(monthlyKm * 1.8); // ₹1.8/km on EV/Metro
    const monthlySavings = fuelCostPetrol - evTransitCost;
    const co2SavedKg = Math.round(monthlyKm * 0.14); // 140g CO2 per km saved
    const treesEquivalent = (co2SavedKg / 20).toFixed(1);

    return {
      monthlySavings,
      annualSavings: monthlySavings * 12,
      co2SavedKg,
      treesEquivalent,
    };
  }, [dailyKm]);

  // 3. Interactive FAQ Accordion State
  const [expandedFaq, setExpandedFaq] = useState(0);

  const FAQS = [
    {
      q: 'How does RouteWise AI predict congestion before it occurs?',
      a: 'RouteWise AI utilizes Gemini 2.5 neural routing models combined with real-time IoT signal data from urban corridors to anticipate bottle-necks 30–45 minutes in advance, recommending departure time adjustments and alternative transit corridors.',
    },
    {
      q: 'Can drivers receive instant cashouts to UPI without transaction fees?',
      a: 'Yes! RouteWise integrates directly with instant UPI settlement gateways, enabling verified EV fleet pilots to withdraw their daily earnings directly to Google Pay, PhonePe, or Paytm with zero commission holdbacks.',
    },
    {
      q: 'How does the Smart City AI Green Wave signal control work?',
      a: 'Municipal transit authorities can synchronize traffic signals along key multi-modal corridors. Edge IoT controllers dynamically hold green lights for platoons of electric buses and EV shuttles, reducing commuter idling by up to 34%.',
    },
    {
      q: 'Is RouteWise available across multiple cities in India?',
      a: 'Yes! RouteWise is pre-configured with multi-modal maps, metro rail lines, and EV charging hubs for Hyderabad, Bengaluru, Mumbai, Delhi NCR, Chennai, and Pune.',
    },
  ];

  function handleSimulatePayment() {
    setSimulatingPayment(true);
    setTimeout(() => {
      setSimulatingPayment(false);
      setPaidTicket(true);
      toast.success('⚡ Razorpay Fast-Pass: ₹45 UPI Payment successful! Instant QR ticket generated.');
    }, 1000);
  }

  function handleDriverCashout() {
    setDriverCashedOut(true);
    toast.success('💸 Instant Payout: ₹1,480 transferred to driver UPI (charan@okhdfcbank)!');
  }

  function handleAdminWaveTrigger() {
    setAdminWaveActive(true);
    toast.success('🚦 AI Green Wave corridor activated across 42 junctions! Delay reduced by 28%.');
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-[#0F766E]/20 selection:text-[#0F766E]">
      
      {/* 1. RAZORPAY-STYLE FLOATING NAVBAR */}
      <LandingNavbar />

      {/* 2. HERO SECTION WITH RAZOR-SHARP TYPOGRAPHY & GRADIENT ACCENTS */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center overflow-hidden">
        
        {/* Ambient Gradient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-teal-100/60 via-emerald-50/40 to-transparent blur-3xl -z-10 pointer-events-none" />

        {/* Eyebrow Pill Badge (Razorpay / BuildFast style) */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-slate-900 text-white text-xs font-bold shadow-lg shadow-slate-900/10 mb-8 border border-slate-700 hover:scale-105 transition-transform cursor-default">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-teal-300 font-black">⚡ ROUTEWISE AI 2.5</span>
          <span className="text-slate-400">•</span>
          <span>Next-Gen Urban Mobility & Fleet OS</span>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        </div>

        {/* Hero Headline */}
        <h1 className="font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-slate-950 max-w-5xl mx-auto leading-[1.08]">
          The Complete Smart Mobility Suite for <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-[#0F766E] via-teal-600 to-emerald-600 bg-clip-text text-transparent">
            Cities, Fleets & Citizens.
          </span>
        </h1>

        {/* Hero Subheadline */}
        <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto mt-6 leading-relaxed font-normal">
          Accept zero congestion delays. Predict disruptions with Gemini 2.5 AI, compare multi-modal fares, automate EV charging, and control city traffic signals in one unified platform.
        </p>

        {/* Razorpay-style Dual Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={ROUTES.REGISTER}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#0F766E] hover:bg-[#0D655E] text-white font-black text-sm shadow-xl shadow-[#0F766E]/25 transition-all duration-200 hover:scale-105 active:scale-95 group"
          >
            <span>Launch Pilot / Get Started Free</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="#simulator"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-900 font-extrabold text-sm transition-all duration-200 hover:border-slate-300 shadow-xs hover:shadow-md"
          >
            <Radio className="h-4 w-4 text-[#0F766E] animate-pulse" />
            <span>Try Live Interactive Simulator</span>
          </a>
        </div>

        {/* Trust Points */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold text-slate-500">
          <span className="flex items-center gap-1.5 text-emerald-700">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Instant 2-Min Onboarding
          </span>
          <span className="flex items-center gap-1.5 text-emerald-700">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Zero Gateway Platform Fees
          </span>
          <span className="flex items-center gap-1.5 text-emerald-700">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 99.9% Grid Uptime SLA
          </span>
        </div>

        {/* 3. RAZORPAY-STYLE INTERACTIVE MOBILITY SIMULATOR (HERO PRODUCT WIDGET) */}
        <div id="simulator" className="mt-14 max-w-5xl mx-auto text-left">
          <div className="rounded-3xl border border-slate-200/90 bg-slate-950 text-white shadow-2xl overflow-hidden">
            
            {/* Terminal Header & Mode Switcher Tabs */}
            <div className="border-b border-slate-800 bg-slate-900/90 px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500" />
                <span className="h-3 w-3 rounded-full bg-amber-500" />
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="ml-2 text-xs font-bold text-slate-400">
                  RouteWise Interactive Live Terminal
                </span>
              </div>

              {/* 3 Interactive Tabs */}
              <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('commuter')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    activeTab === 'commuter' ? 'bg-[#0F766E] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🧭 Commuter Fast-Pass
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('driver')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    activeTab === 'driver' ? 'bg-[#0F766E] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🚗 Driver UPI Cashout
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('admin')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    activeTab === 'admin' ? 'bg-[#0F766E] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🛡️ AI City Traffic Wave
                </button>
              </div>
            </div>

            {/* Tab 1: Commuter Fast-Pass Checkout */}
            {activeTab === 'commuter' && (
              <div className="p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-teal-500/20 px-2.5 py-1 text-xs font-bold text-teal-300 border border-teal-500/30">
                    <Compass className="h-3.5 w-3.5" /> Multi-Modal Journey Booking
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Hitech City → Rajiv Gandhi Airport
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Select your preferred mode. Compare fares, estimated arrival times, and carbon offset in real-time.
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() => {
                        setSelectedTransitMode('metro');
                        setPaidTicket(false);
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        selectedTransitMode === 'metro'
                          ? 'border-[#0F766E] bg-[#0F766E]/20 text-white'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:bg-slate-900'
                      }`}
                    >
                      <p className="text-xs font-extrabold flex items-center justify-between">
                        <span>🚇 Metro Fast-Track</span>
                        <span className="text-[#2DD4BF] font-black">₹45</span>
                      </p>
                      <p className="text-[11px] mt-1 text-slate-400">32 mins • 0 min delay</p>
                    </div>

                    <div
                      onClick={() => {
                        setSelectedTransitMode('ev_cab');
                        setPaidTicket(false);
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        selectedTransitMode === 'ev_cab'
                          ? 'border-[#0F766E] bg-[#0F766E]/20 text-white'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:bg-slate-900'
                      }`}
                    >
                      <p className="text-xs font-extrabold flex items-center justify-between">
                        <span>🚕 Smart EV Cab</span>
                        <span className="text-[#2DD4BF] font-black">₹240</span>
                      </p>
                      <p className="text-[11px] mt-1 text-slate-400">28 mins • Door-to-Door</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={simulatingPayment || paidTicket}
                    onClick={handleSimulatePayment}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0F766E] to-teal-500 hover:from-[#0D655E] hover:to-teal-600 text-white font-black text-xs transition-all hover:scale-102 active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {simulatingPayment ? (
                      <span>Processing Razorpay Instant Gateway...</span>
                    ) : paidTicket ? (
                      <span className="flex items-center gap-1.5 text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" /> Fast-Pass Issued & Validated!
                      </span>
                    ) : (
                      <span>Simulate Razorpay Fast-Pass (Instant UPI) →</span>
                    )}
                  </button>
                </div>

                {/* Right Visual Ticket Preview */}
                <div className="md:col-span-5 rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4 text-center">
                  <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
                    <span className="font-bold">FAST-PASS TICKET</span>
                    <span className="font-mono text-teal-400">#RW-98402</span>
                  </div>

                  <div className="p-4 bg-white rounded-xl text-slate-950 inline-block shadow-lg">
                    <QrCode className="h-24 w-24 mx-auto text-slate-950" />
                    <p className="text-[9px] font-black mt-1 font-mono uppercase">SCAN AT METRO GATE</p>
                  </div>

                  <div className="text-xs text-slate-300 space-y-1">
                    <p className="font-bold text-white">Hitech City ➔ Airport Express</p>
                    <p className="text-[11px] text-emerald-400 font-semibold">● Live QR Verified by Razorpay</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Driver Instant UPI Cashout */}
            {activeTab === 'driver' && (
              <div className="p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-300 border border-amber-500/30">
                    <Coins className="h-3.5 w-3.5" /> Instant Pilot UPI Payouts
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Pilot Shift Balance: ₹1,480.00
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Zero hold periods. Pilots tap one button to transfer completed trip earnings directly to their bank account in 3 seconds.
                  </p>

                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Linked VPA:</span>
                      <span className="font-mono text-teal-400 font-bold">charan@okhdfcbank</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Completed Missions Today:</span>
                      <span className="text-white font-bold">6 Trips</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-800 pt-2 font-bold">
                      <span className="text-white">Net Receivable:</span>
                      <span className="text-emerald-400 text-sm">₹1,480.00</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleDriverCashout}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs transition-all hover:scale-102 active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {driverCashedOut ? (
                      <span className="flex items-center gap-1.5 text-emerald-200">
                        <CheckCircle2 className="h-4 w-4" /> ₹1,480 Deposited to Bank via UPI!
                      </span>
                    ) : (
                      <span>Simulate Instant UPI Cashout (₹1,480) →</span>
                    )}
                  </button>
                </div>

                <div className="md:col-span-5 rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3 text-left">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <Smartphone className="h-4 w-4" />
                    <span>UPI Gateway Telemetry</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 space-y-1">
                    <p className="text-teal-300">&gt; Txn ID: UPI/8492049102</p>
                    <p>&gt; Status: 200 SUCCESS</p>
                    <p>&gt; Latency: 420 ms</p>
                    <p className="text-emerald-400">&gt; Bank Ref: HDFC92019482</p>
                  </div>
                  <p className="text-[10px] text-slate-500 text-center">Protected with 256-bit bank-grade encryption</p>
                </div>
              </div>
            )}

            {/* Tab 3: Admin AI Green Wave Traffic Control */}
            {activeTab === 'admin' && (
              <div className="p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-teal-500/20 px-2.5 py-1 text-xs font-bold text-teal-300 border border-teal-500/30">
                    <Activity className="h-3.5 w-3.5" /> Edge Traffic IoT Synchronization
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Smart City AI Green Wave Optimization
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Dynamically clear corridor congestion. RouteWise signals communicate with connected EV fleets to prevent braking and idling.
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <p className="text-slate-400 text-[10px] uppercase font-bold">Synchronized Junctions</p>
                      <p className="text-lg font-black text-white mt-0.5">42 Hubs</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <p className="text-slate-400 text-[10px] uppercase font-bold">Delay Reduction</p>
                      <p className="text-lg font-black text-emerald-400 mt-0.5">-34% Wait Time</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdminWaveTrigger}
                    className="w-full py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D655E] text-white font-black text-xs transition-all hover:scale-102 active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {adminWaveActive ? (
                      <span className="flex items-center gap-1.5 text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" /> Green Wave Corridor Active Across City!
                      </span>
                    ) : (
                      <span>Synchronize 42 Intersections Now →</span>
                    )}
                  </button>
                </div>

                <div className="md:col-span-5 rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" /> Live Corridor Signals
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono">100% SYNC</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 text-xs">
                      <span className="text-slate-300">Tech Corridor Interchange</span>
                      <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981] animate-pulse" />
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 text-xs">
                      <span className="text-slate-300">Airport Toll Flyover</span>
                      <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981] animate-pulse" />
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 text-xs">
                      <span className="text-slate-300">Central Metro Station</span>
                      <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981] animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. REAL-TIME TICKER & METRICS BAR (RAZORPAY STYLE) */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-black text-slate-950">₹18,40,000+</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fares Settled</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-black text-emerald-700">98.1%</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Punctuality Score</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-black text-slate-950">37.7 Tons</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">CO₂ Abated</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-black text-teal-800">14+ Metros</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Transit Grids Active</p>
          </div>
        </div>
      </section>

      {/* 5. ECOSYSTEM SOCIAL PROOF STRIP */}
      <section id="ecosystem" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
          Powering Multi-Modal Infrastructure with Leading Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
          <span className="text-base font-black tracking-tighter text-slate-800">⚡ TATA POWER EV</span>
          <span className="text-base font-black tracking-tighter text-slate-800">🔋 ATHER ENERGY</span>
          <span className="text-base font-black tracking-tighter text-slate-800">🚇 METRO RAIL CORP</span>
          <span className="text-base font-black tracking-tighter text-slate-800">⛽ JIO-BP PULSE</span>
          <span className="text-base font-black tracking-tighter text-slate-800">🏛️ SMART CITIES MISSION</span>
        </div>
      </section>

      {/* 6. RAZORPAY-STYLE PRODUCT SUITE BENTO GRID (#products) */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-[#0F766E] bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Unified Product Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
            Engineered for Every Stakeholder in Modern Transit.
          </h2>
          <p className="text-sm text-slate-600">
            A single connected operating system that bridges passengers, EV fleet pilots, and municipal city commanders.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          
          {/* Card 1: Commuter Super-App */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-teal-100 text-[#0F766E] flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-black text-slate-950">
                Commuter Mobility Hub
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Smart trip planner with Gemini AI routing, fare comparison matrix across Metro, Buses, and EV Cabs, and carbon offset rewards.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0" /> Real-time Metro & Bus Timetables
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0" /> Instant QR Fast-Pass Ticketing
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0" /> AI Transit Copilot Chatbot
                </li>
              </ul>
            </div>

            <Link
              to={ROUTES.COMMUTER}
              className="inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-200 text-xs font-black text-slate-900 hover:text-[#0F766E] transition-all group-hover:translate-x-0.5"
            >
              <span>Explore Commuter Portal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 2: Driver & Pilot Cockpit */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-emerald flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                <Truck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-black text-slate-950">
                Driver & Pilot Cockpit
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mission dispatching, instant UPI earnings cashout, 2.4x surge demand heatmaps, and battery SOC charging hub reservations.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> 1-Click Instant UPI Bank Cashout
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> EV Fast Charger Reservation
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Roadside SOS & Battery Jumpstart
                </li>
              </ul>
            </div>

            <Link
              to={ROUTES.DRIVER}
              className="inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-xs font-black text-slate-900 hover:text-emerald-800 transition-all group-hover:translate-x-0.5"
            >
              <span>Explore Driver Cockpit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 3: Smart City Operations Console */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-blue flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-black text-slate-950">
                City Operations Console
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Adaptive AI green wave signal control, substation EV power grid balancing, 24-hr fleet dispatch charts, and live GPS radar.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" /> AI Green Wave Signal Controls
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" /> EV Grid Load & Tariff Balancer
                </li>
                <li className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" /> 1-Click Executive PDF Reports
                </li>
              </ul>
            </div>

            <Link
              to={ROUTES.ADMIN}
              className="inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-black text-slate-900 hover:text-blue-800 transition-all group-hover:translate-x-0.5"
            >
              <span>Explore Admin Command Center</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE ROI & CARBON ABATEMENT CALCULATOR (#calculator) */}
      <section id="calculator" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-teal-300 bg-teal-500/20 px-3 py-1 rounded-full border border-teal-500/30">
              Interactive Green ROI Calculator
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              See How Much You Save with Smart Mobility.
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Calculate your personal or fleet savings by switching from petrol commute to RouteWise Multi-Modal EV & Metro networks.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
            
            {/* Slider Controls */}
            <div className="md:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase">Your Daily Commute Distance</span>
                  <span className="text-xl font-black text-teal-400 bg-teal-500/10 px-3 py-1 rounded-xl border border-teal-500/30">
                    {dailyKm} km / day
                  </span>
                </div>

                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={dailyKm}
                  onChange={(e) => setDailyKm(Number(e.target.value))}
                  className="w-full accent-[#0F766E] h-2.5 bg-slate-800 rounded-lg cursor-pointer"
                />

                <div className="flex justify-between text-[11px] text-slate-500 font-bold">
                  <span>5 km (Short City Trip)</span>
                  <span>30 km (Standard Commute)</span>
                  <span>60 km (Long Range)</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 space-y-2">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-amber-400" /> RouteWise Optimization Formula
                </p>
                <p className="text-[11px] leading-relaxed">
                  Combines Metro Rail Express corridors + EV First/Last Mile Shuttles to eliminate costly fuel burn in start-stop traffic.
                </p>
              </div>
            </div>

            {/* Calculations Result Display */}
            <div className="md:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400">Monthly Pocket Savings</p>
                <p className="text-2xl sm:text-3xl font-black text-emerald-400">
                  ₹{ecoCalculations.monthlySavings.toLocaleString()}
                </p>
                <p className="text-[10px] text-slate-500">₹{ecoCalculations.annualSavings.toLocaleString()} / year saved</p>
              </div>

              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-1">
                <p className="text-[10px] uppercase font-bold text-slate-400">CO₂ Abated / Month</p>
                <p className="text-2xl sm:text-3xl font-black text-teal-300">
                  {ecoCalculations.co2SavedKg} kg
                </p>
                <p className="text-[10px] text-slate-500">Zero tailpipe smog</p>
              </div>

              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-1 col-span-2 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Equivalent Urban Trees Planted</p>
                  <p className="text-xl font-black text-white mt-0.5">
                    🌳 {ecoCalculations.treesEquivalent} Mature Trees / Month
                  </p>
                </div>
                <Link
                  to={ROUTES.REGISTER}
                  className="px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D655E] text-white text-xs font-black transition-all hover:scale-105 shadow-md"
                >
                  Start Saving →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMPARISON MATRIX: LEGACY MAPS VS ROUTEWISE (#comparison) */}
      <section id="comparison" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-[#0F766E] bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Why RouteWise AI
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
            Built for 2026 Urban Realities, Not 2010.
          </h2>
          <p className="text-sm text-slate-600">
            Compare RouteWise AI against traditional navigation and ride-hailing aggregators.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-900 font-black">
                <th className="p-4 sm:p-5">Capability / Feature</th>
                <th className="p-4 sm:p-5 text-slate-400">Legacy Maps (Google / Uber)</th>
                <th className="p-4 sm:p-5 bg-teal-50 text-[#0F766E] font-black">⚡ RouteWise AI Suite</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="p-4 sm:p-5 font-bold text-slate-950">Traffic Optimization</td>
                <td className="p-4 sm:p-5 text-slate-500">Reactive (re-routes after you get stuck)</td>
                <td className="p-4 sm:p-5 bg-teal-50/50 font-bold text-[#0F766E]">Predictive AI (predicts congestion 40 mins ahead)</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-slate-950">Multi-Modal Integration</td>
                <td className="p-4 sm:p-5 text-slate-500">Siloed (check Metro, Bus & Cabs separately)</td>
                <td className="p-4 sm:p-5 bg-teal-50/50 font-bold text-[#0F766E]">Unified 1-Ticket Pass across Metro + EV Cabs</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-slate-950">Driver Earnings Payout</td>
                <td className="p-4 sm:p-5 text-slate-500">Weekly holdback with 20–30% cuts</td>
                <td className="p-4 sm:p-5 bg-teal-50/50 font-bold text-[#0F766E]">Instant UPI cashout with 0% platform commission</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-slate-950">EV Battery Telemetry</td>
                <td className="p-4 sm:p-5 text-slate-500">None (standard distance only)</td>
                <td className="p-4 sm:p-5 bg-teal-50/50 font-bold text-[#0F766E]">Live SOC meter, Range prediction & Fast Charger reserve</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-slate-950">Smart City Signal Control</td>
                <td className="p-4 sm:p-5 text-slate-500">No municipal integration</td>
                <td className="p-4 sm:p-5 bg-teal-50/50 font-bold text-[#0F766E]">Adaptive AI Green Wave signal synchronization</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. TESTIMONIALS & PILOT STORIES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-[#0F766E] bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Verified User Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
              Loved by Commuters, Pilots & City Leaders.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4">
              <div className="flex text-amber-400 text-sm">★★★★★</div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "RouteWise AI has completely replaced my 3 separate transit apps. I take the Metro to Hitech city and book my last-mile EV shuttle in one single tap."
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-teal-100 text-[#0F766E] font-black flex items-center justify-center text-xs">
                  S
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-950">Swathi Reddy</p>
                  <p className="text-[10px] text-slate-400">Daily Tech Commuter, Hyderabad</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4">
              <div className="flex text-amber-400 text-sm">★★★★★</div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "The instant UPI cashout is a game changer for EV drivers. As soon as I finish my shift, ₹1,480 is in my bank without any platform deduction."
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-800 font-black flex items-center justify-center text-xs">
                  C
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-950">Charan Kumar</p>
                  <p className="text-[10px] text-slate-400">Tata Nexon EV Fleet Pilot</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4">
              <div className="flex text-amber-400 text-sm">★★★★★</div>
              <p className="text-xs text-slate-600 leading-relaxed italic">
                "The AI Green Wave signals and substation grid balancing gave our town planners live telemetry to cut peak-hour corridor idling by 34%."
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-800 font-black flex items-center justify-center text-xs">
                  V
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-950">Dr. Vikram Singhal</p>
                  <p className="text-[10px] text-slate-400">Smart City Mobility Advisor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Everything you need to know about RouteWise Smart Urban Mobility.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => setExpandedFaq(expandedFaq === idx ? -1 : idx)}
                className="w-full p-4 sm:p-5 text-left font-black text-xs sm:text-sm text-slate-950 flex items-center justify-between gap-4 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${
                    expandedFaq === idx ? 'rotate-180 text-[#0F766E]' : ''
                  }`}
                />
              </button>

              {expandedFaq === idx && (
                <div className="px-4 sm:px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 11. RAZORPAY-STYLE HIGH-CONVERTING FINAL CTA BANNER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-[#032B28] text-white p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center space-y-6">
          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-bold text-teal-300 border border-teal-500/30">
              <Sparkles className="h-3.5 w-3.5" /> Start Your Smart Mobility Journey Today
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Ready to Experience Zero-Delay Urban Transit?
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Join thousands of daily commuters, EV fleet pilots, and smart city operators powered by RouteWise AI.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to={ROUTES.REGISTER}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#0F766E] hover:bg-[#0D655E] text-white font-black text-sm shadow-xl shadow-[#0F766E]/30 transition-all hover:scale-105"
              >
                Create Free Account Now →
              </Link>
              <Link
                to={ROUTES.COMMUTER}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl border border-white/20 hover:bg-white/10 text-white font-extrabold text-sm transition-all"
              >
                Launch Commuter App
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. MODERN ENTERPRISE FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-xl bg-[#0F766E] text-white flex items-center justify-center font-bold">
                <MapPinned className="h-4 w-4" />
              </div>
              <span className="font-display font-black text-base text-slate-950">
                RouteWise<span className="text-[#0F766E]">.ai</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Next-generation smart city transit intelligence, EV fleet orchestration, and multi-modal route navigation.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-bold text-emerald-700 text-[11px]">All City Grids 100% Operational</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-slate-900 uppercase text-[10px] tracking-wider">Commuter</p>
            <ul className="space-y-1.5">
              <li><Link to={ROUTES.COMMUTER} className="hover:text-[#0F766E]">Dashboard</Link></li>
              <li><Link to={ROUTES.COMMUTER_PLAN} className="hover:text-[#0F766E]">Plan Trip</Link></li>
              <li><Link to={ROUTES.COMMUTER_FARES} className="hover:text-[#0F766E]">Fare Matrix</Link></li>
              <li><Link to={ROUTES.COMMUTER_ECO} className="hover:text-[#0F766E]">Eco Savings</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-slate-900 uppercase text-[10px] tracking-wider">Driver Fleet</p>
            <ul className="space-y-1.5">
              <li><Link to={ROUTES.DRIVER} className="hover:text-[#0F766E]">Pilot Cockpit</Link></li>
              <li><Link to={ROUTES.DRIVER_CHARGING} className="hover:text-[#0F766E]">EV Charging</Link></li>
              <li><Link to={ROUTES.DRIVER_EARNINGS} className="hover:text-[#0F766E]">UPI Payouts</Link></li>
              <li><Link to={ROUTES.DRIVER_SAFETY} className="hover:text-[#0F766E]">Safety SOS</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-slate-900 uppercase text-[10px] tracking-wider">Admin & Ops</p>
            <ul className="space-y-1.5">
              <li><Link to={ROUTES.ADMIN} className="hover:text-[#0F766E]">Operations Console</Link></li>
              <li><Link to={ROUTES.ADMIN_TRAFFIC} className="hover:text-[#0F766E]">Traffic Signals</Link></li>
              <li><Link to={ROUTES.ADMIN_GRID} className="hover:text-[#0F766E]">EV Grid Load</Link></li>
              <li><Link to={ROUTES.ADMIN_ANALYTICS} className="hover:text-[#0F766E]">Mobility Analytics</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 RouteWise AI Technologies Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-800 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-800 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-800 cursor-pointer">Security Compliance</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
