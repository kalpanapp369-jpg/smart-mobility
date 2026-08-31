import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Bike,
  CheckCircle2,
  Clock,
  Compass,
  CreditCard,
  ExternalLink,
  MapPin,
  QrCode,
  Radio,
  Search,
  Share2,
  Shield,
  Sparkles,
  TrainFront,
  Users,
  X,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import { useCity } from '@/context/CityContext';
import { ROUTES } from '@/constants/routes';

// Deterministic unique real-time telemetry per station
function getStationTelemetry(stationName = '') {
  let hash = 0;
  for (let i = 0; i < stationName.length; i++) {
    hash = (hash << 5) - hash + stationName.charCodeAt(i);
    hash |= 0;
  }
  const posHash = Math.abs(hash);

  const p1Train1 = 100 + ((posHash % 35) * 2) + 1;
  const p1Train2 = p1Train1 + 2;
  const p1Train3 = p1Train2 + 2;

  const p1Eta1 = (posHash % 4) + 1;
  const p1Sec1 = (posHash * 7) % 60;
  const p1Eta2 = p1Eta1 + 4;
  const p1Eta3 = p1Eta2 + 5;

  const p2Train1 = 200 + ((posHash % 35) * 2) + 2;
  const p2Train2 = p2Train1 + 2;
  const p2Train3 = p2Train2 + 2;

  const p2Eta1 = ((posHash * 3) % 4) + 2;
  const p2Sec1 = (posHash * 11) % 60;
  const p2Eta2 = p2Eta1 + 5;
  const p2Eta3 = p2Eta2 + 6;

  const p1CrowdPct = 20 + (posHash % 55);
  const p2CrowdPct = 25 + ((posHash * 5) % 50);

  const eBikesCount = 8 + (posHash % 24);
  const parkingSlots = 14 + (posHash % 58);
  const fareToken = 20 + (posHash % 30);

  return {
    p1Train1: `Train ${p1Train1} (AC)`,
    p1Time1: `${p1Eta1}m ${p1Sec1}s`,
    p1Train2: `Train ${p1Train2} (AC)`,
    p1Time2: `${p1Eta2}m 00s`,
    p1Train3: `Train ${p1Train3} (AC)`,
    p1Time3: `${p1Eta3}m 30s`,
    p1CrowdPct,
    p1CrowdStatus: p1CrowdPct < 40 ? `🟢 Low Crowding (${p1CrowdPct}%)` : p1CrowdPct < 65 ? `🟡 Moderate (${p1CrowdPct}%)` : `🔴 Peak Crowding (${p1CrowdPct}%)`,
    p1CrowdBadge: p1CrowdPct < 40 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : p1CrowdPct < 65 ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-rose-700 bg-rose-50 border-rose-200',

    p2Train1: `Train ${p2Train1} (AC)`,
    p2Time1: `${p2Eta1}m ${p2Sec1}s`,
    p2Train2: `Train ${p2Train2} (AC)`,
    p2Time2: `${p2Eta2}m 15s`,
    p2Train3: `Train ${p2Train3} (AC)`,
    p2Time3: `${p2Eta3}m 00s`,
    p2CrowdPct,
    p2CrowdStatus: p2CrowdPct < 40 ? `🟢 Low Crowding (${p2CrowdPct}%)` : p2CrowdPct < 65 ? `🟡 Moderate (${p2CrowdPct}%)` : `🔴 Peak Crowding (${p2CrowdPct}%)`,
    p2CrowdBadge: p2CrowdPct < 40 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : p2CrowdPct < 65 ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-rose-700 bg-rose-50 border-rose-200',

    eBikesCount,
    parkingSlots,
    fareToken,
  };
}

