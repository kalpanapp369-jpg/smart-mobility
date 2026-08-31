import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Car,
  Compass,
  Eye,
  Layers,
  MapPin,
  Maximize2,
  Navigation,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  TrainFront,
  Zap,
} from 'lucide-react';
import { useCity } from '@/context/CityContext';

export default function LiveCommuteMap({
  routeMode = 'fastest',
}) {
  const { city } = useCity();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  // Markers ref
  const carMarkerRef = useRef(null);
  const trainMarkerRef = useRef(null);
  const busMarkerRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Layer Toggles
  const [showTraffic, setShowTraffic] = useState(true);
  const [showStations, setShowStations] = useState(true);
  const [showEvCharging, setShowEvCharging] = useState(true);
  const [isSimulating, setIsSimulating] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);

  // Real-time telemetry state
  const [telemetry, setTelemetry] = useState({
    speedKmh: 46,
    etaMins: 28,
    distanceKmLeft: 8.4,
    co2SavedKg: 1.24,
    nextManeuver: 'Merge onto Express Flyover in 450m',
    progressPercent: 32,
  });

  // Coordinates per city
  const cityConfigs = {
    hyderabad: {
      center: [17.444, 17.444 ? 78.435 : 78.435],
      zoom: 12,
      origin: { label: 'HITEC City Cyber Towers', lat: 17.4483, lng: 78.3908 },
      dest: { label: 'Secunderabad Junction', lat: 17.4399, lng: 78.4983 },
      route: [
        [17.4483, 78.3908],
        [17.4435, 78.4012],
        [17.4385, 78.4125],
        [17.4326, 78.4071],
        [17.4265, 78.4230],
        [17.4375, 78.4483],
        [17.4447, 78.4622],
        [17.4410, 78.4810],
        [17.4399, 78.4983],
      ],
      metroRoute: [
        [17.4483, 78.3908],
        [17.4486, 78.3915],
        [17.4375, 78.4483],
        [17.4447, 78.4622],
        [17.4399, 78.4983],
      ],
      feederRoute: [
        [17.4483, 78.3908],
        [17.4401, 78.3489],
        [17.4326, 78.4071],
      ],
      stations: [
        { name: 'HITEC City Metro', lat: 17.4483, lng: 78.3908, line: 'Blue Line (Corridor 3)' },
        { name: 'Ameerpet Interchange', lat: 17.4375, lng: 78.4483, line: 'Red/Blue Mega Interchange' },
        { name: 'Secunderabad East', lat: 17.4399, lng: 78.4983, line: 'Blue Line Terminal' },
      ],
      evHubs: [
        { name: 'Cyber Towers EV Supercharger', lat: 17.4490, lng: 78.3920, power: '120 kW Fast DC' },
        { name: 'Begumpet Green Charge Hub', lat: 17.4440, lng: 78.4610, power: '60 kW Rapid' },
      ],
    },
    bengaluru: {
      center: [12.974, 77.665],
      zoom: 12,
      origin: { label: 'Indiranagar Metro Station', lat: 12.9784, lng: 77.6408 },
      dest: { label: 'Whitefield Tech Park', lat: 12.9698, lng: 77.7499 },
      route: [
        [12.9784, 77.6408],
        [12.9810, 77.6590],
        [12.9902, 77.6820],
        [12.9928, 77.7010],
        [12.9820, 77.7280],
        [12.9698, 77.7499],
      ],
      metroRoute: [
        [12.9784, 77.6408],
        [12.9810, 77.6590],
        [12.9902, 77.6820],
        [12.9698, 77.7499],
      ],
      feederRoute: [
        [12.9784, 77.6408],
        [12.9756, 77.6066],
        [12.9352, 77.6245],
      ],
      stations: [
        { name: 'Indiranagar Metro', lat: 12.9784, lng: 77.6408, line: 'Purple Line' },
        { name: 'KR Puram Interchange', lat: 12.9902, lng: 77.6820, line: 'Purple/Blue Interchange' },
        { name: 'Whitefield (Kadugodi)', lat: 12.9698, lng: 77.7499, line: 'Purple Line' },
      ],
      evHubs: [
        { name: 'Indiranagar 100ft Rd Fast EV Hub', lat: 12.9780, lng: 77.6415, power: '150 kW Ultra' },
        { name: 'Whitefield EPIP Zone EV Station', lat: 12.9710, lng: 77.7480, power: '60 kW Rapid' },
      ],
    },
    mumbai: {
      center: [19.088, 72.858],
      zoom: 12,
      origin: { label: 'BKC Business Hub', lat: 19.0664, lng: 72.8687 },
      dest: { label: 'Andheri West Metro', lat: 19.1197, lng: 72.8464 },
      route: [
        [19.0664, 72.8687],
        [19.0820, 72.8560],
        [19.0980, 72.8520],
        [19.1120, 72.8490],
        [19.1197, 72.8464],
      ],
      metroRoute: [
        [19.0664, 72.8687],
        [19.0896, 72.8656],
        [19.1197, 72.8464],
      ],
      feederRoute: [
        [19.0664, 72.8687],
        [19.0544, 72.8402],
      ],
      stations: [
        { name: 'BKC Underground', lat: 19.0664, lng: 72.8687, line: 'Line 3 Aqua' },
        { name: 'Western Express Highway', lat: 19.1120, lng: 72.8490, line: 'Line 1 Blue' },
        { name: 'Andheri West', lat: 19.1197, lng: 72.8464, line: 'Line 2A Yellow' },
      ],
      evHubs: [
        { name: 'BKC Jio World EV Hub', lat: 19.0670, lng: 72.8695, power: '180 kW Supercharge' },
      ],
    },
    delhi: {
      center: [28.565, 77.165],
      zoom: 11,
      origin: { label: 'Connaught Place (Rajiv Chowk)', lat: 28.6328, lng: 77.2197 },
      dest: { label: 'Gurgaon CyberCity CyberHub', lat: 28.4950, lng: 77.0895 },
      route: [
        [28.6328, 77.2197],
        [28.5950, 77.1950],
        [28.5520, 77.1720],
        [28.5180, 77.1250],
        [28.4950, 77.0895],
      ],
      metroRoute: [
        [28.6328, 77.2197],
        [28.5494, 77.2001],
        [28.4950, 77.0895],
      ],
      feederRoute: [
        [28.6328, 77.2197],
        [28.6514, 77.1907],
      ],
      stations: [
        { name: 'Rajiv Chowk', lat: 28.6328, lng: 77.2197, line: 'Yellow/Blue Interchange' },
        { name: 'Hauz Khas', lat: 28.5494, lng: 77.2001, line: 'Yellow/Magenta Interchange' },
        { name: 'Sikanderpur', lat: 28.4820, lng: 77.0920, line: 'Rapid Metro Link' },
      ],
      evHubs: [
        { name: 'CyberCity DLF EV Plaza', lat: 28.4960, lng: 77.0890, power: '150 kW DC Fast' },
      ],
    },
    chennai: {
      center: [12.985, 78.225],
      zoom: 12,
      origin: { label: 'T. Nagar Panagal Park', lat: 13.0418, lng: 80.2341 },
      dest: { label: 'OMR IT Corridor Sholinganallur', lat: 12.9010, lng: 80.2279 },
      route: [
        [13.0418, 80.2341],
        [13.0067, 80.2025],
        [12.9815, 80.2180],
        [12.9420, 80.2250],
        [12.9010, 80.2279],
      ],
      metroRoute: [
        [13.0418, 80.2341],
        [13.0067, 80.2025],
      ],
      feederRoute: [
        [13.0067, 80.2025],
        [12.9010, 80.2279],
      ],
      stations: [
        { name: 'Nandanam Metro', lat: 13.0418, lng: 80.2341, line: 'Blue Line' },
        { name: 'Guindy Interchange', lat: 13.0067, lng: 80.2025, line: 'Blue/Rail Interchange' },
        { name: 'OMR Sholinganallur', lat: 12.9010, lng: 80.2279, line: 'IT Corridor Link' },
      ],
      evHubs: [
        { name: 'T. Nagar Express EV Point', lat: 13.0420, lng: 80.2350, power: '60 kW Fast' },
      ],
    },
    pune: {
      center: [18.555, 73.795],
      zoom: 12,
      origin: { label: 'Hinjawadi Phase 1 IT Park', lat: 18.5913, lng: 73.7389 },
      dest: { label: 'Shivajinagar Station', lat: 18.5314, lng: 73.8446 },
      route: [
        [18.5913, 73.7389],
        [18.5987, 73.7645],
        [18.5590, 73.7868],
        [18.5420, 73.8210],
        [18.5314, 73.8446],
      ],
      metroRoute: [
        [18.5913, 73.7389],
        [18.5314, 73.8446],
      ],
      feederRoute: [
        [18.5590, 73.7868],
        [18.5074, 73.8077],
      ],
      stations: [
        { name: 'Hinjawadi Link', lat: 18.5913, lng: 73.7389, line: 'Metro Line 3' },
        { name: 'Shivajinagar Interchange', lat: 18.5314, lng: 73.8446, line: 'Purple/Aqua Line' },
      ],
      evHubs: [
        { name: 'Hinjawadi Infotech EV Park', lat: 18.5920, lng: 73.7395, power: '120 kW Rapid' },
      ],
    },
    kolkata: {
      center: [22.575, 88.395],
      zoom: 12,
      origin: { label: 'Salt Lake Sector V Tech Hub', lat: 22.5804, lng: 88.4378 },
      dest: { label: 'Howrah Underwater Metro Station', lat: 22.5839, lng: 88.3426 },
      route: [
        [22.5804, 88.4378],
        [22.5780, 88.4050],
        [22.5681, 88.3713],
        [22.5644, 88.3517],
        [22.5839, 88.3426],
      ],
      metroRoute: [
        [22.5804, 88.4378],
        [22.5681, 88.3713],
        [22.5644, 88.3517],
        [22.5839, 88.3426],
      ],
      feederRoute: [
        [22.5804, 88.4378],
        [22.6105, 88.4682],
      ],
      stations: [
        { name: 'Sector V Metro', lat: 22.5804, lng: 88.4378, line: 'Green Line' },
        { name: 'Esplanade Interchange', lat: 22.5644, lng: 88.3517, line: 'Green/Blue Interchange' },
        { name: 'Howrah Station (Underwater)', lat: 22.5839, lng: 88.3426, line: 'Green Line Tunnel' },
      ],
      evHubs: [
        { name: 'Sector V Green Mobility Hub', lat: 22.5810, lng: 88.4385, power: '100 kW Fast DC' },
      ],
    },
  };

  const activeCityConfig = cityConfigs[city.id] || cityConfigs.hyderabad;

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.off();
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize Map
    const map = L.map(container, {
      center: activeCityConfig.center,
      zoom: activeCityConfig.zoom,
      zoomControl: false,
      attributionControl: false,
    });
    mapInstanceRef.current = map;

    // Carto Voyager clean light mode tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Custom Origin Pin Badge
    const originIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `
        <div style="position:relative;display:flex;align-items:center;justify-content:center;">
          <div style="position:absolute;width:38px;height:38px;border-radius:50%;background:#0284C7;opacity:0.25;animation:ping 2s cubic-bezier(0,0,0.2,1) infinite;"></div>
          <div style="width:28px;height:28px;border-radius:50%;background:#0284C7;border:3px solid #FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(2,132,199,0.5);">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
          </div>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    // Custom Destination Pin Badge
    const destIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `
        <div style="position:relative;display:flex;align-items:center;justify-content:center;">
          <div style="position:absolute;width:38px;height:38px;border-radius:50%;background:#0F766E;opacity:0.25;animation:ping 2s cubic-bezier(0,0,0.2,1) infinite;"></div>
          <div style="width:28px;height:28px;border-radius:50%;background:#0F766E;border:3px solid #FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(15,118,110,0.5);">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3" fill="#0F766E"/></svg>
          </div>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    L.marker([activeCityConfig.origin.lat, activeCityConfig.origin.lng], { icon: originIcon })
      .bindPopup(`<div style="padding:4px;"><p style="font-size:10px;font-weight:bold;color:#64748B;text-transform:uppercase;margin:0;">Starting Point</p><p style="font-size:13px;font-weight:bold;color:#0F172A;margin:2px 0 0;">${activeCityConfig.origin.label}</p></div>`)
      .addTo(map);

    L.marker([activeCityConfig.dest.lat, activeCityConfig.dest.lng], { icon: destIcon })
      .bindPopup(`<div style="padding:4px;"><p style="font-size:10px;font-weight:bold;color:#64748B;text-transform:uppercase;margin:0;">Destination Point</p><p style="font-size:13px;font-weight:bold;color:#0F172A;margin:2px 0 0;">${activeCityConfig.dest.label}</p></div>`)
      .addTo(map);

    const route = activeCityConfig.route;
    const metroRoute = activeCityConfig.metroRoute || route;
    const feederRoute = activeCityConfig.feederRoute || route;

    // Traffic Flow Polyline Segments
    if (showTraffic && route && route.length >= 2) {
      const seg1 = route.slice(0, Math.floor(route.length * 0.45));
      const seg2 = route.slice(Math.floor(route.length * 0.4), Math.floor(route.length * 0.75));
      const seg3 = route.slice(Math.floor(route.length * 0.7));

      L.polyline(seg1, { color: '#10B981', weight: 6, opacity: 0.95, lineCap: 'round', lineJoin: 'round' }).addTo(map);
      L.polyline(seg2, { color: '#F59E0B', weight: 6, opacity: 0.95, lineCap: 'round', lineJoin: 'round' }).addTo(map);
      L.polyline(seg3, { color: '#10B981', weight: 6, opacity: 0.95, lineCap: 'round', lineJoin: 'round' }).addTo(map);

      // Glow backdrop
      L.polyline(route, { color: '#0F766E', weight: 14, opacity: 0.12, lineCap: 'round' }).addTo(map);
      map.fitBounds(L.latLngBounds(route), { padding: [52, 52] });
    }

    // Metro Line Corridor (Purple Polyline)
    if (showStations && metroRoute && metroRoute.length >= 2) {
      L.polyline(metroRoute, { color: '#8B5CF6', weight: 4, dashArray: '6, 8', opacity: 0.85 }).addTo(map);
    }

    // Stations
    if (showStations) {
      (activeCityConfig.stations || []).forEach((stn) => {
        const stationIcon = L.divIcon({
          className: 'station-pin',
          html: `
            <div style="width:24px;height:24px;border-radius:50%;background:#8B5CF6;border:2.5px solid white;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(139,92,246,0.4);color:white;font-size:11px;font-weight:bold;">
              🚇
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });
        L.marker([stn.lat, stn.lng], { icon: stationIcon })
          .bindPopup(`<div style="padding:4px;"><p style="font-size:10px;font-weight:bold;color:#8B5CF6;margin:0;">METRO STATION</p><p style="font-size:13px;font-weight:bold;color:#0F172A;margin:2px 0 0;">${stn.name}</p><p style="font-size:11px;color:#64748B;margin:2px 0 0;">${stn.line}</p></div>`)
          .addTo(map);
      });
    }

    // EV Charging Hubs
    if (showEvCharging) {
      (activeCityConfig.evHubs || []).forEach((hub) => {
        const evIcon = L.divIcon({
          className: 'ev-pin',
          html: `
            <div style="width:22px;height:22px;border-radius:50%;background:#10B981;border:2px solid white;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(16,185,129,0.4);color:white;font-size:10px;">
              ⚡
            </div>
          `,
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });
        L.marker([hub.lat, hub.lng], { icon: evIcon })
          .bindPopup(`<div style="padding:4px;"><p style="font-size:10px;font-weight:bold;color:#10B981;margin:0;">EV SUPERCHARGER</p><p style="font-size:13px;font-weight:bold;color:#0F172A;margin:2px 0 0;">${hub.name}</p><p style="font-size:11px;color:#64748B;margin:2px 0 0;">⚡ ${hub.power}</p></div>`)
          .addTo(map);
      });
    }

    // 1. CAR GPS MARKER
    const carIcon = L.divIcon({
      className: 'vehicle-marker',
      html: `
        <div style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#FFFFFF;border:2.5px solid #0F766E;box-shadow:0 4px 16px rgba(15,118,110,0.45);font-size:15px;transform:scale(1.05);">
          🚗
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
    });
    const carMarker = L.marker(route[0] || activeCityConfig.center, { icon: carIcon, zIndexOffset: 2000 }).addTo(map);
    carMarkerRef.current = carMarker;

    // 2. METRO TRAIN MARKER
    const trainIcon = L.divIcon({
      className: 'train-marker',
      html: `
        <div style="display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:#FFFFFF;border:2.5px solid #8B5CF6;box-shadow:0 4px 14px rgba(139,92,246,0.45);font-size:14px;">
          🚇
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
    const trainMarker = L.marker(metroRoute[0] || activeCityConfig.center, { icon: trainIcon, zIndexOffset: 1900 }).addTo(map);
    trainMarkerRef.current = trainMarker;

    // 3. BUS MARKER
    const busIcon = L.divIcon({
      className: 'bus-marker',
      html: `
        <div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:#FFFFFF;border:2px solid #0284C7;box-shadow:0 4px 12px rgba(2,132,199,0.4);font-size:13px;">
          🚌
        </div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
    const busMarker = L.marker(feederRoute[0] || activeCityConfig.center, { icon: busIcon, zIndexOffset: 1800 }).addTo(map);
    busMarkerRef.current = busMarker;

    // MULTI-VEHICLE ANIMATION LOOP
    let step = 0;
    const totalSteps = 500;

    function getInterpolatedPoint(pathArray, progress) {
      if (!pathArray || pathArray.length < 2) return activeCityConfig.center;
      const count = pathArray.length - 1;
      const index = Math.min(Math.floor(progress * count), count - 1);
      const segProg = (progress * count) - index;
      const p1 = pathArray[index];
      const p2 = pathArray[index + 1];
      return [
        p1[0] + (p2[0] - p1[0]) * segProg,
        p1[1] + (p2[1] - p1[1]) * segProg,
      ];
    }

    function animateVehicles() {
      step = (step + simSpeed) % totalSteps;
      const prog = step / totalSteps;

      // Animate car
      if (carMarkerRef.current && route.length >= 2) {
        const carPt = getInterpolatedPoint(route, prog);
        carMarkerRef.current.setLatLng(carPt);
      }

      // Animate metro train (slightly offset phase)
      if (trainMarkerRef.current && metroRoute.length >= 2) {
        const trainProg = (prog + 0.35) % 1;
        const trainPt = getInterpolatedPoint(metroRoute, trainProg);
        trainMarkerRef.current.setLatLng(trainPt);
      }

      // Animate feeder bus
      if (busMarkerRef.current && feederRoute.length >= 2) {
        const busProg = (prog + 0.65) % 1;
        const busPt = getInterpolatedPoint(feederRoute, busProg);
        busMarkerRef.current.setLatLng(busPt);
      }

      // Live Telemetry updates
      setTelemetry((prev) => ({
        ...prev,
        speedKmh: 42 + Math.round(Math.sin(step / 15) * 9),
        etaMins: Math.max(2, Math.round(30 * (1 - prog))),
        distanceKmLeft: Number((12.4 * (1 - prog)).toFixed(1)),
        co2SavedKg: Number((0.4 + (prog * 1.8)).toFixed(2)),
        progressPercent: Math.round(prog * 100),
        nextManeuver:
          prog < 0.3
            ? 'Continue straight onto Main Expressway (600m)'
            : prog < 0.7
            ? 'Approaching Flyover ramp — Keep right (350m)'
            : 'Prepare to exit toward Destination Terminal (200m)',
      }));

      animationFrameRef.current = requestAnimationFrame(animateVehicles);
    }

    animationFrameRef.current = requestAnimationFrame(animateVehicles);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [city.id, showTraffic, showStations, showEvCharging, simSpeed]);

  return (
    <div className="relative h-[480px] w-full rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm bg-white select-none">
      {/* 1. MAP CANVAS */}
      <div ref={mapContainerRef} className="h-full w-full" />

      {/* 2. TOP-LEFT FLOATING LIVE TELEMETRY HUD */}
      <div className="absolute top-3.5 left-3.5 z-[1000] flex flex-wrap items-center gap-2 rounded-2xl bg-white/95 backdrop-blur-xl px-4 py-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.1)] border border-slate-100 ring-1 ring-black/5 text-xs">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="font-black text-slate-900">Live GPS Stream</span>
        </div>
        <span className="text-slate-300">|</span>
        <span className="font-extrabold text-[#0F766E] flex items-center gap-1">
          <Activity className="h-3.5 w-3.5 animate-pulse" />
          {telemetry.speedKmh} km/h
        </span>
        <span className="text-slate-300">|</span>
        <span className="font-bold text-slate-700">ETA {telemetry.etaMins}m</span>
        <span className="text-slate-300">|</span>
        <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md text-[10px]">
          🌱 {telemetry.co2SavedKg} kg CO₂ saved
        </span>
      </div>

      {/* 3. TOP-RIGHT LAYER TOGGLES TOOLBAR */}
      <div className="absolute top-3.5 right-3.5 z-[1000] flex items-center gap-1.5 rounded-2xl bg-white/95 backdrop-blur-xl p-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.1)] border border-slate-100 ring-1 ring-black/5">
        <button
          type="button"
          onClick={() => setShowTraffic((v) => !v)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
            showTraffic
              ? 'bg-[#D1F4F0] text-[#0F766E] shadow-2xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>🚦 Traffic</span>
        </button>

        <button
          type="button"
          onClick={() => setShowStations((v) => !v)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
            showStations
              ? 'bg-purple-100 text-purple-800 shadow-2xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>🚇 Metro</span>
        </button>

        <button
          type="button"
          onClick={() => setShowEvCharging((v) => !v)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
            showEvCharging
              ? 'bg-emerald-100 text-emerald-800 shadow-2xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>⚡ EV Hubs</span>
        </button>
      </div>

      {/* 4. BOTTOM FLOATING TURN-BY-TURN HUD & SIMULATION CONTROLS */}
      <div className="absolute bottom-3.5 left-3.5 right-16 z-[1000] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-2xl bg-white/95 backdrop-blur-xl p-3 shadow-[0_16px_36px_rgba(0,0,0,0.12)] border border-slate-100 ring-1 ring-black/5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-xs animate-bounce [animation-duration:3s]">
            <Navigation className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-slate-900 truncate">
              {telemetry.nextManeuver}
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
              <span>{telemetry.distanceKmLeft} km remaining</span>
              <span>•</span>
              <span className="text-[#0F766E] font-bold">{telemetry.progressPercent}% Completed</span>
            </div>
          </div>
        </div>

        {/* Speed multiplier & recenter */}
        <div className="flex items-center gap-1.5 self-end sm:self-center">
          <button
            type="button"
            onClick={() => setSimSpeed((s) => (s === 1 ? 2 : s === 2 ? 4 : 1))}
            className="rounded-lg bg-slate-100 hover:bg-slate-200 px-2 py-1 text-[10px] font-bold text-slate-700 transition-colors"
          >
            {simSpeed}x Speed
          </button>
          <button
            type="button"
            onClick={() => {
              if (mapInstanceRef.current && activeCityConfig.route) {
                mapInstanceRef.current.fitBounds(L.latLngBounds(activeCityConfig.route), { padding: [52, 52] });
              }
            }}
            className="flex items-center gap-1 rounded-lg bg-slate-100 hover:bg-slate-200 px-2 py-1 text-[10px] font-bold text-slate-700 transition-colors"
          >
            <Compass className="h-3 w-3 text-[#0F766E]" />
            Recenter
          </button>
        </div>
      </div>
    </div>
  );
}
