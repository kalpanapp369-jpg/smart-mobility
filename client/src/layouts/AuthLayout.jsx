import { Link } from 'react-router-dom';
import { Bike, Bus, Car, MapPin, Navigation, Radio, ShieldCheck, Sparkles } from 'lucide-react';

export default function AuthLayout({ children, maxWidth = 'max-w-[460px]' }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between p-4 sm:p-6 lg:p-8 bg-white text-[#0F172A] font-sans antialiased overflow-hidden selection:bg-[#0F9D8B]/15 selection:text-[#0F9D8B]">
      
      {/* ====================================================
          1. EXACT IMAGE 2 FULL-SCREEN REALISTIC CITY MAP BACKGROUND (SEAMLESS, NO BOXES, NO BOUNDARIES)
          ==================================================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden w-full h-full bg-white select-none">
        {/* Exact Realistic City Map Asset from Image 2 */}
        <img
          src="/city-map-bg.png"
          alt="City Street Map"
          className="w-full h-full object-cover opacity-50 mix-blend-multiply transition-opacity duration-300 scale-105"
        />

        {/* Soft Radial Fade in Center for Maximum Card Legibility while Map Remains Visible All Around */}
        <div className="absolute inset-0 bg-radial from-white/80 via-white/20 to-transparent" />
      </div>

      {/* ====================================================
          2. GREEN DASHED NAVIGATION ROUTES & VEHICLES (EXACT IMAGE 1 ALIGNMENT)
          ==================================================== */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden w-full h-full">
        <svg
          className="w-full h-full"
          viewBox="-100 -50 1800 1000"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Soft Vehicle Halo Shadow */}
            <filter id="veh-halo-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="2.5" floodColor="#0F172A" floodOpacity="0.15" />
            </filter>

            {/* ROUTE 1: Upper Transit Corridor (Sweeping through top branding like Image 1) */}
            <path
              id="img1-transit-route-1"
              d="M -150,150 C 260,140 520,130 800,135 C 1080,140 1420,165 1750,150"
            />

            {/* ROUTE 2: Lower Transit Corridor (Sweeping along bottom feature section like Image 1) */}
            <path
              id="img1-transit-route-2"
              d="M -150,810 C 300,830 650,810 950,800 C 1250,790 1520,815 1750,805"
            />

            {/* ROUTE 3: Left Sweeping Curve (From far-left to top like Image 1) */}
            <path
              id="img1-transit-route-3"
              d="M -150,800 C 120,650 320,380 460,10 C 500,-100 520,-150 540,-200"
            />

            {/* ROUTE 4: Right Sweeping Inflow Route (Like Image 1) */}
            <path
              id="img1-transit-route-4"
              d="M 1750,620 C 1520,480 1350,260 1250,-50"
            />
          </defs>

          {/* Green Dashed Route Strokes (Mint / Teal-Green #0F9D8B / #10B981) */}
          <use
            href="#img1-transit-route-1"
            stroke="#0F9D8B"
            strokeWidth="2.6"
            strokeDasharray="10 8"
            strokeLinecap="round"
            opacity="0.88"
          />

          <use
            href="#img1-transit-route-2"
            stroke="#0F9D8B"
            strokeWidth="2.6"
            strokeDasharray="10 8"
            strokeLinecap="round"
            opacity="0.88"
          />

          <use
            href="#img1-transit-route-3"
            stroke="#0F9D8B"
            strokeWidth="2.2"
            strokeDasharray="9 7"
            strokeLinecap="round"
            opacity="0.75"
          />

          <use
            href="#img1-transit-route-4"
            stroke="#0F9D8B"
            strokeWidth="2.2"
            strokeDasharray="9 7"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Route Waypoint Nodes (Small solid green markers like Image 1) */}
          <circle cx="340" cy="142" r="3.5" fill="#0F9D8B" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="1280" cy="155" r="3.5" fill="#0F9D8B" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="480" cy="815" r="3.5" fill="#0F9D8B" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="1320" cy="808" r="3.5" fill="#0F9D8B" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="240" cy="500" r="3" fill="#0F9D8B" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="1450" cy="380" r="3" fill="#0F9D8B" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* ====================================================
              TRANSPORTATION VEHICLES (TRAVELING SMOOTHLY ON ROUTES)
              ==================================================== */}

          {/* 1. 🚗 CAR (Route 1 Upper: Traveling right along route) */}
          <g>
            <animateMotion dur="24s" repeatCount="indefinite" rotate="auto" calcMode="linear">
              <mpath href="#img1-transit-route-1" />
            </animateMotion>
            {/* White Soft Halo */}
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" opacity="0.95" filter="url(#veh-halo-shadow)" />
            {/* Car Symbol (#0F9D8B) */}
            <g transform="translate(-11, -11) scale(0.92)" stroke="#0F9D8B" fill="#0F9D8B" fillOpacity="0.15" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
              <circle cx="7" cy="17" r="2" />
              <path d="M9 17h6" />
              <circle cx="17" cy="17" r="2" />
            </g>
          </g>

          {/* 2. 🚲 BICYCLE / CYCLE (Route 1 Upper: Staggered 12s, auto-rotating) */}
          <g>
            <animateMotion dur="24s" begin="-12s" repeatCount="indefinite" rotate="auto" calcMode="linear">
              <mpath href="#img1-transit-route-1" />
            </animateMotion>
            {/* White Soft Halo */}
            <circle cx="0" cy="0" r="13" fill="#FFFFFF" opacity="0.95" filter="url(#veh-halo-shadow)" />
            {/* Bicycle Symbol (#0F9D8B) */}
            <g transform="translate(-11, -11) scale(0.92)" stroke="#0F9D8B" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="5.5" cy="17.5" r="3.5" />
              <circle cx="18.5" cy="17.5" r="3.5" />
              <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5L9 6H5" />
              <path d="M12 17.5V14l3.5-3.5 2 2" />
            </g>
          </g>

          {/* 3. 🚌 BUS (Route 2 Lower: Proportional size, auto-rotating) */}
          <g>
            <animateMotion dur="26s" repeatCount="indefinite" rotate="auto" calcMode="linear">
              <mpath href="#img1-transit-route-2" />
            </animateMotion>
            {/* White Soft Halo */}
            <circle cx="0" cy="0" r="15" fill="#FFFFFF" opacity="0.95" filter="url(#veh-halo-shadow)" />
            {/* Bus Symbol (#0F9D8B) */}
            <g transform="translate(-12, -12)" stroke="#0F9D8B" fill="#0F9D8B" fillOpacity="0.15" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 6v6" />
              <path d="M15 6v6" />
              <path d="M2 12h19.6" />
              <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.7 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
              <circle cx="7" cy="18" r="2" />
              <path d="M9 18h5" />
              <circle cx="16" cy="18" r="2" />
            </g>
          </g>

          {/* 4. 🏍️ MOTORCYCLE / BIKE (Route 4 Right: Traveling along curve, auto-rotating) */}
          <g>
            <animateMotion dur="22s" repeatCount="indefinite" rotate="auto" calcMode="linear">
              <mpath href="#img1-transit-route-4" />
            </animateMotion>
            {/* White Soft Halo */}
            <circle cx="0" cy="0" r="13" fill="#FFFFFF" opacity="0.95" filter="url(#veh-halo-shadow)" />
            {/* Motorcycle / Scooter Symbol (#0F9D8B) */}
            <g transform="translate(-11, -11) scale(0.92)" stroke="#0F9D8B" fill="#0F9D8B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </g>
          </g>

          {/* 5. 🚗 CAR (Route 3 Left: Smooth curve travel) */}
          <g>
            <animateMotion dur="20s" repeatCount="indefinite" rotate="auto" calcMode="linear">
              <mpath href="#img1-transit-route-3" />
            </animateMotion>
            {/* White Soft Halo */}
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" opacity="0.95" filter="url(#veh-halo-shadow)" />
            {/* Car Symbol (#0F9D8B) */}
            <g transform="translate(-11, -11) scale(0.92)" stroke="#0F9D8B" fill="#0F9D8B" fillOpacity="0.15" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
              <circle cx="7" cy="17" r="2" />
              <path d="M9 17h6" />
              <circle cx="17" cy="17" r="2" />
            </g>
          </g>
        </svg>
      </div>

      {/* Top Spacer */}
      <div className="w-full h-1" />

      {/* ====================================================
          3. CENTER COMPOSITION (EXACT IMAGE 1 UI)
          ==================================================== */}
      <div className={`relative z-10 w-full ${maxWidth} mx-auto flex flex-col items-center my-auto py-2`}>
        
        {/* HEADER / BRAND (Top-Center Above Card) */}
        <div className="flex flex-col items-center text-center mb-5 select-none">
          {/* Small rounded-square location icon */}
          <Link to="/" className="inline-block group mb-3">
            <div className="h-12 w-12 rounded-xl bg-white border border-slate-100 shadow-[0_4px_14px_rgba(0,0,0,0.04)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <MapPin className="h-6 w-6 text-[#0F9D8B]" strokeWidth={2.2} />
            </div>
          </Link>

          {/* "RouteWise AI" with "AI" in green/teal */}
          <h1 className="font-display font-bold text-[28px] sm:text-[30px] tracking-tight text-[#0F172A] leading-none mb-1.5">
            RouteWise<span className="text-[#0F9D8B] ml-0.5">AI</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm font-normal text-[#64748B]">
            Intelligent routes. Smarter journeys.
          </p>
        </div>

        {/* MAIN LOGIN CARD (Clean White, rounded-28px, soft shadow) */}
        <div className="auth-card-enter w-full rounded-[28px] bg-white border border-slate-100/90 p-8 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all">
          {children}
        </div>

        {/* 4. FEATURES BELOW LOGIN (Horizontally Aligned & Centered) */}
        <div className="mt-8 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-2 text-left select-none">
          {/* Feature 1 */}
          <div className="flex items-start gap-2.5">
            <div className="h-6 w-6 rounded-full bg-[#ECFDF5] text-[#0F9D8B] flex items-center justify-center shrink-0 mt-0.5">
              <Radio className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0F172A]">Real-time Updates</p>
              <p className="text-[11px] text-[#64748B] leading-tight mt-0.5">Live traffic & route info</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-2.5">
            <div className="h-6 w-6 rounded-full bg-[#ECFDF5] text-[#0F9D8B] flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0F172A]">AI-Powered</p>
              <p className="text-[11px] text-[#64748B] leading-tight mt-0.5">Smart predictions</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-2.5">
            <div className="h-6 w-6 rounded-full bg-[#ECFDF5] text-[#0F9D8B] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0F172A]">Secure & Reliable</p>
              <p className="text-[11px] text-[#64748B] leading-tight mt-0.5">Your data is protected</p>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FOOTER */}
      <footer className="relative z-10 w-full text-center py-3.5 select-none">
        <p className="text-xs text-[#94A3B8]">
          © 2026 RouteWise AI Inc. • Intelligent Smart Mobility
        </p>
      </footer>
    </div>
  );
}