export default function MetroTransitPage() {
  const { city } = useCity();
  const navigate = useNavigate();

  const [selectedLineId, setSelectedLineId] = useState(city.metroLines[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Active line
  const activeLine = city.metroLines.find((l) => l.id === selectedLineId) || city.metroLines[0];
  const [selectedStation, setSelectedStation] = useState(activeLine.stations[0] || 'HITEC City');

  // QR Ticket Simulation Modal
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [activeTicket, setActiveTicket] = useState(null);

  // Dynamic Station Telemetry computed from selectedStation
  const stnTelemetry = useMemo(() => getStationTelemetry(selectedStation), [selectedStation]);

  // Filter stations
  const filteredStations = (activeLine?.stations || []).filter((station) =>
    station.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleGenerateQr(stationName) {
    const token = 'RW-' + Math.random().toString(36).substring(2, 9).toUpperCase();
    setActiveTicket({
      station: stationName,
      line: activeLine.name,
      token,
      fare: stnTelemetry.fareToken,
      validMinutes: 120,
      timestamp: new Date().toLocaleTimeString(),
    });
    setQrModalOpen(true);
    toast.success(`Smart QR Ticket generated for ${stationName}!`);
  }

  function handleUnlockBike(stationName) {
    toast.success(`e-Bike Feeder #EB-${(selectedStation.length * 7) % 90 + 10} unlocked at ${stationName} Hub! 15 min free ride active.`);
  }

  function handlePlanFromStation(stationName) {
    toast.success(`Setting Origin to ${stationName} in Plan Trip!`);
    navigate(ROUTES.COMMUTER_PLAN);
  }

  const terminals = activeLine.terminals.split('↔').map((t) => t.trim());
  const terminalA = terminals[0] || 'Terminal 1';
  const terminalB = terminals[1] || 'Terminal 2';

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
              <TrainFront className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              {city.name} Metro Rail Timetables & Live Board
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time train arrival countdowns, platform crowding telemetry, and instant QR smart tokens in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200/80 px-4 py-2 text-xs font-bold text-emerald-800 shadow-2xs">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span>All Lines Running on High Frequency</span>
        </div>
      </div>

      {/* 2. METRO LINE SELECTOR PILLS */}
      <div className="flex flex-wrap gap-2.5">
        {city.metroLines.map((line) => {
          const isSelected = line.id === activeLine.id;
          return (
            <button
              key={line.id}
              type="button"
              onClick={() => {
                setSelectedLineId(line.id);
                setSelectedStation(line.stations[0] || '');
              }}
              className={`flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-md scale-102'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: line.color }} />
              <span>{line.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {line.stationsCount} Stations
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. LINE OVERVIEW HERO BANNER */}
      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] relative overflow-hidden">
        {/* Ambient Glow */}
        <div
          className="absolute -right-12 -top-12 h-56 w-56 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: activeLine.color }}
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: activeLine.color }} />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{city.name} Metro Network</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">{activeLine.name}</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
              Corridor Terminals: <b>{activeLine.terminals}</b>
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md px-4 py-2.5 border border-white/10">
              <p className="text-slate-400 text-[10px] uppercase font-bold">Peak Frequency</p>
              <p className="text-base font-black text-white mt-0.5">{activeLine.frequency}</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-md px-4 py-2.5 border border-white/10">
              <p className="text-slate-400 text-[10px] uppercase font-bold">First Train</p>
              <p className="text-base font-black text-white mt-0.5">{activeLine.firstTrain}</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-md px-4 py-2.5 border border-white/10">
              <p className="text-slate-400 text-[10px] uppercase font-bold">Last Train</p>
              <p className="text-base font-black text-white mt-0.5">{activeLine.lastTrain}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. DIGITAL DEPARTURE BOARD & INTERACTIVE STATION DETAILS */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Digital Station Departure Countdown Board (Left 6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            
            {/* Search Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Radio className="h-4 w-4 text-[#0F766E] animate-pulse" />
                  Live Station Departure Ticker
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Click any station to view unique platform arrivals</p>
              </div>

              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter stations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-8 pr-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Stations List with Click Trigger */}
            <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
              {filteredStations.map((station, index) => {
                const isInterchange = station.toLowerCase().includes('interchange') || station.toLowerCase().includes('junction');
                const uniqueTelem = getStationTelemetry(station);
                const isSelected = selectedStation === station;

                return (
                  <div
                    key={station}
                    onClick={() => {
                      setSelectedStation(station);
                      toast.success(`Viewing live departures for ${station}`);
                    }}
                    className={`rounded-2xl border p-4 transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group ${
                      isSelected
                        ? 'border-[#0F766E] bg-[#D1F4F0]/40 shadow-md shadow-[#0F766E]/15 scale-102 ring-2 ring-[#0F766E]/30'
                        : 'border-slate-200/90 bg-white hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                        isSelected ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {index + 1}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                            {station}
                          </p>
                          {isInterchange && (
                            <span className="rounded-md bg-amber-100 text-amber-900 px-1.5 py-0.5 text-[9px] font-black border border-amber-200">
                              ⚡ Interchange
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {uniqueTelem.parkingSlots} free spots • {uniqueTelem.eBikesCount} e-Bikes
                        </p>
                      </div>
                    </div>

                    {/* Live Platform Countdown Badges */}
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <div className="rounded-xl bg-slate-900 text-white px-3 py-1.5 text-center shadow-2xs">
                        <p className="text-[8px] uppercase font-bold text-slate-400 leading-none">Next Train</p>
                        <p className="text-xs font-black text-emerald-400 mt-0.5">{uniqueTelem.p1Time1}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Station Live Hub Inspector (Right 6 Cols) */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-5">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#0F766E] uppercase tracking-wider bg-[#D1F4F0] px-2.5 py-0.5 rounded-md border border-[#0F766E]/20">
                  Live Station Dispatch
                </span>
                <h3 className="text-xl font-black text-slate-950 mt-1.5">
                  {selectedStation}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeLine.name} • Dual-Platform Grade Separated Hub
                </p>
              </div>

              <span className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
            </div>

            {/* Live Track Arrivals (Platform 1 & Platform 2) */}
            <div className="space-y-3">
              <p className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#0F766E]" />
                Upcoming Platform Departures:
              </p>

              {/* Platform 1 (Toward Terminal A) */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-indigo-600 text-white font-black text-[10px] px-2 py-0.5">
                      Platform 1
                    </span>
                    <span className="text-xs font-bold text-slate-800">Toward {terminalA}</span>
                  </div>
                  <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-md ${stnTelemetry.p1CrowdBadge}`}>
                    {stnTelemetry.p1CrowdStatus}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-white border border-slate-200 p-2">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{stnTelemetry.p1Train1}</p>
                    <p className="text-sm font-black text-slate-950 mt-0.5">{stnTelemetry.p1Time1}</p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{stnTelemetry.p1Train2}</p>
                    <p className="text-sm font-black text-slate-950 mt-0.5">{stnTelemetry.p1Time2}</p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{stnTelemetry.p1Train3}</p>
                    <p className="text-sm font-black text-slate-950 mt-0.5">{stnTelemetry.p1Time3}</p>
                  </div>
                </div>
              </div>

              {/* Platform 2 (Toward Terminal B) */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-purple-600 text-white font-black text-[10px] px-2 py-0.5">
                      Platform 2
                    </span>
                    <span className="text-xs font-bold text-slate-800">Toward {terminalB}</span>
                  </div>
                  <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-md ${stnTelemetry.p2CrowdBadge}`}>
                    {stnTelemetry.p2CrowdStatus}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-white border border-slate-200 p-2">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{stnTelemetry.p2Train1}</p>
                    <p className="text-sm font-black text-slate-950 mt-0.5">{stnTelemetry.p2Time1}</p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{stnTelemetry.p2Train2}</p>
                    <p className="text-sm font-black text-slate-950 mt-0.5">{stnTelemetry.p2Time2}</p>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{stnTelemetry.p2Train3}</p>
                    <p className="text-sm font-black text-slate-950 mt-0.5">{stnTelemetry.p2Time3}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Feeder & Amenities Hub */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                <p className="text-[10px] font-bold text-slate-400 uppercase">First-Mile Feeder</p>
                <p className="text-xs font-black text-slate-900 mt-1 flex items-center gap-1">
                  <Bike className="h-4 w-4 text-[#0F766E]" />
                  {stnTelemetry.eBikesCount} e-Bikes Ready
                </p>
                <button
                  type="button"
                  onClick={() => handleUnlockBike(selectedStation)}
                  className="mt-2 text-[10px] font-bold text-[#0F766E] hover:underline"
                >
                  ⚡ Unlock e-Bike Feeder →
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Smart Parking</p>
                <p className="text-xs font-black text-slate-900 mt-1">
                  🅿️ {stnTelemetry.parkingSlots} Free Slots
                </p>
                <p className="text-[10px] text-slate-400 mt-1">Multi-level automated bay</p>
              </div>
            </div>

            {/* Dual Actions: QR Pass & Route Planner */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={() => handleGenerateQr(selectedStation)}
              >
                <QrCode className="h-4 w-4" />
                <span>Get Smart QR Pass (₹{stnTelemetry.fareToken})</span>
              </Button>

              <Button
                type="button"
                className="w-full sm:flex-1"
                onClick={() => handlePlanFromStation(selectedStation)}
              >
                <span>Plan Route from this Station</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 5. INTERACTIVE SMART QR TICKET MODAL */}
      {qrModalOpen && activeTicket && (
        <Modal
          open={qrModalOpen}
          onClose={() => setQrModalOpen(false)}
          title="Digital Metro Smart QR Pass"
        >
          <div className="text-center space-y-4 py-2">
            <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-3xl bg-slate-900 p-4 shadow-xl border-4 border-[#0F766E]">
              {/* Simulated Holographic High-Tech QR Pattern */}
              <div className="h-full w-full bg-white rounded-2xl p-3 flex flex-col items-center justify-center">
                <QrCode className="h-28 w-28 text-slate-950" />
                <p className="text-[10px] font-mono font-black text-slate-800 tracking-widest mt-1">
                  {activeTicket.token}
                </p>
              </div>
            </div>

            <div>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-extrabold border border-emerald-200">
                ✓ Valid for Gate Entry
              </span>
              <h4 className="text-lg font-black text-slate-900 mt-2">{activeTicket.station}</h4>
              <p className="text-xs text-slate-500">{activeTicket.line} • Smart Token: ₹{activeTicket.fare}</p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-600 border border-slate-200/80 flex items-center justify-between">
              <span>Scan at AFC Gate Readers</span>
              <span className="font-bold text-slate-900">Valid for {activeTicket.validMinutes} mins</span>
            </div>

            <Button
              type="button"
              className="w-full"
              onClick={() => {
                setQrModalOpen(false);
                toast.success('Gate pass saved to wallet!');
              }}
            >
              Done / Add to Wallet
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
