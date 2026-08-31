import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Compass, Globe2, Layers, MapPinned, Menu, Shield, Sparkles, Truck, Users, X, Zap } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
          : 'bg-white/60 backdrop-blur-md border-b border-slate-100'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Left Side: Logo */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#0A4D48] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#0F766E]/20 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
              <MapPinned className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-lg sm:text-xl tracking-tight text-slate-950 leading-none">
                  RouteWise<span className="text-[#0F766E]">.ai</span>
                </span>
                <span className="rounded-full bg-teal-50 text-[#0F766E] text-[10px] font-black uppercase px-2 py-0.5 border border-teal-200/80">
                  v2.5
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                Smart Urban Mobility OS
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <a
              href="#products"
              className="text-xs font-bold text-slate-600 hover:text-[#0F766E] transition-colors py-1 flex items-center gap-1"
            >
              <span>Product Suite</span>
            </a>
            <a
              href="#simulator"
              className="text-xs font-bold text-slate-600 hover:text-[#0F766E] transition-colors py-1"
            >
              Live Simulator
            </a>
            <a
              href="#calculator"
              className="text-xs font-bold text-slate-600 hover:text-[#0F766E] transition-colors py-1"
            >
              ROI & Eco Calculator
            </a>
            <a
              href="#comparison"
              className="text-xs font-bold text-slate-600 hover:text-[#0F766E] transition-colors py-1"
            >
              Why RouteWise
            </a>
            <a
              href="#ecosystem"
              className="text-xs font-bold text-slate-600 hover:text-[#0F766E] transition-colors py-1"
            >
              Ecosystem
            </a>
          </nav>
        </div>

        {/* Right Side: Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            to={ROUTES.LOGIN}
            className="text-xs font-bold text-slate-700 hover:text-slate-950 px-4 py-2 rounded-xl transition-all hover:bg-slate-100/80"
          >
            Sign In
          </Link>

          <Link
            to={ROUTES.REGISTER}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D655E] text-white font-extrabold text-xs shadow-md shadow-[#0F766E]/20 transition-all hover:scale-105 hover:shadow-lg active:scale-95 group"
          >
            <span>Get Started Free</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5 text-slate-900" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3">
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-slate-800"
            >
              Product Suite
            </a>
            <a
              href="#simulator"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-slate-800"
            >
              Live Simulator
            </a>
            <a
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-slate-800"
            >
              ROI & Eco Calculator
            </a>
            <a
              href="#comparison"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold text-slate-800"
            >
              Why RouteWise
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to={ROUTES.LOGIN}
              className="w-full text-center py-2.5 text-xs font-bold text-slate-700 rounded-xl border border-slate-200"
            >
              Sign In
            </Link>
            <Link
              to={ROUTES.REGISTER}
              className="w-full text-center py-2.5 text-xs font-bold text-white bg-[#0F766E] rounded-xl shadow-md"
            >
              Get Started Free →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
