import { useState, useRef, useEffect } from 'react';
import { ChevronDown, MapPin, Check } from 'lucide-react';
import { useCity } from '@/context/CityContext';

export default function CitySelector() {
  const { city, cities, selectCity } = useCity();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:border-slate-300 hover:bg-slate-50 focus:outline-none"
      >
        <MapPin className="h-3.5 w-3.5 text-slate-400" />
        <span className="font-semibold text-slate-700">{city.name}</span>
        <ChevronDown className={`h-3 w-3 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-60 rounded-2xl border border-slate-100 bg-white p-1.5 shadow-xl ring-1 ring-black/5 z-50 animate-in fade-in zoom-in-95 duration-100">
          <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Select Metro City
          </div>
          <div className="space-y-1">
            {cities.map((c) => {
              const isSelected = c.id === city.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    selectCity(c.id);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#D1F4F0] font-bold text-[#0F766E]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                      {c.badge}
                    </span>
                    <div>
                      <p className="font-semibold">{c.name}</p>
                      <p className="text-[10px] text-slate-400">{c.state}</p>
                    </div>
                  </div>
                  {isSelected && <Check className="h-3.5 w-3.5 text-[#0F766E]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
