import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  Download,
  Flame,
  Globe2,
  Layers,
  Leaf,
  MapPin,
  Power,
  Radio,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
  Thermometer,
  TrendingUp,
  Truck,
  Wind,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Modal from '@/components/Modal';
import { useCity } from '@/context/CityContext';
import { getPlacesForCity } from '@/constants/places';

export default function AdminGridPage() {
  const { city } = useCity();
  const cityPlaces = getPlacesForCity(city.id);

  const [tariffRate, setTariffRate] = useState(14);
  const [loadBalancing, setLoadBalancing] = useState(false);
  const [selectedStation, setSelectedStation] = useState(null);
  const [v2gActive, setV2gActive] = useState(false);

  const gridStations = useMemo(() => {
    const p = cityPlaces;
    const p0 = p[0]?.label?.split(',')[0] || `${city.name} Central`;
    const p1 = p[1]?.label?.split(',')[0] || `${city.name} Tech Park`;
    const p2 = p[2]?.label?.split(',')[0] || `${city.name} Airport Road`;
    const p3 = p[3]?.label?.split(',')[0] || `${city.name} Financial District`;

    return [
      {
        id: 'g-1',
        name: `Tata Power Ultra Hub - ${p1}`,
        location: p1,
        totalPlugs: 8,
        activePlugs: 6,
        capacityKw: 240,
        currentDrawKw: 187,
        loadPercent: 78,
        solarPoweredPercent: 45,
        energyDispensedKwh: 3420,
        status: 'Optimal Grid Sync',
        tariffPerKwh: 14,
        temperature: '38.4°C',
        frequency: '50.02 Hz',
        bays: [
          { bay: 1, vehicle: 'Tata Nexon EV Max', battery: 84, rate: '60 kW DC', eta: '8m left', status: 'Fast Charging' },
          { bay: 2, vehicle: 'MG ZS EV 2026', battery: 52, rate: '50 kW DC', eta: '22m left', status: 'Fast Charging' },
          { bay: 3, vehicle: 'Olectra EV Bus Fleet', battery: 91, rate: '120 kW Heavy DC', eta: '4m left', status: 'Finishing' },
          { bay: 4, vehicle: 'Hyundai Ioniq 5', battery: 34, rate: '100 kW Ultra Fast', eta: '15m left', status: 'Fast Charging' },
          { bay: 5, vehicle: 'Ather 450X Fleet Pilot', battery: 98, rate: '3.3 kW AC', eta: 'Top-up complete', status: 'Ready' },
          { bay: 6, vehicle: 'Ola S1 Pro Cab', battery: 64, rate: '3.3 kW AC', eta: '18m left', status: 'Fast Charging' },
          { bay: 7, vehicle: 'Empty Bay', battery: 0, rate: 'Up to 120 kW', eta: 'Ready to plug', status: 'Available' },
          { bay: 8, vehicle: 'Empty Bay', battery: 0, rate: 'Up to 120 kW', eta: 'Ready to plug', status: 'Available' },
        ],
      },
      {
        id: 'g-2',
        name: `Jio-bp Pulse Hub - ${p0}`,
        location: p0,
        totalPlugs: 12,
        activePlugs: 9,
        capacityKw: 360,
        currentDrawKw: 295,
        loadPercent: 82,
        solarPoweredPercent: 30,
        energyDispensedKwh: 5120,
        status: 'Peak Load Active',
        tariffPerKwh: 15,
        temperature: '41.2°C',
        frequency: '49.98 Hz',
        bays: [
          { bay: 1, vehicle: 'Mahindra XUV400', battery: 68, rate: '50 kW DC', eta: '14m left', status: 'Fast Charging' },
          { bay: 2, vehicle: 'Tata Tigor EV Fleet', battery: 45, rate: '30 kW DC', eta: '28m left', status: 'Fast Charging' },
          { bay: 3, vehicle: 'BYD Atto 3', battery: 77, rate: '80 kW DC', eta: '11m left', status: 'Fast Charging' },
          { bay: 4, vehicle: 'Switch Electric Bus', battery: 88, rate: '150 kW Heavy DC', eta: '6m left', status: 'Fast Charging' },
        ],
      },
      {
        id: 'g-3',
        name: `Ather Smart Grid - ${p3}`,
        location: p3,
        totalPlugs: 6,
        activePlugs: 2,
        capacityKw: 180,
        currentDrawKw: 63,
        loadPercent: 35,
        solarPoweredPercent: 65,
        energyDispensedKwh: 1890,
        status: 'Idle Ready (Solar Surplus)',
        tariffPerKwh: 13,
        temperature: '34.8°C',
        frequency: '50.04 Hz',
        bays: [
          { bay: 1, vehicle: 'Ather 450 Apex', battery: 92, rate: '3.3 kW Fast AC', eta: '3m left', status: 'Finishing' },
          { bay: 2, vehicle: 'Vida V1 Pro EV', battery: 41, rate: '3.3 kW Fast AC', eta: '35m left', status: 'Fast Charging' },
          { bay: 3, vehicle: 'Empty Bay', battery: 0, rate: 'Up to 60 kW', eta: 'Solar Surplus Ready', status: 'Available' },
          { bay: 4, vehicle: 'Empty Bay', battery: 0, rate: 'Up to 60 kW', eta: 'Solar Surplus Ready', status: 'Available' },
        ],
      },
      {
        id: 'g-4',
        name: `National EV Highway Hub - ${p2}`,
        location: p2,
        totalPlugs: 10,
        activePlugs: 7,
        capacityKw: 300,
        currentDrawKw: 216,
        loadPercent: 72,
        solarPoweredPercent: 50,
        energyDispensedKwh: 4200,
        status: 'Optimal Grid Sync',
        tariffPerKwh: 14,
        temperature: '37.1°C',
        frequency: '50.01 Hz',
        bays: [
          { bay: 1, vehicle: 'Kia EV6 GT', battery: 59, rate: '150 kW Ultra DC', eta: '9m left', status: 'Fast Charging' },
          { bay: 2, vehicle: 'Tata Tiago EV', battery: 80, rate: '30 kW DC', eta: '12m left', status: 'Fast Charging' },
          { bay: 3, vehicle: 'Volvo XC40 Recharge', battery: 42, rate: '100 kW DC', eta: '21m left', status: 'Fast Charging' },
        ],
      },
    ];
  }, [cityPlaces, city.name]);

  function balanceGridLoad() {
    setLoadBalancing(true);
    setTimeout(() => {
      setLoadBalancing(false);
      toast.success(`⚡ Smart Grid Rebalancing complete! Load distributed evenly across ${city.name} EV substations.`);
    }, 1200);
  }

  function handleTariffUpdate(e) {
    const val = Number(e.target.value);
    setTariffRate(val);
    toast.success(`Dynamic Fleet Tariff updated to ₹${val}/kWh across city.`);
  }

  function toggleV2G() {
    setV2gActive((prev) => {
      const next = !prev;
      if (next) {
        toast.success(`⚡ V2G Peak Shaving Enabled: 45 kW injected back to city grid from connected EV battery reserves!`, {
          icon: '⚡',
          duration: 5000,
        });
      } else {
        toast.success(`V2G discharge paused. Standard bidirectional charge mode restored.`);
      }
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-800 shadow-xs">
              <Zap className="h-5 w-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              City EV Energy Grid & Charging Manager
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Real-time substation power load, renewable solar generation, and smart tariff balancing for <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            className="text-xs bg-[#0F766E] hover:bg-[#0D655E] text-white shadow-md shadow-[#0F766E]/20 transition-all hover:scale-105 hover:shadow-lg cursor-pointer"
            loading={loadBalancing}
            onClick={balanceGridLoad}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-spin" />
            <span>Balance Substation Load</span>
          </Button>
        </div>
      </div>

      {/* 2. GRID POWER TELEMETRY CARDS WITH HOVER LIFTS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Live Grid Load</p>
          <p className="text-2xl font-black text-slate-950 mt-1 group-hover:text-[#0F766E] transition-colors">4.2 MW</p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">68% Substation Capacity</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-blue transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Active Fast Plugs</p>
          <p className="text-2xl font-black text-slate-950 mt-1 group-hover:text-blue-700 transition-colors">128 Plugs</p>
          <p className="text-[10px] text-[#0F766E] font-semibold mt-0.5">36 Hubs Connected</p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-2xs hover-glow-amber transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-slate-400 uppercase group-hover:text-slate-600 transition-colors">Solar Clean Power</p>
          <p className="text-2xl font-black text-emerald-700 mt-1 flex items-center gap-1 group-hover:scale-105 transition-transform origin-left">
            <Sun className="h-5 w-5 text-amber-500 animate-spin" />
            48.5%
          </p>
          <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Renewable Rooftop Solar</p>
        </div>

        <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/60 to-white p-4 shadow-2xs hover-glow-emerald transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md cursor-default group">
          <p className="text-[11px] font-bold text-emerald-800 uppercase flex items-center gap-1 group-hover:text-emerald-950 transition-colors">
            <Leaf className="h-3.5 w-3.5 text-emerald-600 group-hover:rotate-12 transition-transform" /> Clean Energy Sold
          </p>
          <p className="text-2xl font-black text-emerald-950 mt-1">14.6 MWh</p>
          <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Dispensed today</p>
        </div>
      </div>

      {/* 3. DYNAMIC TARIFF & PEAK SHAVING CONTROL SLIDER (HOVER LIFT) */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Zap className="h-4 w-4 text-[#0F766E]" />
              City-Wide Dynamic EV Tariff Balancer
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Adjust unit tariff based on grid peak-hour electricity demand to encourage off-peak EV charging.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-teal-50 border border-teal-200 px-4 py-2 text-xs font-bold text-teal-900 shrink-0 shadow-xs">
            <span>Current Base Tariff:</span>
            <span className="text-base font-black text-[#0F766E]">₹{tariffRate} / kWh</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-500">
            <span>Off-Peak (₹10/kWh)</span>
            <span className="text-slate-900 font-black bg-slate-100 px-3 py-1 rounded-xl">Active Slider: ₹{tariffRate}/kWh</span>
            <span>Peak Surge (₹20/kWh)</span>
          </div>

          <input
            type="range"
            min="10"
            max="20"
            step="1"
            value={tariffRate}
            onChange={handleTariffUpdate}
            className="w-full accent-[#0F766E] h-2.5 bg-slate-150 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* 4. CHARGING HUBS GRID CARDS (CLICKABLE FOR DEEP TELEMETRY MODAL) */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <BatteryCharging className="h-4 w-4 text-[#0F766E]" />
              Major Connected Charging Hubs ({gridStations.length})
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Click any hub card below to inspect live telemetry & connected vehicles</p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
            Grid Sync Active
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {gridStations.map((station) => (
            <div
              key={station.id}
              onClick={() => setSelectedStation(station)}
              className="rounded-2xl border-2 border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xl hover:-translate-y-1.5 hover:border-[#0F766E] transition-all duration-300 space-y-4 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0F766E] transition-colors flex items-center gap-1.5">
                      {station.name}
                      <span className="rounded-full bg-teal-100 text-[#0F766E] text-[9px] font-bold px-1.5 py-0.2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Inspect ➔
                      </span>
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">{station.status}</p>
                  </div>

                  <span className="rounded-md bg-teal-50 text-teal-800 text-[10px] font-black uppercase px-2 py-0.5 border border-teal-200">
                    {station.activePlugs}/{station.totalPlugs} Plugs Active
                  </span>
                </div>

                {/* Substation Load Bar */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-500">Substation Load ({station.capacityKw} kW)</span>
                    <span className="text-slate-900 font-black">{station.loadPercent}% ({station.currentDrawKw || Math.round(station.capacityKw * 0.75)} kW)</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        station.loadPercent > 80 ? 'bg-amber-500' : 'bg-teal-500'
                      }`}
                      style={{ width: `${station.loadPercent}%` }}
                    />
                  </div>
                </div>

                {/* Telemetry specs */}
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-3 border-t border-slate-100 mt-3">
                  <div className="p-2 rounded-xl bg-slate-50 group-hover:bg-slate-100/70 transition-colors">
                    <span className="text-slate-400 font-semibold text-[10px] uppercase">Solar Integration:</span>
                    <p className="font-extrabold text-amber-600 flex items-center gap-1 mt-0.5">
                      <Sun className="h-3 w-3" /> {station.solarPoweredPercent}% Solar
                    </p>
                  </div>

                  <div className="p-2 rounded-xl bg-slate-50 group-hover:bg-slate-100/70 transition-colors">
                    <span className="text-slate-400 font-semibold text-[10px] uppercase">Dispensed Today:</span>
                    <p className="font-extrabold text-slate-900 mt-0.5">
                      {station.energyDispensedKwh.toLocaleString()} kWh
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full text-xs font-bold py-2 transition-all group-hover:bg-[#0F766E] group-hover:text-white group-hover:border-[#0F766E]"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedStation(station);
                  }}
                >
                  <span>Open Deep Telemetry & Bays ({station.activePlugs} Connected)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. DEEP SUBSTATION TELEMETRY & LIVE CHARGING BAYS MODAL */}
      {selectedStation && (
        <Modal
          open={Boolean(selectedStation)}
          onClose={() => setSelectedStation(null)}
          title={`⚡ Substation Telemetry: ${selectedStation.name}`}
          className="max-w-2xl"
        >
          <div className="space-y-5 py-1">
            {/* Top Stat Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Total Draw</p>
                <p className="text-lg font-black text-slate-900 mt-0.5">
                  {selectedStation.currentDrawKw || 187} kW
                </p>
                <p className="text-[9px] text-slate-500">Max {selectedStation.capacityKw} kW</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Grid Frequency</p>
                <p className="text-lg font-black text-emerald-700 mt-0.5">
                  {selectedStation.frequency || '50.02 Hz'}
                </p>
                <p className="text-[9px] text-emerald-600">Stable Sync</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Inverter Temp</p>
                <p className="text-lg font-black text-slate-900 mt-0.5 flex items-center justify-center gap-1">
                  <Thermometer className="h-4 w-4 text-amber-500" />
                  {selectedStation.temperature || '38.4°C'}
                </p>
                <p className="text-[9px] text-slate-500">Cooling Normal</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Solar Share</p>
                <p className="text-lg font-black text-amber-600 mt-0.5 flex items-center justify-center gap-1">
                  <Sun className="h-4 w-4 text-amber-500" />
                  {selectedStation.solarPoweredPercent}%
                </p>
                <p className="text-[9px] text-amber-700 font-semibold">Renewable</p>
              </div>
            </div>

            {/* V2G (Vehicle-to-Grid) Interactive Control */}
            <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-teal-600 animate-ping" />
                  <p className="text-xs font-extrabold text-slate-900">Bidirectional V2G Peak Shaving</p>
                </div>
                <p className="text-[11px] text-slate-500">
                  Allow idle connected EVs to inject stored energy into the substation during surge hours for carbon credits.
                </p>
              </div>

              <button
                type="button"
                onClick={toggleV2G}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                  v2gActive
                    ? 'bg-emerald-700 text-white shadow-emerald-700/30'
                    : 'bg-white text-slate-800 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {v2gActive ? '⚡ V2G Active (Discharging 45 kW)' : 'Enable V2G Feed-In'}
              </button>
            </div>

            {/* Live Charging Bays List */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  Live Charging Bays ({selectedStation.bays?.length || selectedStation.totalPlugs} Plugs)
                </p>
                <span className="text-[11px] font-bold text-slate-400">
                  {selectedStation.activePlugs} Occupied • {selectedStation.totalPlugs - selectedStation.activePlugs} Free
                </span>
              </div>

              <div className="grid gap-2 max-h-[300px] overflow-y-auto pr-1">
                {(selectedStation.bays || []).map((b) => (
                  <div
                    key={b.bay}
                    className={`rounded-xl border p-3 flex items-center justify-between gap-3 text-xs transition-all ${
                      b.status === 'Available'
                        ? 'border-dashed border-slate-200 bg-slate-50/50 text-slate-400'
                        : 'border-slate-200/90 bg-white text-slate-800 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-7 w-7 rounded-lg font-black text-xs flex items-center justify-center ${
                          b.status === 'Available'
                            ? 'bg-slate-200 text-slate-500'
                            : 'bg-teal-100 text-[#0F766E]'
                        }`}
                      >
                        P{b.bay}
                      </span>
                      <div>
                        <p className={`font-bold ${b.status === 'Available' ? 'text-slate-400' : 'text-slate-900'}`}>
                          {b.vehicle}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {b.rate} • {b.eta}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {b.status === 'Available' ? (
                        <span className="rounded-md bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5">
                          Available
                        </span>
                      ) : (
                        <div className="space-y-0.5">
                          <span className="rounded-md bg-emerald-100 text-emerald-900 font-extrabold text-[10px] px-2 py-0.5">
                            ⚡ {b.battery}%
                          </span>
                          <p className="text-[9px] text-slate-400">{b.status}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="w-full text-xs font-bold"
                onClick={() => toast.success(`Inverter thermal diagnostic test passed with 100% efficiency!`)}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Run Inverter Diagnostic
              </Button>

              <Button
                type="button"
                className="w-full text-xs font-bold bg-[#0F766E] hover:bg-[#0D655E] text-white"
                onClick={() => setSelectedStation(null)}
              >
                Close Inspector
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
