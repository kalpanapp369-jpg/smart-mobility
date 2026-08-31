import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartHandshake,
  LifeBuoy,
  MapPin,
  MessageSquare,
  Phone,
  PhoneCall,
  Radio,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import { useCity } from '@/context/CityContext';

export default function DriverSafetyPage() {
  const { city } = useCity();

  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [roadsideModalOpen, setRoadsideModalOpen] = useState(false);
  const [activeAssistance, setActiveAssistance] = useState(null);

  function triggerSos() {
    setSosModalOpen(true);
    toast.success('🚨 Emergency SOS Beacon Broadcasted to Police (112) & Fleet Control Center!', {
      duration: 5000,
      icon: '🚨',
    });
  }

  function handleRoadsideRequest(type, etaMins) {
    setActiveAssistance({ type, etaMins });
    setRoadsideModalOpen(true);
    toast.success(`⚡ ${type} dispatched! ETA: ${etaMins} mins to your GPS position.`, {
      icon: '🚛',
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Driver Safety & Roadside SOS Toolkit
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            24/7 dedicated fleet safety, emergency SOS, and roadside breakdown dispatch for <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-bold text-emerald-800 shadow-2xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Fleet Safety Shield 100% Active</span>
        </div>
      </div>

      {/* 2. EMERGENCY SOS HERO CARD */}
      <div className="rounded-3xl border border-rose-200 bg-gradient-to-r from-rose-950 via-slate-900 to-slate-900 text-white p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)] relative overflow-hidden">
        {/* Glow */}
        <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-rose-600 opacity-20 blur-3xl" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-300 border border-rose-500/30">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />
              Emergency Response Unit
            </span>
            <h2 className="text-2xl font-black tracking-tight">Need Immediate Police or Medical Help?</h2>
            <p className="text-xs text-slate-300 max-w-xl">
              Triggering the SOS button instantly streams your vehicle's live GPS telemetry, cabin audio, and battery telemetry to the <b>{city.name} Emergency Operations Center</b>.
            </p>
          </div>

          <button
            type="button"
            onClick={triggerSos}
            className="rounded-3xl bg-rose-600 hover:bg-rose-500 text-white px-6 py-4 text-sm font-black transition-all hover:scale-105 shadow-xl shadow-rose-600/30 flex items-center gap-2 shrink-0 border-2 border-rose-400/30 cursor-pointer"
          >
            <PhoneCall className="h-5 w-5 animate-bounce" />
            <span>TRIGGER FLEET SOS</span>
          </button>
        </div>
      </div>

      {/* 3. ROADSIDE ASSISTANCE DISPATCH CARDS */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <LifeBuoy className="h-4 w-4 text-[#0F766E]" />
            Instant Roadside Assistance Dispatch
          </h3>
          <span className="text-[11px] font-bold text-slate-400">
            Average ETA: 12-18 mins in {city.name}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {/* Flat Tire */}
          <div className="rounded-2xl border border-slate-200 p-5 space-y-3 hover:bg-slate-50 transition-all">
            <div className="flex items-center gap-2.5">
              <span className="p-2.5 rounded-xl bg-amber-100 text-amber-800 text-base font-bold">🛞</span>
              <div>
                <h4 className="text-xs font-black text-slate-900">Flat Tire / Puncture</h4>
                <p className="text-[10px] text-slate-400 font-semibold">ETA: ~12 Mins</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Mobile puncture repair unit dispatched with portable air compressor and hydraulic jack.
            </p>
            <Button
              type="button"
              variant="secondary"
              className="w-full text-xs font-bold py-2"
              onClick={() => handleRoadsideRequest('Flat Tire / Puncture Unit', 12)}
            >
              Request Tire Service
            </Button>
          </div>

          {/* EV Battery Boost */}
          <div className="rounded-2xl border border-slate-200 p-5 space-y-3 hover:bg-slate-50 transition-all">
            <div className="flex items-center gap-2.5">
              <span className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 text-base font-bold">⚡</span>
              <div>
                <h4 className="text-xs font-black text-slate-900">EV Mobile Fast Charger</h4>
                <p className="text-[10px] text-emerald-600 font-semibold">ETA: ~15 Mins</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Van equipped with 30 kW mobile battery pack delivers 20 km emergency charge on spot.
            </p>
            <Button
              type="button"
              variant="secondary"
              className="w-full text-xs font-bold py-2"
              onClick={() => handleRoadsideRequest('EV Emergency Mobile Charger', 15)}
            >
              Request Mobile Charge
            </Button>
          </div>

          {/* Tow Truck */}
          <div className="rounded-2xl border border-slate-200 p-5 space-y-3 hover:bg-slate-50 transition-all">
            <div className="flex items-center gap-2.5">
              <span className="p-2.5 rounded-xl bg-blue-100 text-blue-800 text-base font-bold">🚛</span>
              <div>
                <h4 className="text-xs font-black text-slate-900">Flatbed Tow Truck</h4>
                <p className="text-[10px] text-blue-600 font-semibold">ETA: ~20 Mins</p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Tows vehicle directly to nearest authorized fleet workshop in {city.name} at zero out-of-pocket cost.
            </p>
            <Button
              type="button"
              variant="secondary"
              className="w-full text-xs font-bold py-2"
              onClick={() => handleRoadsideRequest('Flatbed Tow Service', 20)}
            >
              Request Flatbed Tow
            </Button>
          </div>
        </div>
      </div>

      {/* 4. EMERGENCY HOTLINES DIRECT DIAL STRIP */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-3">
        <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">
          Direct Emergency Hotlines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl border border-slate-200 p-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-slate-900">National Emergency (Police)</p>
              <p className="text-[11px] text-slate-500 font-semibold">Dial 112</p>
            </div>
            <span className="p-2 rounded-xl bg-slate-100 text-slate-700">📞</span>
          </div>

          <div className="rounded-2xl border border-slate-200 p-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-slate-900">Fleet 24/7 Control Desk</p>
              <p className="text-[11px] text-slate-500 font-semibold">1800-420-FLEET</p>
            </div>
            <span className="p-2 rounded-xl bg-slate-100 text-slate-700">🛡️</span>
          </div>

          <div className="rounded-2xl border border-slate-200 p-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-slate-900">Ambulance & Medical</p>
              <p className="text-[11px] text-slate-500 font-semibold">Dial 108</p>
            </div>
            <span className="p-2 rounded-xl bg-slate-100 text-slate-700">🚑</span>
          </div>
        </div>
      </div>

      {/* 5. SOS CONFIRMATION MODAL */}
      {sosModalOpen && (
        <Modal
          open={sosModalOpen}
          onClose={() => setSosModalOpen(false)}
          title="🚨 Emergency SOS Dispatched"
        >
          <div className="text-center space-y-4 py-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-rose-100 text-rose-700 animate-pulse">
              <ShieldAlert className="h-8 w-8" />
            </div>

            <div>
              <h3 className="text-lg font-black text-slate-950">Fleet Control Center & Police Alerted</h3>
              <p className="text-xs text-slate-500 mt-1">
                Your emergency beacon and live GPS coordinates have been transmitted to <b>{city.name} Police Control Room (112)</b> and our 24/7 Safety Command Center.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-700 border border-slate-200 space-y-1">
              <p className="font-bold text-slate-900">Status: Safety Officer calling your registered phone</p>
              <p className="text-[11px] text-slate-500">Fleet Desk: 1800-420-FLEET • Police: 112</p>
            </div>

            <Button
              type="button"
              className="w-full bg-slate-900 hover:bg-slate-800"
              onClick={() => setSosModalOpen(false)}
            >
              Acknowledge & Close
            </Button>
          </div>
        </Modal>
      )}

      {/* 6. ROADSIDE ASSISTANCE CONFIRMATION MODAL */}
      {roadsideModalOpen && (
        <Modal
          open={roadsideModalOpen}
          onClose={() => setRoadsideModalOpen(false)}
          title="🚛 Roadside Unit Dispatched"
        >
          <div className="text-center space-y-4 py-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 animate-bounce">
              <Truck className="h-8 w-8" />
            </div>

            <div>
              <h3 className="text-lg font-black text-slate-950">{activeAssistance?.type} Dispatched</h3>
              <p className="text-xs text-slate-500 mt-1">
                A rapid roadside response unit is en-route to your live GPS coordinates in <b>{city.name}</b>.
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-3 text-xs text-emerald-900 border border-emerald-200">
              <p className="font-bold">Estimated Time of Arrival: ~{activeAssistance?.etaMins} Minutes</p>
              <p className="text-[11px] text-emerald-700 mt-0.5">Assistance Technician: Rajesh Kumar (Unit #MH-14)</p>
            </div>

            <Button
              type="button"
              className="w-full"
              onClick={() => setRoadsideModalOpen(false)}
            >
              Track Technician & Close
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
